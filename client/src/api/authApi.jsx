import axiosInstance from './axiosInstance'

const signUpReq = async (data) => {
    const res = await axiosInstance.post("/auth/signup", data)
    return res.data
}
const signInReq = async (data) => {
    const res = await axiosInstance.post("/auth/signin", data)
    return res.data
}
const adminSignInReq = async (data) => {
    const res = await axiosInstance.post("/auth/admin/signin", data)
    return res.data
}
const setupAdminReq = async (data) => {
    const res = await axiosInstance.post("/auth/admin/setup", data)
    return res.data
}
const logoutReq = async () => {
    const res = await axiosInstance.post("/auth/logout")
    return res.data
}
const getMeReq = async () => {
    const res = await axiosInstance.get("/auth/me")
    return res.data
}
const updateMeReq = async (formData) => {
    const res = await axiosInstance.patch("/auth/me", formData)
    return res.data
}
const changePasswordReq = async (data) => {
    const res = await axiosInstance.patch("/auth/password", data)
    return res.data
}
const getSessionsReq = async () => {
    const res = await axiosInstance.get("/auth/sessions")
    return res.data
}
const revokeSessionReq = async (id) => {
    const res = await axiosInstance.delete(`/auth/sessions/${id}`)
    return res.data
}
const getAllUsersReq = async () => {
    const res = await axiosInstance.get("/auth/users")
    return res.data
}
const updateUserRoleReq = async (id, role) => {
    const res = await axiosInstance.patch(`/auth/users/${id}/role`, { role })
    return res.data
}
const updateUserStatusReq = async (id, status) => {
    const res = await axiosInstance.patch(`/auth/users/${id}/status`, { status })
    return res.data
}

export { signInReq, adminSignInReq, setupAdminReq, signUpReq, logoutReq, getMeReq, updateMeReq, changePasswordReq, getSessionsReq, revokeSessionReq, getAllUsersReq, updateUserRoleReq, updateUserStatusReq }