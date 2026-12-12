import { useEffect, useState } from "react"
import { MdLaptop, MdPhoneIphone } from "../SolarIcons.jsx"
import { getSessionsReq, revokeSessionReq } from "../../api/authApi"
import timeAgo from "../../utils/time"

const isMobile = (device) => /iOS|Android/.test(device)

const ActiveSessionsCard = () => {

    const [sessions, setSessions] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        getSessionsReq()
            .then(({ sessions }) => setSessions(sessions))
            .catch((err) => setError(err.response?.data?.message ?? "Could not load your sessions."))
            .finally(() => setLoading(false))
    }, [])

    const handleRevoke = async (id) => {
        setError("")

        try {
            await revokeSessionReq(id)
            setSessions((prev) => prev.filter((session) => session.id !== id))
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not revoke that session.")
        }
    }

    return (
        <div className="bg-surface border border-outline-variant rounded-xl p-6 space-y-4">
            <div>
                <p className="font-body-sm text-body-sm font-bold text-on-surface">Active Sessions</p>
                <p className="font-body-sm text-[12px] text-on-surface-variant">Manage your currently logged-in devices across all platforms.</p>
            </div>

            {error && <p className="font-body-sm text-body-sm text-error">{error}</p>}

            {loading ? (
                <p className="font-body-sm text-body-sm text-on-surface-variant">Loading sessions...</p>
            ) : (
                <div className="space-y-3">
                    {sessions.map((session) => (
                        <div key={session.id} className="flex items-center justify-between gap-3 p-3 rounded-xl border border-outline-variant/30">
                            <div className="flex items-center gap-3 min-w-0">
                                <span className="w-9 h-9 rounded-lg bg-surface-container-low text-on-surface-variant center shrink-0">
                                    {isMobile(session.device) ? <MdPhoneIphone size={18} /> : <MdLaptop size={18} />}
                                </span>
                                <div className="min-w-0">
                                    <p className="font-body-sm text-body-sm font-bold text-on-surface truncate">{session.device}</p>
                                    <p className="font-body-sm text-[11px] text-on-surface-variant flex items-center gap-1.5">
                                        {session.current && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                                        {session.ip} • {session.current ? "Current session" : `Active ${timeAgo(session.lastUsedAt)}`}
                                    </p>
                                </div>
                            </div>

                            {!session.current && (
                                <button
                                    onClick={() => handleRevoke(session.id)}
                                    className="font-body-sm text-[12px] font-semibold text-primary shrink-0"
                                >
                                    Revoke Access
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default ActiveSessionsCard