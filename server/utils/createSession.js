import mongoose from "mongoose"
import jwt from "jsonwebtoken"
import Session from "../models/Session.js"
import token from "./token.js"
import describeDevice from "./describeDevice.js"

const createSession = async (req, userId, rememberMe = false) => {
    const sessionId = new mongoose.Types.ObjectId()
    const expiresIn = rememberMe
        ? process.env.JWT_REMEMBER_EXPIRES_IN || "30d"
        : process.env.JWT_EXPIRES_IN
    const signedToken = token(userId, sessionId.toString(), expiresIn)
    const { exp } = jwt.decode(signedToken)

    await Session.create({
        _id: sessionId,
        user: userId,
        device: describeDevice(req.headers["user-agent"]),
        ip: req.ip,
        expiresAt: new Date(exp * 1000),
    })

    return signedToken
}

export default createSession