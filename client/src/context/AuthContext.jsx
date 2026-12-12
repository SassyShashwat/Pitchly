import { useEffect, useState } from "react"
import { getMeReq, signInReq, adminSignInReq, setupAdminReq, signUpReq, logoutReq } from "../api/authApi"
import { clearAuthSession, getStoredToken, saveAuthSession, updateStoredUser } from "../utils/authStorage"
import AuthContext from "./authContext"

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [isAuthLoading, setIsAuthLoading] = useState(() => Boolean(getStoredToken()))

    useEffect(() => {
        let isActive = true
        const token = getStoredToken()

        if (!token) {
            clearAuthSession()
            return () => { isActive = false }
        }

        getMeReq()
            .then(({ user: verifiedUser }) => {
                if (!isActive) return
                setUser(verifiedUser)
                updateStoredUser(verifiedUser)
            })
            .catch(() => {
                if (!isActive) return
                clearAuthSession()
                setUser(null)
            })
            .finally(() => {
                if (isActive) setIsAuthLoading(false)
            })

        return () => { isActive = false }
    }, [])

    const signup = async (data, rememberMe) => {
        const result = await signUpReq({ ...data, rememberMe })
        saveAuthSession(result.token, result.user, rememberMe)
        setUser(result.user)
        return result.user
    }

    const signin = async (data, rememberMe) => {
        const result = await signInReq({ ...data, rememberMe })
        saveAuthSession(result.token, result.user, rememberMe)
        setUser(result.user)
        return result.user
    }

    const adminSignin = async (data, rememberMe) => {
        const result = await adminSignInReq({ ...data, rememberMe })
        saveAuthSession(result.token, result.user, rememberMe)
        setUser(result.user)
        return result.user
    }

    const setupAdmin = async (data, rememberMe) => {
        const result = await setupAdminReq({ ...data, rememberMe })
        saveAuthSession(result.token, result.user, rememberMe)
        setUser(result.user)
        return result.user
    }

    const updateUser = (changes) => {
        const next = { ...user, ...changes }
        updateStoredUser(next)
        setUser(next)
    }

    const logout = async () => {
        await logoutReq().catch(() => null)
        clearAuthSession()
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, isAuthLoading, signup, signin, adminSignin, setupAdmin, updateUser, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export { AuthProvider }