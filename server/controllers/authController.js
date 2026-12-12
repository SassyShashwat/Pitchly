import mongoose from "mongoose";
import { timingSafeEqual } from "node:crypto";
import User from "../models/Users.js";
import AdminBootstrap from "../models/AdminBootstrap.js";
import Session from "../models/Session.js";
import Startup from "../models/Startup.js";
import Investor from "../models/Investor.js";
import activityLog from "../utils/activityLog.js";
import createSession from "../utils/createSession.js";
import publicUser from "../utils/publicUser.js";
import removeUpload from "../utils/removeUpload.js";
import { isValidPassword, passwordRule } from "../utils/passRule.js";

const signupRoles = ["startup", "investor"]
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const profileFields = ["phone", "title", "bio"]

const signup = async (req, res, next) => {
    try {
        const { username, password, email, role, rememberMe } = req.body ?? {}

        if (!username || !password || !email || !role) {
            res.status(400)
            throw new Error("Field is Empty")
        }

        if (!signupRoles.includes(role)) {
            res.status(400)
            throw new Error("Invalid role!")
        }

        if (!isValidPassword(password)) {
            res.status(400)
            throw new Error(passwordRule)
        }

        const cleanEmail = String(email).trim().toLowerCase()
        if (!emailPattern.test(cleanEmail)) {
            res.status(400)
            throw new Error("Please enter a valid email address.")
        }

        if (role === "startup" && !String(req.body.startupName ?? "").trim()) {
            res.status(400)
            throw new Error("Startup name is required.")
        }

        if (role === "investor" && !String(req.body.investorName ?? "").trim()) {
            res.status(400)
            throw new Error("Investor / firm name is required.")
        }

        const isUserExists = await User.findOne({ email: cleanEmail })
        if (isUserExists) {
            res.status(409)
            throw new Error("User already exists connected with this email!")
        }

        const user = await User.create({ username: String(username).trim(), email: cleanEmail, password, role })

        try {
            if (role === "startup") {
                const { startupName, industry, stage, teamSize } = req.body
                await Startup.create({ owner: user._id, startupName, industry, stage, teamSize })
            }

            if (role === "investor") {
                const { investorName, industries, stage, investmentRange } = req.body
                await Investor.create({ owner: user._id, investorName, industries, stage, investmentRange })
            }
        } catch (profileError) {
            await User.deleteOne({ _id: user._id })
            throw profileError
        }

        await activityLog(user._id, "user joined", `${user.username} joined Pitchly as a ${role}.`)

        const genToken = await createSession(req, user._id, rememberMe === true)

        res.status(201).json({
            token: genToken,
            user: publicUser(user)
        })
    } catch (err) {
        next(err)
    }
}


const signin = async (req, res, next) => {
    try {
        res.json(await authenticate(req, res, false))
    } catch (err) {
        next(err)
    }
}

const adminSignin = async (req, res, next) => {
    try {
        res.json(await authenticate(req, res, true))
    } catch (err) {
        next(err)
    }
}

const authenticate = async (req, res, requireAdmin) => {
    const { email, password, rememberMe } = req.body ?? {}

    if (!email || !password) {
        res.status(400)
        throw new Error("Email and Password Required!")
    }

    const user = await User.findOne({ email: String(email).trim().toLowerCase() }).select("+password")

    if (!user || !(await user.comparePassword(String(password)))) {
        res.status(401)
        throw new Error("Invalid Email or password!")
    }

    if ((user.role === "admin") !== requireAdmin) {
        res.status(401)
        throw new Error("Invalid Email or password!")
    }

    if (user.accountStatus === "suspended") {
        res.status(403)
        throw new Error("This account is suspended.")
    }

    const genToken = await createSession(req, user._id, rememberMe === true)

    return {
        token: genToken,
        user: publicUser(user),
    }
}

const setupInitialAdmin = async (req, res, next) => {
    let user

    try {
        const { username, email, password, setupToken, rememberMe } = req.body ?? {}
        const configuredToken = process.env.ADMIN_SETUP_TOKEN

        if (!configuredToken || Buffer.byteLength(configuredToken) < 32) {
            res.status(503)
            throw new Error("Initial admin setup is not configured.")
        }

        const submittedToken = Buffer.from(typeof setupToken === "string" ? setupToken : "")
        const expectedToken = Buffer.from(configuredToken)
        if (submittedToken.length !== expectedToken.length || !timingSafeEqual(submittedToken, expectedToken)) {
            res.status(401)
            throw new Error("Invalid setup token.")
        }

        const cleanUsername = String(username ?? "").trim()
        const cleanEmail = String(email ?? "").trim().toLowerCase()

        if (!cleanUsername || cleanUsername.length > 80 || !emailPattern.test(cleanEmail) || !isValidPassword(password)) {
            res.status(400)
            throw new Error("Enter a valid name, email, and password.")
        }

        if (await User.exists({ email: cleanEmail })) {
            res.status(409)
            throw new Error("An account already uses this email.")
        }

        const bootstrapId = "initial-admin"
        const now = new Date()
        const leaseExpiresAt = new Date(now.getTime() + 5 * 60 * 1000)
        const existingLock = await AdminBootstrap.findById(bootstrapId)

        if (!existingLock) {
            try {
                await AdminBootstrap.create({ _id: bootstrapId, leaseExpiresAt })
            } catch (err) {
                if (err.code === 11000) {
                    res.status(409)
                    throw new Error("Initial admin setup has already been used or is in progress.")
                }
                throw err
            }
        } else if (existingLock.completedAt) {
            res.status(409)
            throw new Error("Initial admin setup has already been used.")
        } else {
            const lock = await AdminBootstrap.findOneAndUpdate(
                {
                    _id: bootstrapId,
                    completedAt: { $exists: false },
                    leaseExpiresAt: { $lte: now },
                },
                { $set: { leaseExpiresAt } },
                { new: true },
            )
            if (!lock) {
                res.status(409)
                throw new Error("Initial admin setup is already in progress.")
            }
        }

        if (await User.exists({ role: "admin" })) {
            await AdminBootstrap.updateOne(
                { _id: bootstrapId },
                { $set: { completedAt: new Date() }, $unset: { leaseExpiresAt: 1 } },
            )
            res.status(409)
            throw new Error("An admin account already exists.")
        }

        try {
            user = await User.create({
                username: cleanUsername,
                email: cleanEmail,
                password,
                role: "admin",
            })
            await AdminBootstrap.updateOne(
                { _id: bootstrapId },
                { $set: { completedAt: new Date() }, $unset: { leaseExpiresAt: 1 } },
            )
            const token = await createSession(req, user._id, rememberMe === true)
            res.status(201).json({ token, user: publicUser(user) })
        } catch (err) {
            if (user) {
                await AdminBootstrap.updateOne(
                    { _id: bootstrapId },
                    { $set: { completedAt: new Date() }, $unset: { leaseExpiresAt: 1 } },
                )
            } else {
                await AdminBootstrap.updateOne(
                    { _id: bootstrapId },
                    { $set: { leaseExpiresAt: new Date(0) } },
                )
            }
            throw err
        }
    } catch (err) {
        next(err)
    }
}

const logout = async (req, res, next) => {
    try {
        await Session.deleteOne({ _id: req.sessionId })
        res.json({ message: "Signed out." })
    } catch (err) {
        next(err)
    }
}

const getMe = async (req, res) => {
    res.json({ user: publicUser(req.user) })
}

const updateMe = async (req, res, next) => {
    try {
        const body = req.body ?? {}
        const user = await User.findById(req.user._id).select("+password")

        if (body.username !== undefined) {
            const username = String(body.username).trim()
            if (!username) {
                res.status(400)
                throw new Error("Name is required.")
            }
            user.username = username
        }

        if (body.email !== undefined) {
            const email = String(body.email).trim().toLowerCase()

            if (email !== user.email) {
                if (!emailPattern.test(email)) {
                    res.status(400)
                    throw new Error("Please enter a valid email address.")
                }

                const isPassMatching = await user.comparePassword(String(body.currentPassword ?? ""))
                if (!isPassMatching) {
                    res.status(400)
                    throw new Error("Enter your current password to change your email.")
                }

                if (await User.exists({ email })) {
                    res.status(409)
                    throw new Error("That email is already in use.")
                }

                user.email = email
            }
        }

        profileFields.forEach((field) => {
            if (body[field] !== undefined) user[field] = String(body[field]).trim()
        })

        const oldAvatar = user.avatar
        if (req.file) user.avatar = `/uploads/${req.file.filename}`

        await user.save()

        if (req.file) await removeUpload(oldAvatar)

        res.json({ user: publicUser(user) })
    } catch (err) {
        if (req.file) await removeUpload(`/uploads/${req.file.filename}`)

        if (err.code === 11000) {
            res.status(409)
            err.message = "That email is already in use."
        }

        if (err.name === "ValidationError") {
            res.status(400)
            err.message = "Some fields are too long or invalid. Please shorten them and try again."
        }

        next(err)
    }
}

const changePassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body ?? {}

        if (!currentPassword || !newPassword) {
            res.status(400)
            throw new Error("Current and new password are required.")
        }

        if (!isValidPassword(newPassword)) {
            res.status(400)
            throw new Error(passwordRule)
        }

        if (newPassword === currentPassword) {
            res.status(400)
            throw new Error("New password must be different from the current one.")
        }

        const user = await User.findById(req.user._id).select("+password")

        const isPassMatching = await user.comparePassword(String(currentPassword))
        if (!isPassMatching) {
            res.status(400)
            throw new Error("Current password is incorrect.")
        }

        user.password = newPassword
        await user.save()

        await Session.deleteMany({ user: user._id, _id: { $ne: req.sessionId } })

        res.json({ message: "Password updated. Your other devices have been signed out." })
    } catch (err) {
        next(err)
    }
}

const getSessions = async (req, res, next) => {
    try {
        const sessions = await Session.find({ user: req.user._id }).sort({ lastUsedAt: -1 })

        res.json({
            sessions: sessions.map((session) => ({
                id: session._id,
                device: session.device,
                ip: session.ip,
                lastUsedAt: session.lastUsedAt,
                createdAt: session.createdAt,
                current: session._id.toString() === req.sessionId,
            })),
        })
    } catch (err) {
        next(err)
    }
}

const revokeSession = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            res.status(404)
            throw new Error("Session not found.")
        }

        const result = await Session.deleteOne({ _id: req.params.id, user: req.user._id })

        if (result.deletedCount === 0) {
            res.status(404)
            throw new Error("Session not found.")
        }

        res.json({ message: "Session revoked." })
    } catch (err) {
        next(err)
    }
}


const getAllUsers = async (req, res, next) => {
    try {
        const users = await User.find().sort({ createdAt: -1 })

        const usersWithProfiles = await Promise.all(
            users.map(async (user) => {
                let profile = null
                if (user.role === "startup") {
                    profile = await Startup.findOne({ owner: user._id })
                }
                if (user.role === "investor") {
                    profile = await Investor.findOne({ owner: user._id })
                }

                return {
                    id: user._id,
                    username: user.username,
                    email: user.email,
                    role: user.role,
                    startupName: profile?.startupName ?? null,
                    investorName: profile?.investorName ?? null,
                    status: user.accountStatus ?? "active",
                    joined: user.createdAt,
                }
            })
        )

        res.json({ users: usersWithProfiles })

    } catch (err) {
        next(err)
    }
}

const updateUserRole = async (req, res, next) => {
    try {
        const { role } = req.body
        const allowedRoles = ["startup", "investor", "admin"]

        if (!allowedRoles.includes(role)) {
            res.status(400)
            throw new Error("Invalid role!")
        }

        if (req.params.id === req.user._id.toString()) {
            res.status(400)
            throw new Error("You can't change the role!")


        }

        const user = await User.findById(req.params.id)
        if (!user) {
            res.status(404)
            throw new Error("User not Found")
        }

        user.role = role
        await user.save()
        res.json({ message: `${user.username} is now ${role}` })



    } catch (err) {
        next(err)
    }
}

const updateUserStatus = async (req, res, next) => {
    try {
        const { status } = req.body ?? {}
        if (!["active", "suspended"].includes(status)) {
            res.status(400)
            throw new Error("Invalid account status.")
        }

        if (req.params.id === req.user._id.toString()) {
            res.status(400)
            throw new Error("You can't suspend your own account.")
        }

        const user = await User.findById(req.params.id)
        if (!user) {
            res.status(404)
            throw new Error("User not found.")
        }

        if (user.role === "admin" && status === "suspended") {
            res.status(400)
            throw new Error("Admin accounts can't be suspended here.")
        }

        user.accountStatus = status
        await user.save()

        if (status === "suspended") {
            await Session.deleteMany({ user: user._id })
        }

        res.json({ user: { id: user._id, status: user.accountStatus } })
    } catch (err) {
        next(err)
    }
}

export { signup, signin, adminSignin, setupInitialAdmin, logout, getMe, updateMe, changePassword, getSessions, revokeSession, getAllUsers, updateUserRole, updateUserStatus }