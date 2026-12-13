import express from "express"
import cors from "cors"
import helmet from "helmet"
import dotenv from "dotenv"
import path from "node:path"
import { fileURLToPath } from "node:url"
import db from "./config/db.js"


import authRoute from "./routes/authRoute.js"
import { notFound, errHandlerMiddleware } from "./middleware/errHandlerMiddleware.js"


import { uploadDir } from "./middleware/uploadMiddleware.js"
import startupRoute from "./routes/startupRoute.js"
import meetingRoute from "./routes/meetingRoute.js"
import activityRoute from "./routes/activityRoute.js"


import investorRoute from "./routes/investorRoute.js"
import statsRoute from "./routes/statsRoute.js"


import bookmarkRoute from "./routes/bookmarkRoute.js"

dotenv.config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".env") })

const app = express()

app.use(cors({
    origin: [
        ...(process.env.CLIENT_URL ?? "").split(",").map((origin) => origin.trim().replace(/\/+$/, "")),
        "https://pitchly-taupe.vercel.app",
    ].filter(Boolean),
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
}))
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }))

app.use(async (req, res, next) => {
    try {
        await db()
        next()
    } catch (err) {
        next(err)
    }
})

app.use(express.json())

app.use("/uploads", express.static(uploadDir))

app.use("/api/auth", authRoute)
app.use("/api/startups", startupRoute)
app.use("/api/meetings", meetingRoute)


app.use("/api/activity", activityRoute)
app.use("/api/investors", investorRoute)
app.use("/api/stats", statsRoute)


app.use("/api/bookmarks", bookmarkRoute)

app.use(notFound)
app.use(errHandlerMiddleware)


if (!process.env.VERCEL) {
    app.listen(3000, () => {
        console.log("Server is running on http://localhost:3000")
    })
}

export default app
