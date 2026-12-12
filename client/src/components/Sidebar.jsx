import { useEffect } from "react"
import { AnimatePresence, motion } from "motion/react"
import { useNavigate, useLocation } from "react-router"
import Button from "./Button"

const SidebarContents = ({ brandTitle, brandSubtitle, navItems, quickAction, bottomLinks, profile, onNavigate }) => {
    const location = useLocation()

    return (
        <div className="flex h-full flex-col justify-between">
            <div className="space-y-8">
                <div className="flex items-center gap-3">
                    <img src="/logo.svg" alt="" className="h-10 w-10 shrink-0" />
                    <div className="space-y-0.5">
                        <h2 className="font-headline-md text-body-lg font-bold text-on-surface">{brandTitle}</h2>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">{brandSubtitle}</p>
                    </div>
                </div>

                <nav aria-label="Dashboard navigation" className="space-y-1">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path || (item.path.split("/").length > 2 && location.pathname.startsWith(`${item.path}/`))
                        return (
                            <button
                                key={item.label}
                                onClick={() => onNavigate(item.path)}
                                aria-current={isActive ? "page" : undefined}
                                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg font-body-sm text-body-sm font-semibold transition-colors duration-150 relative ${isActive
                                    ? "bg-primary/10 text-primary"
                                    : "text-on-surface-variant hover:bg-surface-container-low"
                                    }`}
                            >
                                {isActive && (
                                    <motion.span
                                        layoutId="sidebar-active"
                                        className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-primary rounded-full"
                                    />
                                )}
                                <item.icon size={20} />
                                {item.label}
                            </button>
                        )
                    })}
                </nav>
            </div>

            <div className="space-y-4">
                {quickAction && (
                    <Button
                        variant="primary"
                        className="w-full flex items-center justify-center gap-2 "
                        onClick={() => {
                            quickAction.onClick()
                            onNavigate()
                        }}
                    >
                        <quickAction.icon size={18} /> {quickAction.label}
                    </Button>
                )}

                {bottomLinks.length > 0 && (
                    <div className="space-y-1">
                        {bottomLinks.map((link) => (
                            <button
                                key={link.label}
                                onClick={() => {
                                    link.onClick()
                                    onNavigate()
                                }}
                                className="w-full flex items-center gap-3 px-4 py-2 rounded-lg font-body-sm text-body-sm text-on-surface-variant hover:bg-surface-container-low transition-colors duration-150"
                            >
                                <link.icon size={20} /> {link.label}
                            </button>
                        ))}
                    </div>
                )}

                {profile && (
                    <div className="flex items-center gap-3 border-t border-outline-variant pt-4">
                        <img src={profile.avatar} alt={profile.name} className="w-9 h-9 rounded-full object-cover" />
                        <div>
                            <p className="font-body-sm text-body-sm font-bold text-on-surface leading-none">{profile.name}</p>
                            <p className="font-body-sm text-[11px] text-on-surface-variant mt-1">{profile.role}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

const Sidebar = ({ brandTitle, brandSubtitle, navItems, quickAction, bottomLinks = [], profile, mobileOpen, onMobileClose }) => {
    const navigate = useNavigate()

    useEffect(() => {
        if (!mobileOpen) return undefined

        const handleKeyDown = (event) => {
            if (event.key === "Escape") onMobileClose()
        }

        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [mobileOpen, onMobileClose])

    const handleNavigate = (path) => {
        if (path) navigate(path)
        onMobileClose()
    }

    return (
        <>
            <aside className="hidden lg:block w-64 h-screen sticky top-0 border-r border-outline-variant bg-surface p-6 shrink-0">
                <SidebarContents
                    brandTitle={brandTitle}
                    brandSubtitle={brandSubtitle}
                    navItems={navItems}
                    quickAction={quickAction}
                    bottomLinks={bottomLinks}
                    profile={profile}
                    onNavigate={handleNavigate}
                />
            </aside>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        className="fixed inset-0 z-50 lg:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.button
                            type="button"
                            aria-label="Close navigation menu"
                            className="absolute inset-0 bg-black/40"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={onMobileClose}
                        />
                        <motion.aside
                            id="mobile-dashboard-navigation"
                            role="dialog"
                            aria-modal="true"
                            aria-label="Dashboard navigation"
                            className="absolute inset-y-0 left-0 flex w-[min(20rem,85vw)] flex-col justify-between overflow-y-auto bg-surface p-6 shadow-xl"
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ duration: 0.2 }}
                        >
                            <SidebarContents
                                brandTitle={brandTitle}
                                brandSubtitle={brandSubtitle}
                                navItems={navItems}
                                quickAction={quickAction}
                                bottomLinks={bottomLinks}
                                profile={profile}
                                onNavigate={handleNavigate}
                            />
                        </motion.aside>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

export default Sidebar