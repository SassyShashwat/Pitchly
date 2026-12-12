import express from "express"
import protectMiddleware from "../middleware/protectMiddleware.js"
import adminHandlerMiddleware from "../middleware/adminHandlerMiddleware.js"
import { startupImages, slideImage } from "../middleware/uploadMiddleware.js"

import { createStartup, getMyStartup, updateMyStartup, getDiscoverStartups, getStartupById, getAllStartups, updateStartupStatus, addSlide, deleteSlide } from "../controllers/startupController.js"


const startupRoute = express.Router()

startupRoute.post("/", protectMiddleware, createStartup)
startupRoute.get("/me", protectMiddleware, getMyStartup)
startupRoute.patch("/me", protectMiddleware, startupImages, updateMyStartup)
startupRoute.post("/me/slides", protectMiddleware, slideImage, addSlide)
startupRoute.delete("/me/slides/:slideId", protectMiddleware, deleteSlide)
startupRoute.get("/discover", protectMiddleware, getDiscoverStartups)
startupRoute.get("/:id", protectMiddleware, getStartupById)
startupRoute.get("/", protectMiddleware, adminHandlerMiddleware, getAllStartups)
startupRoute.patch("/:id/status", protectMiddleware, adminHandlerMiddleware, updateStartupStatus)

export default startupRoute