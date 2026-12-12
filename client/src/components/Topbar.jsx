import { MdMenu, MdClose } from "./SolarIcons.jsx"

const Topbar = ({ user, mobileNavOpen, onMobileNavToggle }) => {

    return (
        <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-outline-variant bg-surface px-4 py-3 sm:gap-6 sm:px-6">
            <button
                type="button"
                aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileNavOpen}
                aria-controls="mobile-dashboard-navigation"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-on-surface hover:bg-surface-container-low lg:hidden"
                onClick={onMobileNavToggle}
            >
                {mobileNavOpen ? <MdClose size={22} /> : <MdMenu size={22} />}
            </button>

            <div className="ml-auto flex min-w-0 items-center gap-2 sm:gap-4">

                <div className="flex min-w-0 items-center gap-2 border-l border-outline-variant pl-3 sm:gap-3 sm:pl-4">
                    <div className="min-w-0 text-right">
                        <p className="max-w-40 truncate font-body-sm text-body-sm font-bold leading-none text-on-surface">{user.name}</p>
                        <p className="mt-1 max-w-40 truncate font-label-caps text-[10px] uppercase tracking-wide text-on-surface-variant">{user.role}</p>
                    </div>
                    {user.avatar ? (
                        <img src={user.avatar} alt={user.name} className="h-9 w-9 shrink-0 rounded-full object-cover sm:h-10 sm:w-10" />
                    ) : (
                        <span className="center h-9 w-9 shrink-0 rounded-full bg-primary/10 font-bold text-body-sm text-primary sm:h-10 sm:w-10">
                            {user.name?.charAt(0).toUpperCase()}
                        </span>
                    )}
                </div>
            </div>
        </header>
    )
}

export default Topbar