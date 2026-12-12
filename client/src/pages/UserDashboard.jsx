import { MdEdit } from "../components/SolarIcons.jsx"

import UpcomingMeetings from "../components/UserComps/UpcomingMeetings"
import ScheduleMeeting from "../components/UserComps/ScheduleMeeting"

import QuickActions from "../components/UserComps/QuickActions"
import StartupBanner from "../components/UserComps/Startup/StartupBanner"
import Button from "../components/Button"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router"
import useAuth from "../context/useAuth"
import { getMyStartupReq } from "../api/startupApi"

const UserDashboard = () => {

    const nav = useNavigate()
    const { user } = useAuth()
    const isInvestor = user?.role === "investor"

    const [startup, setStartup] = useState(null)
    const [startupError, setStartupError] = useState("")
    const [meetingOpen, setMeetingOpen] = useState(false)
    const [refreshKey, setRefreshKey] = useState(0)

    useEffect(() => {
        if (!user || isInvestor) return

        let isActive = true
        getMyStartupReq()
            .then(({ startup }) => {
                if (isActive) setStartup(startup)
            })
            .catch((err) => {
                if (isActive) {
                    setStartupError(err.response?.data?.message ?? "Could not load your startup.")
                }
            })

        return () => { isActive = false }
    }, [isInvestor, user])

    return (
        <>
            <div className="flex flex-wrap items-center justify-between gap-4">
                {isInvestor ? (
                    <div className="space-y-2">
                        <h1 className="font-headline-lg text-headline-lg text-on-surface">Investor Dashboard</h1>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                            Discover startups that match your investment interests.
                        </p>
                    </div>
                ) : (
                    <div className="w-full space-y-4">
                        {startup && <StartupBanner startup={startup} />}
                        {startupError && <p role="alert" className="font-body-sm text-body-sm text-error">{startupError}</p>}
                        <Button className="flex items-center gap-2 text-xs" onClick={() => nav("/dashboard/startup")}>
                            <MdEdit size={14} /> Edit Startup
                        </Button>
                    </div>
                )}
                {isInvestor && (
                    <div className="flex flex-wrap gap-3">
                        <Button className="text-xs" onClick={() => nav("/dashboard/discover")}>Discover Startups</Button>
                        <Button variant="secondary" className="text-xs" onClick={() => nav("/dashboard/bookmarks")}>Bookmarks</Button>
                    </div>
                )}
            </div>

            <UpcomingMeetings
                refreshKey={refreshKey}
                onSchedule={() => setMeetingOpen(true)}
            />

            <ScheduleMeeting
                open={meetingOpen}
                onClose={() => setMeetingOpen(false)}
                onCreated={() => setRefreshKey((k) => k + 1)}
            />
            {!isInvestor && <QuickActions />}
        </>
    )
}

export default UserDashboard