import { useCallback, useState } from "react"
import { Outlet, useNavigate } from "react-router"
import Sidebar from "../components/Sidebar"
import Topbar from "../components/Topbar"
import useAuth from "../context/useAuth"
import assetUrl from "../utils/assetUrl"
import { investorSidebarProps } from "../config/dashboardConfig"

const roleLabels = {
    startup: "Founder",
    investor: "Investor",
    admin: "Admin",
}

const DashboardLayout = ({ sidebarProps, topbarProps }) => {

    const navigate = useNavigate()
    const [mobileNavOpen, setMobileNavOpen] = useState(false)
    const { user, logout } = useAuth()
    const activeSidebarProps = user?.role === "investor" ? investorSidebarProps : sidebarProps
    const quickAction = activeSidebarProps.quickAction
        ? { ...activeSidebarProps.quickAction, onClick: () => navigate(activeSidebarProps.quickAction.path) }
        : undefined

    const handleLogout = async () => {
        await logout()
        navigate("/auth/signin", { replace: true })
    }

    const closeMobileNav = useCallback(() => setMobileNavOpen(false), [])

    const bottomLinks = (activeSidebarProps.bottomLinks ?? []).map((link) => (
        link.action === "logout" ? { ...link, onClick: handleLogout } : link
    ))

    const topbarUser = {
        name: user?.username,
        role: roleLabels[user?.role] ?? user?.role,
        avatar: assetUrl(user?.avatar),
    }

    return (
        <div className="flex min-h-screen min-w-0 bg-background">
            <Sidebar
                {...activeSidebarProps}
                quickAction={quickAction}
                bottomLinks={bottomLinks}
                mobileOpen={mobileNavOpen}
                onMobileClose={closeMobileNav}
            />
            <div className="flex-1 min-w-0">
                <Topbar
                    {...topbarProps}
                    user={topbarUser}
                    mobileNavOpen={mobileNavOpen}
                    onMobileNavToggle={() => setMobileNavOpen((open) => !open)}
                />
                <main className="space-y-6 p-4 sm:p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default DashboardLayout