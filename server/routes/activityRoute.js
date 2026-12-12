import express from "express"

import protectMiddleware from "../middleware/protectMiddleware.js"
import adminHandlerMiddleware from "../middleware/adminHandlerMiddleware.js"

import { getRecentActivity } from "../controllers/activityController.js"

const activityRoute = express.Router()

activityRoute.get("/recent", protectMiddleware, adminHandlerMiddleware, getRecentActivity)

export default activityRoute