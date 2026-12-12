import axiosInstance from "./axiosInstance"

const getPublicStatusReq = async () => {
    const res = await axiosInstance.get("/stats/public")
    return res.data
}

const getAdminStatusReq = async () => {
    const res = await axiosInstance.get("/stats/admin")

    return res.data
}

export { getPublicStatusReq, getAdminStatusReq }