import { Link } from "react-router-dom"
import StatsRow from "../components/AdminComps/StatsRow"
import PendingVerifications from "../components/AdminComps/PendingVerifications"
import RecentActivity from "../components/AdminComps/RecentActivity"
import QuickActions from "../components/AdminComps/QuickActions"

const AdminDashboard = () => {
    return (
        <>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="font-headline-lg text-headline-lg text-on-surface">Admin Overview</h1>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Monitor platform health and manage verification workflows.</p>
                </div>

                <Link to="/admin/reports" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-on-primary font-body-sm text-[13px] font-bold">
                    View Reports
                </Link>
            </div>

            <StatsRow />

            <PendingVerifications />
            <RecentActivity />
            <QuickActions />
        </>
    )
}

export default AdminDashboard