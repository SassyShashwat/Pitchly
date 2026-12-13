import multer from "multer"
import fs from "fs"
import crypto from "crypto"
import os from "node:os"
import path from "node:path"
import { fileURLToPath } from "url"

const uploadDir = process.env.VERCEL
    ? path.join(os.tmpdir(), "pitchly-uploads")
    : fileURLToPath(new URL("../uploads", import.meta.url))
fs.mkdirSync(uploadDir, { recursive: true })

const extensions = {
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/webp": ".webp",
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => cb(null, `${crypto.randomUUID()}${extensions[file.mimetype]}`),
})

const fileFilter = (req, file, cb) => {
    if (extensions[file.mimetype]) return cb(null, true)
    cb(new Error("Only PNG, JPG or WEBP images are allowed."))
}

const upload = multer({ storage, fileFilter, limits: { fileSize: 3 * 1024 * 1024 } })

const slideUpload = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } })

const startupImages = (req, res, next) => {
    upload.fields([{ name: "logo", maxCount: 1 }, { name: "banner", maxCount: 1 }])(req, res, (err) => {
        if (err) {
            res.status(400)
            return next(err)
        }
        next()
    })
}

const avatarImage = (req, res, next) => {
    upload.single("avatar")(req, res, (err) => {
        if (err) {
            res.status(400)
            return next(err)
        }
        next()
    })
}

const slideImage = (req, res, next) => {
    slideUpload.single("slide")(req, res, (err) => {
        if (err) {
            res.status(400)
            if (err.code === "LIMIT_FILE_SIZE") err.message = "Each slide must be under 5 MB."
            return next(err)
        }
        next()
    })
}

export { uploadDir, startupImages, avatarImage, slideImage }