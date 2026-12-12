import { useEffect, useState } from "react"
import { getMyStartupReq } from "../api/startupApi"
import StartupBanner from "../components/UserComps/Startup/StartupBanner"
import ExecutiveOverview from "../components/UserComps/Startup/ExecutiveOverview"
import CoreLeadership from "../components/UserComps/Startup/CoreLeadership"
import RoadmapMilestones from "../components/UserComps/Startup/RoadmapMilestones"
import ConnectRow from "../components/UserComps/Startup/ConnectRow"
import UpdateStartupModal from "../components/UserComps/Startup/UpdateStartupModal"

const MyStartup = () => {

    const [startup, setStartup] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [editing, setEditing] = useState(false)

    useEffect(() => {
        getMyStartupReq()
            .then(({ startup }) => setStartup(startup))
            .catch((err) => setError(err.response?.data?.message ?? "Failed to load your startup."))
            .finally(() => setLoading(false))
    }, [])

    if (loading) {
        return <p className="font-body-sm text-body-sm text-on-surface-variant">Loading your startup...</p>
    }

    if (error) {
        return <p className="font-body-sm text-body-sm text-error">{error}</p>
    }

    const openEditor = () => setEditing(true)

    return (
        <>
            <StartupBanner startup={startup} onEdit={openEditor} />

            <div className="max-w-4xl space-y-10">
                <ExecutiveOverview
                    overview={startup.overview}
                    problem={startup.problem}
                    solution={startup.solution}
                    onEdit={openEditor}
                />

                <CoreLeadership team={startup.team ?? []} onEdit={openEditor} />

                <RoadmapMilestones roadmap={startup.roadmap ?? []} onEdit={openEditor} />

                <ConnectRow website={startup.website} linkedin={startup.linkedin} />
            </div>

            {editing && (
                <UpdateStartupModal
                    startup={startup}
                    onClose={() => setEditing(false)}
                    onSaved={(updated) => {
                        setStartup(updated)
                        setEditing(false)
                    }}
                />
            )}
        </>
    )
}

export default MyStartup