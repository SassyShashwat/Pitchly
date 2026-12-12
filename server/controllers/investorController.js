import Investor from "../models/Investor.js";
import logActivity from "../utils/activityLog.js"


const createInvestor = async (req, res, next) => {
    try {
        if (req.user.role !== "investor") {
            res.status(403)
            throw new Error("Only investor accounts can create an investor profile.")
        }

        const { investorName, industries, stage, investmentRange } = req.body

        const isExist = await Investor.findOne({ owner: req.user._id })

        if (isExist) {
            res.status(409)
            throw new Error("Already have an Investor Profile!")
        }

        const investor = await Investor.create({
            owner: req.user._id,
            investorName,
            industries,
            stage,
            investmentRange
        })

        await logActivity(req.user._id, "investor joined", `${req.user.username}`)

        res.status(201).json({ investor })
    } catch (err) {
        next(err)
    }
}


const getInvestorProfile = async (req, res, next) => {
    try {
        if (req.user.role !== "investor") {
            res.status(403)
            throw new Error("Only investor accounts can access this profile.")
        }

        const investor = await Investor.findOne({ owner: req.user._id })

        if (!investor) {
            res.status(404)
            throw new Error("Investor Not Found!")
        }
        res.json({ investor })
    } catch (err) {
        next(err)
    }
}

const updateInvestorProfile = async (req, res, next) => {
    try {
        if (req.user.role !== "investor") {
            res.status(403)
            throw new Error("Only investor accounts can update this profile.")
        }

        const investor = await Investor.findOne({ owner: req.user._id })
        if (!investor) {
            res.status(404)
            throw new Error("Investor profile not found.")
        }

        const body = req.body ?? {}
        if (body.investorName !== undefined) {
            const investorName = String(body.investorName).trim()
            if (!investorName || investorName.length > 100) {
                res.status(400)
                throw new Error("Investor / firm name is required and must be 100 characters or fewer.")
            }
            investor.investorName = investorName
        }

        if (body.industries !== undefined) {
            if (!Array.isArray(body.industries) || body.industries.some((item) => typeof item !== "string")) {
                res.status(400)
                throw new Error("Investment focus must be a list of industries.")
            }
            investor.industries = [...new Set(body.industries.map((item) => item.trim()).filter(Boolean))]
        }

        for (const field of ["stage", "investmentRange"]) {
            if (body[field] !== undefined) investor[field] = String(body[field]).trim()
        }

        await investor.save()
        res.json({ investor })
    } catch (err) {
        next(err)
    }
}

const getAllInvestors = async (req, res, next) => {
    try {
        const { status, limit } = req.query
        const filter = status ? { status } : {}

        const query = Investor.find(filter).populate("owner", "username email").sort({ createdAt: -1 })
        if (limit) {
            const parsedLimit = Number(limit)
            if (!Number.isInteger(parsedLimit) || parsedLimit < 1) {
                res.status(400)
                throw new Error("Limit must be a positive integer.")
            }
            query.limit(Math.min(parsedLimit, 100))
        }

        const investors = await query

        res.json({ investors })
    } catch (err) {
        next(err)
    }


}


const updateInvestorStatus = async (req, res, next) => {
    try {
        const { status } = req.body
        const allowedStatus = ["pending", "verified", "suspended"]

        if (!allowedStatus.includes(status)) {
            res.status(400)
            throw new Error("Invalid Status!")

        }

        const investor = await Investor.findById(req.params.id)

        if (!investor) {
            res.status(404)
            throw new Error("Investor Not Found!")

        }

        investor.status = status
        await investor.save()

        await logActivity(req.user._id, `investor_${status}`, `${investor.investorName} was marked as ${status} by an admin.`)
        res.json({ investor })
    } catch (err) {
        next(err)
    }


}


export { createInvestor, getAllInvestors, getInvestorProfile, updateInvestorProfile, updateInvestorStatus }