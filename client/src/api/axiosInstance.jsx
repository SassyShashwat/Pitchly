import axios from "axios";
import { clearAuthSession, getStoredToken } from "../utils/authStorage"

const configuredApiUrl = (import.meta.env.VITE_API_URL ?? "http://localhost:3000/api").replace(/\/+$/, "")
const apiBaseUrl = /\/api$/i.test(configuredApiUrl) ? configuredApiUrl : `${configuredApiUrl}/api`

const axiosInstance = axios.create({
    baseURL: apiBaseUrl
})

axiosInstance.interceptors.request.use((config) => {
    const token = getStoredToken()
    if (token) {
        config.headers.Authorization = `Bearer ${token}`

    }

    return config
})

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        const url = error.config?.url ?? ""
        const isAuthAttempt = url.includes("/auth/signin") || url.includes("/auth/signup") || url.includes("/auth/admin/signin") || url.includes("/auth/admin/setup")
        const hadToken = Boolean(getStoredToken())

        if (error.response?.status === 401 && hadToken && !isAuthAttempt) {
            clearAuthSession()
            window.location.assign("/auth/signin")
        }

        return Promise.reject(error)
    }
)

export default axiosInstance