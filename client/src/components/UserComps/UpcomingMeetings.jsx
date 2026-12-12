import { useState, useEffect } from "react"
import { getMyMeetingsReq } from "../../api/meetingApi"
import Button from "../Button"

import { SiGooglemeet,SiZoom } from "../SolarIcons.jsx"

const UpcomingMeetings = ({ refreshKey, onSchedule }) => {

    const [meetings, setMeetings] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const platformIcon = {
        "Google Meet": { icon: SiGooglemeet, tone: "bg-primary/10 text-primary" },
        "Zoom": { icon: SiZoom, tone: "bg-primary/10 text-primary" },
    }

    useEffect(() => {
        getMyMeetingsReq()
            .then(({ meetings }) => {
                setError("")
                setMeetings(meetings)
            })
            .catch((err) => setError(err.response?.data?.message ?? "Could not load upcoming meetings."))
            .finally(() => setLoading(false))
    }, [refreshKey])

    return (
        <div className="bg-surface border border-outline-variant rounded-2xl overflow-hidden">
            <div className="flex items-start justify-between gap-4 p-4 pb-4 sm:items-center sm:p-6 sm:pb-4">
                <div className="min-w-0">
                    <h4 className="font-headline-md text-body-lg font-bold text-on-surface">Upcoming Meetings</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Your saved Google Meet and Zoom links.</p>
                </div>
                <Button onClick={onSchedule} className="shrink-0 text-xs">
                    Schedule Meeting
                </Button>
            </div>

            {error && <p role="alert" className="px-4 pb-3 font-body-sm text-body-sm text-error sm:px-6">{error}</p>}

            <div className="overflow-x-auto">
                <table className="w-full min-w-[640px]">
                    <thead>
                        <tr className="bg-surface-container-low text-left">
                            <th className="font-label-caps text-[11px] text-on-surface-variant uppercase tracking-wide px-4 py-3 sm:px-6">Meeting</th>
                            <th className="font-label-caps text-[11px] text-on-surface-variant uppercase tracking-wide px-4 py-3 sm:px-6">With</th>
                            <th className="font-label-caps text-[11px] text-on-surface-variant uppercase tracking-wide px-4 py-3 sm:px-6">Date</th>
                            <th className="font-label-caps text-[11px] text-on-surface-variant uppercase tracking-wide px-4 py-3 sm:px-6 text-right">Join</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={4} className="px-4 py-8 text-center font-body-sm text-body-sm text-on-surface-variant sm:px-6">Loading...</td>
                            </tr>
                        ) : meetings.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="px-4 py-8 text-center font-body-sm text-body-sm text-on-surface-variant sm:px-6">No upcoming meetings saved yet.</td>
                            </tr>
                        ) : (
                            meetings.map((meeting) => {
                                const config = platformIcon[meeting.platform] ?? platformIcon["Google Meet"]
                                return (
                                    <tr key={meeting._id} className="border-t border-outline-variant/30">
                                        <td className="px-4 py-4 sm:px-6">
                                            <div className="flex items-center gap-3">
                                                <span className={`w-8 h-8 rounded-lg center shrink-0 ${config.tone}`}>
                                                    <config.icon size={16} />
                                                </span>
                                                <p className="font-body-sm text-body-sm font-bold text-on-surface">{meeting.title}</p>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4 font-body-sm text-body-sm text-on-surface-variant sm:px-6">{meeting.withWhom || "—"}</td>
                                        <td className="px-4 py-4 font-body-sm text-body-sm text-on-surface sm:px-6">
                                            {new Date(meeting.date).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
                                        </td>
                                        <td className="px-4 py-4 text-right sm:px-6">

                                            <a href={meeting.joinLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-block px-4 py-1.5 rounded-lg bg-primary text-on-primary font-body-sm text-[11px] font-bold">
                                                Join
                                            </a>
                                        </td>
                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default UpcomingMeetings