import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Button from "./HomeComps/Button";
import { useLocation, useNavigate } from "react-router";
import { MdMenu, MdClose } from "./SolarIcons.jsx";
import useAuth from "../context/useAuth";
import assetUrl from "../utils/assetUrl";
import dashboardPathForUser from "../utils/authRedirect";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    { label: "Community", href: "/community" },
    { label: "About", href: "/about" },
];

const ProfileIdentity = ({ user, compact = false }) => {
    const avatar = assetUrl(user.avatar)
    const size = compact ? "h-8 w-8" : "h-9 w-9"

    return (
        <div className="flex min-w-0 items-center gap-2">
            {avatar ? (
                <img src={avatar} alt="" className={`${size} shrink-0 rounded-full object-cover`} />
            ) : (
                <span className={`${size} shrink-0 rounded-full bg-primary/10 text-primary center font-semibold`}>
                    {user.username?.charAt(0).toUpperCase()}
                </span>
            )}
            <span className="max-w-32 truncate font-body-sm text-body-sm font-semibold text-on-surface">
                {user.username}
            </span>
        </div>
    )
}

export default function NavBar() {

    const [open, setOpen] = useState(false);
    const navigate = useNavigate()
    const location = useLocation()
    const { user, isAuthLoading } = useAuth()
    const dashboardPath = dashboardPathForUser(user)

    const handleClick = (link) => {
        navigate(link.href)
        setOpen(false)
    };

    const navigateTo = (path) => {
        navigate(path)
        setOpen(false)
    }

    const accountActions = (compact = false) => {
        if (isAuthLoading) {
            return <span role="status" className="font-body-sm text-body-sm text-on-surface-variant">Loading account...</span>
        }

        if (user) {
            return (
                <>
                    {dashboardPath && (
                        <Button
                            variant="primary"
                            className={compact ? "w-full px-6 py-2" : "px-6 py-2"}
                            onClick={() => navigateTo(dashboardPath)}
                        >
                            Dashboard
                        </Button>
                    )}
                    <ProfileIdentity user={user} compact={compact} />
                </>
            )
        }

        return (
            <>
                <Button variant="ghost" className={compact ? "w-full px-6 py-2" : "px-6 py-2"} onClick={() => navigateTo("/auth/signin")}>
                    Sign In
                </Button>
                <Button variant="primary" className={compact ? "w-full px-6 py-2" : "px-6 py-2"} onClick={() => navigateTo("/auth/signup")}>
                    Create Account
                </Button>
            </>
        )
    }

    return (
        <nav className="fixed top-0 left-0 right-0 h-nav_height z-50 backdrop-blur-md bg-surface/80 border border-outline-variant flex items-center px-margin_mobile md:px-margin_desktop m-2 rounded-xl">
            <ul className="max-w-max_width w-full mx-auto flex items-center justify-between">
                <li className="flex items-center gap-12">
                    <span className="font-headline-md text-headline-md font-bold text-primary center gap-3">
                        <img src="/logo.svg" alt="pitchly_logo" width={40} />Pitchly
                    </span>
                    <ul className="hidden md:flex gap-8 md:items-center">
                        {navLinks.map((link) => (
                            <li key={link.label}>
                                <button
                                    type="button"
                                    aria-current={location.pathname === link.href ? "page" : undefined}
                                    onClick={() => handleClick(link)}
                                    className={
                                        location.pathname === link.href
                                            ? "font-body-sm text-body-sm text-primary font-bold border-b-2 border-primary pb-1"
                                            : "font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-150"
                                    }
                                >
                                    {link.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </li>

                <li className="hidden md:flex items-center gap-4">
                    {accountActions()}
                </li>

                <li className="md:hidden">
                    <button
                        type="button"
                        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={open}
                        aria-controls="public-mobile-navigation"
                        className="flex h-10 w-10 items-center justify-center"
                        onClick={() => setOpen((o) => !o)}
                    >
                        {open ? <MdClose size={24} /> : <MdMenu size={24} />}
                    </button>
                </li>

            </ul>
            <AnimatePresence>
                {open && (
                    <motion.ul
                        id="public-mobile-navigation"
                        aria-label="Mobile navigation"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute top-nav_height left-0 right-0 mt-2 flex max-h-[calc(100dvh-6rem)] flex-col gap-4 overflow-y-auto rounded-xl border border-outline-variant bg-surface p-6 md:hidden"
                    >
                        {navLinks.map((link) => (
                            <li key={link.label}>
                                <button
                                    type="button"
                                    aria-current={location.pathname === link.href ? "page" : undefined}
                                    onClick={() => handleClick(link)}
                                    className={`w-full text-center ${
                                        location.pathname === link.href
                                            ? "font-body-sm text-body-sm text-primary font-bold border-b-2 border-primary pb-1"
                                            : "font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-150"
                                    }`}
                                >
                                    {link.label}
                                </button>
                            </li>
                        ))}

                        <li className="flex flex-col items-center justify-center gap-4">
                            {accountActions(true)}
                        </li>

                    </motion.ul>
                )}
            </AnimatePresence>
        </nav>
    );
}
