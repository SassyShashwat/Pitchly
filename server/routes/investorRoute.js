import express from "express"
import protectMiddleware from "../middleware/protectMiddleware.js"
import adminHandlerMiddleware from "../middleware/adminHandlerMiddleware.js"
import { createInvestor, getAllInvestors, getInvestorProfile, updateInvestorProfile, updateInvestorStatus } from "../controllers/investorController.js"

const investorRoute = express.Router()


investorRoute.post("/", protectMiddleware, createInvestor)
investorRoute.get("/me", protectMiddleware, getInvestorProfile)
investorRoute.patch("/me", protectMiddleware, updateInvestorProfile)
investorRoute.get("/", protectMiddleware, adminHandlerMiddleware, getAllInvestors)
investorRoute.patch("/:id/status", protectMiddleware, adminHandlerMiddleware, updateInvestorStatus)


export default investorRoute