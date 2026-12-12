import jwt from "jsonwebtoken"
import User from "../models/Users.js"
import Session from "../models/Session.js"

const TOUCH_INTERVAL = 5 * 60 * 1000

const protectMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            res.status(401)
            throw new Error("Not authorized!")
        }

        const tokenValue = authHeader.split(" ")[1]
        const decodedToken = jwt.verify(tokenValue, process.env.JWT_SECRET)

        const session = decodedToken.sid
            ? await Session.findOne({ _id: decodedToken.sid, user: decodedToken.id })
            : null

        if (!session) {
            res.status(401)
            throw new Error("Session expired. Please sign in again.")
        }

        req.user = await User.findById(decodedToken.id)

        if (!req.user) {
            res.status(401)
            throw new Error("User Not Found!")
        }

        if (req.user.accountStatus === "suspended") {
            res.status(403)
            throw new Error("This account is suspended.")
        }

        req.sessionId = session._id.toString()

        if (Date.now() - session.lastUsedAt.getTime() > TOUCH_INTERVAL) {
            await Session.updateOne({ _id: session._id }, { lastUsedAt: new Date() })
        }

        next()

    } catch (err) {
        if (res.statusCode < 400) res.status(401)
        next(err)
    }
}


export default protectMiddleware