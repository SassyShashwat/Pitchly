import mongoose from "mongoose"
import Bookmark from "../models/Bookmark.js"
import Startup from "../models/Startup.js"

const publicFields = "startupName industry stage teamSize location fundingGoal overview logo banner createdAt owner"

const getMyBookmarks = async (req, res, next) => {
    try {
        const bookmarks = await Bookmark.find({ user: req.user._id })
            .sort({ createdAt: -1, _id: -1 })
            .limit(100)
            .populate({
                path: "startup",
                match: { status: "active" },
                select: publicFields,
                populate: { path: "owner", select: "username" },
            })
            .lean()

        const startups = bookmarks
            .filter((bookmark) => bookmark.startup)
            .map((bookmark) => ({ ...bookmark.startup, bookmarked: true }))

        res.json({ startups })
    } catch (err) {
        next(err)
    }
}

const addBookmark = async (req, res, next) => {
    try {
        const { startupId } = req.params

        if (!mongoose.isValidObjectId(startupId)) {
            res.status(404)
            throw new Error("Startup not found.")
        }

        const startup = await Startup.exists({ _id: startupId, status: "active" })
        if (!startup) {
            res.status(404)
            throw new Error("Startup not found.")
        }

        try {
            await Bookmark.create({ user: req.user._id, startup: startupId })
        } catch (err) {
            if (err.code !== 11000) throw err
        }

        res.json({ bookmarked: true })
    } catch (err) {
        next(err)
    }
}

const removeBookmark = async (req, res, next) => {
    try {
        const { startupId } = req.params

        if (!mongoose.isValidObjectId(startupId)) {
            res.status(404)
            throw new Error("Startup not found.")
        }

        await Bookmark.deleteOne({ user: req.user._id, startup: startupId })

        res.json({ bookmarked: false })
    } catch (err) {
        next(err)
    }
}

export { getMyBookmarks, addBookmark, removeBookmark }