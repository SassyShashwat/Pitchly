import Meeting from "../models/Meeting.js"

const isValidJoinLink = (link, platform) => {
    try {
        const url = new URL(link)
        if (url.protocol !== "https:") return false

        if (platform === "Google Meet") return url.hostname === "meet.google.com"
        if (platform === "Zoom") return url.hostname === "zoom.us" || url.hostname.endsWith(".zoom.us")

        return false
    } catch {
        return false
    }
}

const getMyMeetings = async (req, res, next) => {
    try {
        const meetings = await Meeting.find({ createdBy: req.user._id, date: { $gte: new Date() } })
            .sort({ date: 1 })
            .limit(5)

        res.json({ meetings })
    } catch (err) {
        next(err)
    }
}

const createMeeting = async (req, res, next) => {
    try {
        const { title, withWhom, date, joinLink, platform } = req.body

        if (!title || !platform || !joinLink || !date) {
            res.status(400)
            throw new Error("Title, platform, join link, and date are required.")
        }

        const meetingDate = new Date(date)
        if (!Number.isFinite(meetingDate.getTime()) || meetingDate <= new Date()) {
            res.status(400)
            throw new Error("Meeting date must be a valid future date.")
        }

        if (!isValidJoinLink(joinLink, platform)) {
            res.status(400)
            throw new Error(`Please enter a valid ${platform} link (https).`)
        }

        const meeting = await Meeting.create({
            title,
            withWhom,
            platform,
            joinLink,
            date: meetingDate,
            createdBy: req.user._id,
        })

        res.status(201).json({ meeting })
    } catch (err) {
        next(err)
    }
}

export { getMyMeetings, createMeeting }