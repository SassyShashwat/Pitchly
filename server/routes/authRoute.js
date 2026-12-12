import express from 'express'
import rateLimit from 'express-rate-limit'
import { signup, signin, adminSignin, setupInitialAdmin, logout, getMe, updateMe, changePassword, getSessions, revokeSession, getAllUsers, updateUserRole, updateUserStatus } from '../controllers/authController.js'
import protectMiddleware from '../middleware/protectMiddleware.js'
import adminHandlerMiddleware from '../middleware/adminHandlerMiddleware.js'
import { avatarImage } from '../middleware/uploadMiddleware.js'


const authRoute = express.Router()

const authLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    message: {
        message: "Too many attempt , try again later!"
    }

})

const accountLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10,
    message: {
        message: "Too many attempts, try again later!"
    }
})

const adminSetupLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: {
        message: "Too many setup attempts. Try again later.",
    },
})

authRoute.post("/signup", authLimit, signup)
authRoute.post("/signin", authLimit, signin)
authRoute.post("/admin/signin", authLimit, adminSignin)
authRoute.post("/admin/setup", adminSetupLimit, setupInitialAdmin)
authRoute.post("/logout", protectMiddleware, logout)
authRoute.get("/me", protectMiddleware, getMe)
authRoute.patch("/me", protectMiddleware, accountLimit, avatarImage, updateMe)
authRoute.patch("/password", protectMiddleware, accountLimit, changePassword)
authRoute.get("/sessions", protectMiddleware, getSessions)
authRoute.delete("/sessions/:id", protectMiddleware, revokeSession)
authRoute.get("/users", protectMiddleware, adminHandlerMiddleware, getAllUsers)
authRoute.patch("/users/:id/role", protectMiddleware, adminHandlerMiddleware, updateUserRole)
authRoute.patch("/users/:id/status", protectMiddleware, adminHandlerMiddleware, updateUserStatus)


export default authRoute