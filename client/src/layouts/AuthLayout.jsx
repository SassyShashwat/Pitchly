import { Navigate, Outlet } from "react-router"
import useAuth from "../context/useAuth"
import dashboardPathForUser from "../utils/authRedirect"

const AuthLayout = () => {
    const { user, isAuthLoading } = useAuth()

    if (isAuthLoading) {
        return <div role="status" className="min-h-screen center font-body-sm text-body-sm text-on-surface-variant">Checking your session...</div>
    }

    const dashboardPath = dashboardPathForUser(user)
    if (dashboardPath) return <Navigate to={dashboardPath} replace />

    return <Outlet />
}

export default AuthLayout