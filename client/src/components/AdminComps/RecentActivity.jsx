import { useState, useEffect } from "react"
import { getRecentActivityReq } from "../../api/activityApi"

const RecentActivity = () => {

    const [activities, setActivities] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        getRecentActivityReq()
            .then(({ activities }) => setActivities(activities))
            .catch((err) => setError(err.response?.data?.message ?? "Could not load recent activity."))
            .finally(() => setLoading(false))
    }, [])

    return (
        <div className="bg-surface border border-outline-variant rounded-xl overflow-hidden">
            <div className="flex items-center justify-between p-6 pb-4">
                <div>
                    <h4 className="font-headline-md text-body-lg font-bold text-on-surface">Recent Activity</h4>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Live platform events.</p>
                </div>
            </div>

            {error && <p role="alert" className="px-6 pb-3 font-body-sm text-body-sm text-error">{error}</p>}

            <div className="divide-y divide-outline-variant/30">
                {loading ? (
                    <p className="px-6 py-8 text-center font-body-sm text-body-sm text-on-surface-variant">Loading...</p>
                ) : activities.length === 0 ? (
                    <p className="px-6 py-8 text-center font-body-sm text-body-sm text-on-surface-variant">No activity yet.</p>
                ) : (
                    activities.map((activity) => (
                        <div key={activity._id} className="px-6 py-4">
                            <p className="font-body-sm text-body-sm text-on-surface">{activity.message}</p>
                            <p className="font-body-sm text-[11px] text-on-surface-variant mt-1">
                                {new Date(activity.createdAt).toLocaleString()}
                            </p>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default RecentActivity