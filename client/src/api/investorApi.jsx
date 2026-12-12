import axiosInstance from "./axiosInstance"

const getMyInvestorReq = async () => {
    const res = await axiosInstance.get("/investors/me")
    return res.data
}

const updateMyInvestorReq = async (data) => {
    const res = await axiosInstance.patch("/investors/me", data)
    return res.data
}

const getAllInvestorReq = async (params) => {
    const res = await axiosInstance.get("/investors", { params })
    return res.data
}

const updateInvestorStatusReq = async (id, status) => {
    const res = await axiosInstance.patch(`/investors/${id}/status`, { status })
    return res.data
}

export { getMyInvestorReq, updateMyInvestorReq, getAllInvestorReq, updateInvestorStatusReq }