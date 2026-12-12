import axiosInstance from "./axiosInstance"

const createStartupReq = async (data) => {
    const res = await axiosInstance.post("/startups", data)

    return res.data
}


const getMyStartupReq = async () => {
    const res = await axiosInstance.get("/startups/me")

    return res.data
}


const updateMyStartupReq = async (formData) => {
    const res = await axiosInstance.patch("/startups/me", formData)

    return res.data
}


const getAllStartupReq = async (params) => {
    const res = await axiosInstance.get("/startups", { params })

    return res.data

}


const updateStartupStatusReq = async (id, status) => {
    const res = await axiosInstance.patch(`/startups/${id}/status`, { status })

    return res.data
}


const getDiscoverStartupsReq = async (params) => {
    const res = await axiosInstance.get("/startups/discover", { params })

    return res.data
}

const getStartupByIdReq = async (id) => {
    const res = await axiosInstance.get(`/startups/${id}`)

    return res.data
}

const addSlideReq = async (file) => {
    const data = new FormData()
    data.append("slide", file)

    const res = await axiosInstance.post("/startups/me/slides", data)

    return res.data
}

const deleteSlideReq = async (slideId) => {
    const res = await axiosInstance.delete(`/startups/me/slides/${slideId}`)

    return res.data
}

export { createStartupReq, addSlideReq,deleteSlideReq,getAllStartupReq, getMyStartupReq, updateMyStartupReq, updateStartupStatusReq ,getDiscoverStartupsReq,getStartupByIdReq}