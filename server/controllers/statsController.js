import User from "../models/Users.js"
import Startup from "../models/Startup.js"
import Investor from "../models/Investor.js"

const getPublicStats = async (req, res, next) => {
    try {
        const [activeStartups, verifiedInvestors, industries] = await Promise.all([
            Startup.countDocuments({ status: "active" }),
            Investor.countDocuments({ status: "verified" }),
            Startup.distinct("industry", { status: "active", industry: { $nin: ["", null] } }),
        ])

        res.json({
            activeStartups,
            verifiedInvestors,
            industries: industries.length,
        })
    } catch (err) {
        next(err)
    }
}

const getAdminStats = async (req, res, next) => {
    try {
        const [
            totalUsers,
            activeStartups,
            pendingApprovals,
            suspendedStartups,
            rejectedStartups,
            totalInvestors,
            verifiedInvestors,
            pendingInvestors,
            suspendedInvestors,
        ] = await Promise.all([
            User.countDocuments(),
            Startup.countDocuments({ status: "active" }),
            Startup.countDocuments({ status: "pending" }),
            Startup.countDocuments({ status: "suspended" }),
            Startup.countDocuments({ status: "rejected" }),
            Investor.countDocuments(),
            Investor.countDocuments({ status: "verified" }),
            Investor.countDocuments({ status: "pending" }),
            Investor.countDocuments({ status: "suspended" }),
        ])

        res.json({
            totalUsers,
            activeStartups,
            pendingApprovals,
            suspendedStartups,
            rejectedStartups,
            totalInvestors,
            verifiedInvestors,
            pendingInvestors,
            suspendedInvestors,
        })
    } catch (err) {
        next(err)
    }

}

export { getPublicStats, getAdminStats }