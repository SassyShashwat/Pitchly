import express from "express"
import protectMiddleware from "../middleware/protectMiddleware.js"
import adminHandlerMiddleware from "../middleware/adminHandlerMiddleware.js"
import { getAdminStats, getPublicStats } from "../controllers/statsController.js"

const statsRoute = express.Router()

statsRoute.get("/public", getPublicStats)
statsRoute.get("/admin", protectMiddleware, adminHandlerMiddleware, getAdminStats)

export default statsRoute