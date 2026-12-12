import fs from "fs/promises"
import path from "path"
import Startup from "../models/Startup.js"
import activityLog from "../utils/activityLog.js"
import { uploadDir } from "../middleware/uploadMiddleware.js"

import Bookmark from "../models/Bookmark.js"

import mongoose from "mongoose"


const textFields = ["startupName", "industry", "stage", "teamSize", "location", "overview", "problem", "solution"]

const cleanText = (value) => String(value ?? "").trim()
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

const discoverSorts = {
    newest: { createdAt: -1, _id: -1 },
    funded: { fundingGoal: -1, _id: -1 },
    alphabetical: { startupName: 1, _id: 1 },
}

const removeFile = async (storedPath) => {
    if (!storedPath) return
    try {
        await fs.unlink(path.join(uploadDir, path.basename(storedPath)))
    } catch {
        return
    }
}

const removeUploaded = async (files) => {
    const uploaded = Object.values(files ?? {}).flat()
    await Promise.all(uploaded.map((file) => removeFile(file.filename)))
}

const normalizeUrl = (value) => (/^https?:\/\//i.test(value) ? value : `https://${value}`)

const isHttpUrl = (value) => {
    try {
        const url = new URL(value)
        return url.protocol === "http:" || url.protocol === "https:"
    } catch {
        return false
    }
}

const parseList = (value) => {
    try {
        const parsed = JSON.parse(value)
        return Array.isArray(parsed) ? parsed : null
    } catch {
        return null
    }
}

const cleanTeam = (list) => list
    .map((member) => ({ name: cleanText(member?.name), role: cleanText(member?.role) }))
    .filter((member) => member.name)
    .slice(0, 12)

const cleanRoadmap = (list) => list
    .map((item) => ({
        period: cleanText(item?.period),
        title: cleanText(item?.title),
        description: cleanText(item?.description),
        done: Boolean(item?.done),
    }))
    .filter((item) => item.title)
    .slice(0, 12)

const createStartup = async (req, res, next) => {
    try {
        const { startupName, industry, stage, teamSize } = req.body

        const existing = await Startup.findOne({ owner: req.user._id })
        if (existing) {
            res.status(409)
            throw new Error("You already have a Startup profile!")
        }

        const startup = await Startup.create({
            owner: req.user._id,
            startupName,
            industry,
            stage,
            teamSize,
        })

        await activityLog(req.user._id, "startup_submitted", `${req.user.username} submitted a new startup: ${startup.startupName}`)

        res.status(201).json({ startup })
    } catch (err) {
        next(err)
    }
}

const getMyStartup = async (req, res, next) => {
    try {
        const startup = await Startup.findOne({ owner: req.user._id })

        if (!startup) {
            res.status(404)
            throw new Error("No startup profile found.")
        }

        res.json({ startup })
    } catch (err) {
        next(err)
    }
}

const updateMyStartup = async (req, res, next) => {
    try {
        const body = req.body ?? {}

        const startup = await Startup.findOne({ owner: req.user._id })
        if (!startup) {
            res.status(404)
            throw new Error("No startup profile found.")
        }

        textFields.forEach((field) => {
            if (body[field] !== undefined) startup[field] = cleanText(body[field])
        })

        if (!startup.startupName) {
            res.status(400)
            throw new Error("Startup name is required.")
        }

        if (body.fundingGoal !== undefined) {
            const raw = cleanText(body.fundingGoal)
            if (raw === "") {
                startup.fundingGoal = undefined
            } else {
                const amount = Number(raw)
                if (!Number.isFinite(amount) || amount < 0 || amount > 100000) {
                    res.status(400)
                    throw new Error("Funding goal must be a number between 0 and 100000 (in millions).")
                }
                startup.fundingGoal = amount
            }
        }

        for (const field of ["website", "linkedin"]) {
            if (body[field] === undefined) continue

            const raw = cleanText(body[field])
            if (raw === "") {
                startup[field] = ""
                continue
            }

            const url = normalizeUrl(raw)
            if (!isHttpUrl(url)) {
                res.status(400)
                throw new Error(`Please enter a valid ${field} link.`)
            }
            startup[field] = url
        }

        if (body.team !== undefined) {
            const list = parseList(body.team)
            if (!list) {
                res.status(400)
                throw new Error("Team data is invalid.")
            }
            startup.team = cleanTeam(list)
        }

        if (body.roadmap !== undefined) {
            const list = parseList(body.roadmap)
            if (!list) {
                res.status(400)
                throw new Error("Roadmap data is invalid.")
            }
            startup.roadmap = cleanRoadmap(list)
        }

        const oldLogo = startup.logo
        const oldBanner = startup.banner
        const newLogo = req.files?.logo?.[0]
        const newBanner = req.files?.banner?.[0]

        if (newLogo) startup.logo = `/uploads/${newLogo.filename}`
        if (newBanner) startup.banner = `/uploads/${newBanner.filename}`

        await startup.save()

        if (newLogo) await removeFile(oldLogo)
        if (newBanner) await removeFile(oldBanner)

        res.json({ startup })
    } catch (err) {
        await removeUploaded(req.files)

        if (err.name === "ValidationError") {
            res.status(400)
            err.message = "Some fields are too long or invalid. Please shorten them and try again."
        }

        next(err)
    }
}

const getAllStartups = async (req, res, next) => {
    try {
        const { status, limit } = req.query
        const filter = status ? { status } : {}

        const query = Startup.find(filter).populate("owner", "username email").sort({ createdAt: -1 })
        if (limit) query.limit(Number(limit))

        const startups = await query
        res.json({ startups })
    } catch (err) {
        next(err)
    }
}

const updateStartupStatus = async (req, res, next) => {
    try {
        const { status } = req.body
        const allowedStatuses = ["pending", "active", "suspended", "rejected"]

        if (!allowedStatuses.includes(status)) {
            res.status(400)
            throw new Error("Invalid status value.")
        }

        const startup = await Startup.findById(req.params.id)
        if (!startup) {
            res.status(404)
            throw new Error("Startup not found.")
        }

        startup.status = status
        await startup.save()

        await activityLog(req.user._id, `startup_${status}`, `${startup.startupName} was marked as ${status} by an admin.`)

        res.json({ startup })
    } catch (err) {
        next(err)
    }
}


const getDiscoverStartups = async (req, res, next) => {
    try {
        const { industry, stage, location, maxFunding, sort } = req.query
        const page = Math.max(1, parseInt(req.query.page, 10) || 1)
        const limit = Math.min(24, Math.max(1, parseInt(req.query.limit, 10) || 8))

        const filter = { status: "active" }

        if (industry) {
            const industries = String(industry).split(",").map((item) => item.trim()).filter(Boolean)
            if (industries.length > 0) filter.industry = { $in: industries }
        }

        if (stage) filter.stage = String(stage)

        if (location && String(location).trim()) {
            filter.location = { $regex: escapeRegex(String(location).trim().slice(0, 80)), $options: "i" }
        }

        if (maxFunding !== undefined && maxFunding !== "" && Number.isFinite(Number(maxFunding))) {
            filter.fundingGoal = { $lte: Number(maxFunding) }
        }

        const sortBy = Object.hasOwn(discoverSorts, sort) ? discoverSorts[sort] : discoverSorts.newest

        const [found, total] = await Promise.all([
            Startup.find(filter)
                .select("startupName industry stage teamSize location fundingGoal overview logo banner createdAt owner")
                .populate("owner", "username")
                .sort(sortBy)
                .skip((page - 1) * limit)
                .limit(limit)
                .lean(),
            Startup.countDocuments(filter),
        ])

        const saved = await Bookmark.find({
            user: req.user._id,
            startup: { $in: found.map((startup) => startup._id) },
        }).select("startup").lean()

        const savedIds = new Set(saved.map((bookmark) => bookmark.startup.toString()))

        const startups = found.map((startup) => ({
            ...startup,
            bookmarked: savedIds.has(startup._id.toString()),
        }))

        res.json({ startups, total, page, pages: Math.ceil(total / limit) })
    } catch (err) {
        next(err)
    }


}


const getStartupById = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            res.status(404)
            throw new Error("Startup not found.")
        }

        const startup = await Startup.findById(req.params.id).populate("owner", "username")

        const isOwner = startup?.owner?._id.toString() === req.user._id.toString()
        const canView = startup && (startup.status === "active" || isOwner || req.user.role === "admin")

        if (!canView) {
            res.status(404)
            throw new Error("Startup not found.")
        }

        res.json({ startup })
    } catch (err) {
        next(err)
    }
}


const MAX_SLIDES = 20

const addSlide = async (req, res, next) => {
    try {
        if (!req.file) {
            res.status(400)
            throw new Error("Choose a slide image to upload.")
        }

        const startup = await Startup.findOne({ owner: req.user._id })
        if (!startup) {
            res.status(404)
            throw new Error("No startup profile found.")
        }

        if (startup.slides.length >= MAX_SLIDES) {
            res.status(400)
            throw new Error(`You can add up to ${MAX_SLIDES} slides.`)
        }

        startup.slides.push({ image: `/uploads/${req.file.filename}` })
        await startup.save()

        res.status(201).json({ slides: startup.slides })
    } catch (err) {
        if (req.file) await removeFile(req.file.filename)
        next(err)
    }
}

const deleteSlide = async (req, res, next) => {
    try {
        const startup = await Startup.findOne({ owner: req.user._id })
        if (!startup) {
            res.status(404)
            throw new Error("No startup profile found.")
        }

        const slide = startup.slides.id(req.params.slideId)
        if (!slide) {
            res.status(404)
            throw new Error("Slide not found.")
        }

        const storedImage = slide.image
        startup.slides.pull(slide._id)
        await startup.save()
        await removeFile(storedImage)

        res.json({ slides: startup.slides })
    } catch (err) {
        next(err)
    }
}

export { createStartup, getMyStartup, updateMyStartup, getAllStartups, updateStartupStatus, getDiscoverStartups, getStartupById, addSlide, deleteSlide }