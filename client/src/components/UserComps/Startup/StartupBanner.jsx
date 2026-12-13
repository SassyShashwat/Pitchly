import { MdEdit, MdLocationOn, MdSavings, MdPeople } from "../../SolarIcons.jsx"
import assetUrl from "../../../utils/assetUrl"

const StartupBanner = ({ startup, onEdit }) => {

    const banner = assetUrl(startup.banner)
    const logo = assetUrl(startup.logo)

    const meta = [
        startup.location && { icon: MdLocationOn, text: startup.location },
        startup.fundingGoal > 0 && { icon: MdSavings, text: `$${startup.fundingGoal}M funding goal` },
        startup.teamSize && { icon: MdPeople, text: `${startup.teamSize} people` },
    ].filter(Boolean)

    return (
        <div>
            <div
                className="relative h-80 rounded-t-xl overflow-hidden bg-[url('./assets/banner.optimized.webp')] bg-center bg-cover"
                style={banner ? { backgroundImage: `url("${banner}")` } : undefined}
            >
                {onEdit && (
                    <button
                        type="button"
                        onClick={onEdit}
                        className="absolute right-4 top-4 flex items-center gap-1.5 rounded-lg bg-black/40 px-3 py-2 font-body-sm text-[12px] font-semibold text-white backdrop-blur"
                    >
                        <MdEdit size={14} /> Update Startup
                    </button>
                )}

                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end gap-3 rounded-xl bg-white/20 p-3 backdrop-blur-lg sm:bottom-7 sm:left-7 sm:right-auto sm:gap-5 sm:p-4">
                    {logo ? (
                        <img
                            src={logo}
                            alt={startup.startupName}
                            className="h-20 w-20 shrink-0 rounded-xl border-4 border-white/30 bg-transparent object-cover sm:h-24 sm:w-24"
                        />
                    ) : (
                        <span className="center h-20 w-20 shrink-0 rounded-xl border-4 border-white/30 bg-white/30 text-3xl font-bold text-white sm:h-24 sm:w-24">
                            {startup.startupName.charAt(0).toUpperCase()}
                        </span>
                    )}

                    <div className="min-w-0 flex-1 pb-1">
                        <div className="flex flex-wrap items-center gap-2">
                            <h1 className="break-words font-headline-lg text-2xl text-white sm:text-headline-lg">{startup.startupName}</h1>

                            {startup.stage && (
                                <span className="h-full rounded-full bg-white px-3 py-1 font-label-caps text-[10px] font-bold uppercase tracking-wide text-on-tertiary-fixed sm:px-5">
                                    {startup.stage}
                                </span>
                            )}
                        </div>

                        {meta.length > 0 && (
                            <div className="mt-2 flex flex-wrap items-center gap-2 font-body-sm text-body-sm text-on-secondary sm:gap-4">
                                {meta.map(({ icon: Icon, text }) => (
                                    <span key={text} className="flex items-center gap-1"><Icon size={16} /> {text}</span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default StartupBanner