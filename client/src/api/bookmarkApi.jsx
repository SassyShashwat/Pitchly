import axiosInstance from "./axiosInstance"

const getBookmarksReq = async () => {
    const res = await axiosInstance.get("/bookmarks")
    return res.data
}

const addBookmarkReq = async (startupId) => {
    const res = await axiosInstance.put(`/bookmarks/${startupId}`)
    return res.data
}

const removeBookmarkReq = async (startupId) => {
    const res = await axiosInstance.delete(`/bookmarks/${startupId}`)
    return res.data
}

export { getBookmarksReq, addBookmarkReq, removeBookmarkReq }