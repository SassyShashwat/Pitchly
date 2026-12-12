import fs from "fs/promises"
import path from "path"
import { uploadDir } from "../middleware/uploadMiddleware.js"

const removeUpload = async (storedPath) => {
    if (!storedPath) return
    try {
        await fs.unlink(path.join(uploadDir, path.basename(storedPath)))
    } catch {
        return
    }
}

export default removeUpload