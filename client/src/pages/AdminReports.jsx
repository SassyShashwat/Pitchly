import { useEffect, useState } from "react"
import { MdFileDownload, MdGroup, MdRocketLaunch, MdVerifiedUser, MdInsights } from "../components/SolarIcons.jsx"
import StatCard from "../components/StatCard"
import { getAdminStatusReq } from "../api/statsApi"
import downloadCsv from "../utils/downloadCsv"

const AdminReports = () => {
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        getAdminStatusReq()
            .then(setStats)
            .catch((err) => setError(err.response?.data?.message ?? "Could not load platform report data."))
            .finally(() => setLoading(false))
    }, [])

    const cards = stats ? [
        { icon: MdGroup, label: "Total Users", value: stats.totalUsers },
        { icon: MdRocketLaunch, label: "Active Startups", value: stats.activeStartups },
        { icon: MdVerifiedUser, label: "Pending Startup Reviews", value: stats.pendingApprovals },
        { icon: MdInsights, label: "Investor Profiles", value: stats.totalInvestors },
    ] : []

    const handleExport = () => {
        if (!stats) {
            setError("Report data is not available yet. Please try again after it loads.")
            return
        }

        downloadCsv(
            "pitchly-platform-report.csv",
            ["Metric", "Value"],
            [
                ["Total Users", stats.totalUsers],
                ["Active Startups", stats.activeStartups],
                ["Pending Startup Reviews", stats.pendingApprovals],
                ["Suspended Startups", stats.suspendedStartups],
                ["Rejected Startups", stats.rejectedStartups],
                ["Total Investors", stats.totalInvestors],
                ["Verified Investors", stats.verifiedInvestors],
                ["Pending Investors", stats.pendingInvestors],
                ["Suspended Investors", stats.suspendedInvestors],
            ],
        )
    }

    return (
        <>
            <div className="flex min-w-0 flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="font-headline-lg text-headline-lg text-on-surface">Reports</h1>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Live account and profile counts from the platform.</p>
                </div>

                <button
                    disabled={loading || !stats}
                    onClick={handleExport}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 font-body-sm text-[13px] font-bold text-on-primary disabled:opacity-50 sm:w-auto"
                >
                    <MdFileDownload size={16} /> Export Report
                </button>
            </div>

            {error && <p role="alert" className="font-body-sm text-body-sm text-error">{error}</p>}
            {loading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {[1, 2, 3, 4].map((item) => <div key={item} className="bg-surface border border-outline-variant rounded-2xl p-5 h-28 animate-pulse" />)}
                </div>
            ) : stats && (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {cards.map((stat) => <StatCard key={stat.label} {...stat} />)}
                    </div>
                    <section className="space-y-4 rounded-xl border border-outline-variant bg-surface p-4 sm:p-6">
                        <div>
                            <h2 className="font-headline-md text-body-lg font-bold text-on-surface">Profile status breakdown</h2>
                            <p className="font-body-sm text-body-sm text-on-surface-variant">Current counts from startup and investor profiles.</p>
                        </div>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {[
                                ["Suspended startups", stats.suspendedStartups],
                                ["Rejected startups", stats.rejectedStartups],
                                ["Verified investors", stats.verifiedInvestors],
                                ["Pending investors", stats.pendingInvestors],
                                ["Suspended investors", stats.suspendedInvestors],
                            ].map(([label, value]) => (
                                <div key={label} className="rounded-xl bg-surface-container-low p-4">
                                    <dt className="font-body-sm text-body-sm text-on-surface-variant">{label}</dt>
                                    <dd className="font-headline-md text-headline-md font-bold text-on-surface">{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                </>
            )}
        </>
    )
}

export default AdminReports