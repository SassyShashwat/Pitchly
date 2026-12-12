import { Navigate, Outlet } from "react-router-dom"
import useAuth from "../context/useAuth"
import dashboardPathForUser from "../utils/authRedirect"

const ProtectedRoute = ({ allowedRoles }) => {

    const { user, isAuthLoading } = useAuth()

    if (isAuthLoading) {
        return <div role="status" className="min-h-screen center font-body-sm text-body-sm text-on-surface-variant">Checking your session...</div>
    }

    if (!user) return <Navigate to={allowedRoles?.includes("admin") ? "/admin/login" : "/auth/signin"} replace />

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to={dashboardPathForUser(user) ?? "/auth/signin"} replace />
    }

    return <Outlet />
}

export default ProtectedRoute