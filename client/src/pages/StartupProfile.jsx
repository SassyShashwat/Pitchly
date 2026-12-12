import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import useAuth from "../context/useAuth"
import { MdArrowBack } from "../components/SolarIcons.jsx"
import { getStartupByIdReq } from "../api/startupApi"
import StartupBanner from "../components/UserComps/Startup/StartupBanner"

import ExecutiveOverview from "../components/UserComps/Startup/ExecutiveOverview"
import CoreLeadership from "../components/UserComps/Startup/CoreLeadership"

import RoadmapMilestones from "../components/UserComps/Startup/RoadmapMilestones"

import SlideCarousel from "../components/UserComps/PitchDeck/SlideCarousel"
import toSlides from "../utils/toSlies"

import ConnectRow from "../components/UserComps/Startup/ConnectRow"

const BackLink = ({ isAdmin }) => (
    <Link
        to={isAdmin ? "/admin/startups" : "/dashboard/discover"}
        className="flex items-center gap-1.5 w-fit font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors duration-150"
    >
        <MdArrowBack size={16} /> {isAdmin ? "Back to Startups" : "Back to Discover"}
    </Link>
)

const StartupProfile = () => {

    const { id } = useParams()
    const { user } = useAuth()
    const isAdmin = user?.role === "admin"
    const [startup, setStartup] = useState(null)
    const [loadedId, setLoadedId] = useState(null)
    const [error, setError] = useState("")

    useEffect(() => {
        let ignore = false

        getStartupByIdReq(id)
            .then(({ startup }) => {
                if (!ignore) {
                    setStartup(startup)
                    setError("")
                }
            })
            .catch((err) => {
                if (!ignore) setError(err.response?.data?.message ?? "Could not load this startup.")
            })
            .finally(() => {
                if (!ignore) setLoadedId(id)
            })

        return () => {
            ignore = true
        }
    }, [id])

    if (loadedId !== id) {
        return <p className="font-body-sm text-body-sm text-on-surface-variant">Loading startup...</p>
    }

    if (error || !startup) {
        return (
            <div className="space-y-4">
                <p className="font-body-sm text-body-sm text-error">{error || "Startup not found."}</p>
                <BackLink isAdmin={isAdmin} />
            </div>
        )
    }

    const team = startup.team ?? []
    const roadmap = startup.roadmap ?? []

    const slides = toSlides(startup.slides)

    const hasDetails = Boolean(
        startup.overview || startup.problem || startup.solution ||
        team.length || roadmap.length || slides.length || startup.website || startup.linkedin
    )

    return (
        <>
            <StartupBanner startup={startup} />

            <div className="max-w-4xl space-y-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <BackLink isAdmin={isAdmin} />
                    {startup.owner?.username && (
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                            Founded by <span className="font-semibold text-on-surface">{startup.owner.username}</span>
                        </p>
                    )}
                </div>

                <ExecutiveOverview
                    overview={startup.overview}
                    problem={startup.problem}
                    solution={startup.solution}
                />

                <CoreLeadership team={team} />

                <RoadmapMilestones roadmap={roadmap} />

                {slides.length > 0 && (
                    <div>
                        <h3 className="font-headline-md text-body-lg font-bold text-primary mb-4">Pitch Deck</h3>
                        <SlideCarousel slides={slides} />
                    </div>
                )}

                <ConnectRow website={startup.website} linkedin={startup.linkedin} />

                {!hasDetails && (
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                        This startup hasn't added more details yet.
                    </p>
                )}
            </div>
        </>
    )
}

export default StartupProfile