import express from "express"
import protectMiddleware from "../middleware/protectMiddleware.js"
import { getMyBookmarks, addBookmark, removeBookmark } from "../controllers/bookmarkController.js"

const bookmarkRoute = express.Router()

bookmarkRoute.get("/", protectMiddleware, getMyBookmarks)
bookmarkRoute.put("/:startupId", protectMiddleware, addBookmark)
bookmarkRoute.delete("/:startupId", protectMiddleware, removeBookmark)

export default bookmarkRoute