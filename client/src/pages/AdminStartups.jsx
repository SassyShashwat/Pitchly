import { useState, useMemo, useEffect, useCallback } from "react"
import { MdFileDownload, MdVisibility, MdBlock, MdCheckCircleOutline, MdCancel, MdRocketLaunch, MdVerifiedUser } from "../components/SolarIcons.jsx"
import { useNavigate } from "react-router"
import StatCard from "../components/StatCard"
import TableToolbar from "../components/AdminComps/TableToolbar"
import BulkActionBar from "../components/AdminComps/BulkActionBar"
import DataTable from "../components/AdminComps/DataTable"
import StatusBadge from "../components/AdminComps/StatusBadge"
import ActionsMenu from "../components/AdminComps/ActionsMenu"
import Pagination from "../components/AdminComps/Pagination"
import { industryFilters, statusFilters, statusDotTone } from "../config/adminStartupsConfig"
import downloadCsv from "../utils/downloadCsv"


import { getAllStartupReq, updateStartupStatusReq } from "../api/startupApi"
const PAGE_SIZE = 5
const statusLabels = {
    active: "Active",
    pending: "Pending Review",
    suspended: "Suspended",
    rejected: "Rejected",
}

const AdminStartups = () => {

    const navigate = useNavigate()
    const [startups, setStartups] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [search, setSearch] = useState("")
    const [activeIndustry, setActiveIndustry] = useState("All")
    const [status, setStatus] = useState("All Statuses")
    const [selectedIds, setSelectedIds] = useState([])
    const [page, setPage] = useState(1)


    const filteredStartups = useMemo(() => {
        return startups.filter((startup) => {
            const matchesSearch =
                (startup.startupName ?? "").toLowerCase().includes(search.toLowerCase()) ||
                (startup.owner?.username ?? "").toLowerCase().includes(search.toLowerCase())
            const matchesIndustry = activeIndustry === "All" || startup.industry === activeIndustry
            const matchesStatus = status === "All Statuses" || statusLabels[startup.status] === status
            return matchesSearch && matchesIndustry && matchesStatus
        })
    }, [startups, search, activeIndustry, status])


    const loadStartups = useCallback(async () => {
        try {
            const { startups } = await getAllStartupReq()
            setStartups(startups.map((startup) => ({ ...startup, id: startup._id })))
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not load startups.")
        } finally {
            setLoading(false)
        }
    }, [])

    const handleSearchChange = (value) => {
        setSearch(value)
        setPage(1)
        setSelectedIds([])
    }

    const handleIndustryChange = (value) => {
        setActiveIndustry(value)
        setPage(1)
        setSelectedIds([])
    }

    const handleStatusFilterChange = (value) => {
        setStatus(value)
        setPage(1)
        setSelectedIds([])
    }

    useEffect(() => {
        let isActive = true
        getAllStartupReq()
            .then(({ startups }) => {
                if (isActive) setStartups(startups.map((startup) => ({ ...startup, id: startup._id })))
            })
            .catch((err) => {
                if (isActive) setError(err.response?.data?.message ?? "Could not load startups.")
            })
            .finally(() => {
                if (isActive) setLoading(false)
            })

        return () => { isActive = false }
    }, [])
    
    const pageCount = Math.ceil(filteredStartups.length / PAGE_SIZE)
    const visibleStartups = filteredStartups.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

    const handleToggleSelect = (id) => {
        setSelectedIds((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id])
    }

    const handleToggleSelectAll = () => {
        const visibleIds = visibleStartups.map((startup) => startup.id)
        const allSelected = visibleIds.every((id) => selectedIds.includes(id))
        setSelectedIds(allSelected ? selectedIds.filter((id) => !visibleIds.includes(id)) : [...new Set([...selectedIds, ...visibleIds])])
    }

    const handleUpdateStatus = async (id, nextStatus) => {
        setError("")
        try {
            await updateStartupStatusReq(id, nextStatus)
            await loadStartups()
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not update startup status.")
        }
    }

    const handleBulkStatus = async (nextStatus) => {
        setError("")
        try {
            await Promise.all(selectedIds.map((id) => updateStartupStatusReq(id, nextStatus)))
            setSelectedIds([])
            await loadStartups()
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not update selected startups.")
        }
    }

    const columns = [
        {
            key: "startup",
            label: "Startup",
            render: (startup) => (
                <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-lg center bg-primary/15 text-primary font-bold text-body-sm shrink-0">{(startup.startupName ?? "?").charAt(0).toUpperCase()}</span>
                    <div>
                        <p className="font-body-sm text-body-sm font-bold text-on-surface">{startup.startupName}</p>
                        <p className="font-body-sm text-[11px] text-on-surface-variant">{startup.owner?.username ?? "—"}</p>
                    </div>
                </div>
            ),
        },
        {
            key: "industry",
            label: "Industry",
            render: (startup) => (
                <span className="px-2.5 py-1 rounded-full bg-surface-container-low font-body-sm text-[11px] font-semibold text-on-surface-variant">
                    {startup.industry}
                </span>
            ),
        },
        { key: "stage", label: "Stage", render: (startup) => <span className="font-body-sm text-body-sm text-on-surface-variant">{startup.stage}</span> },
        { key: "funding", label: "Funding Goal", render: (startup) => <span className="font-numeric-data text-body-sm text-on-surface">{startup.fundingGoal ? `${startup.fundingGoal}M` : "—"}</span> },
        { key: "status", label: "Status", render: (startup) => <StatusBadge status={statusLabels[startup.status] ?? startup.status} dotTone={statusDotTone} /> },
    ]

    const stats = [
        { icon: MdRocketLaunch, label: "Total Startups", value: startups.length },
        { icon: MdCheckCircleOutline, label: "Active", value: startups.filter((startup) => startup.status === "active").length },
        { icon: MdVerifiedUser, label: "Pending Review", value: startups.filter((startup) => startup.status === "pending").length, badge: startups.some((startup) => startup.status === "pending") ? "Needs Action" : null, badgeTone: "action" },
        { icon: MdBlock, label: "Suspended", value: startups.filter((startup) => startup.status === "suspended").length, badge: startups.some((startup) => startup.status === "suspended") ? "Critical" : null, badgeTone: "critical" },
    ]

    return (
        <>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="font-headline-lg text-headline-lg text-on-surface">Startups</h1>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Track and manage every startup profile on the platform.</p>
                </div>

                <button onClick={() => downloadCsv("startups.csv", ["Startup", "Founder", "Industry", "Stage", "Funding goal (M)", "Status"], startups.map((startup) => [startup.startupName, startup.owner?.username, startup.industry, startup.stage, startup.fundingGoal, statusLabels[startup.status]]))} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-on-primary font-body-sm text-[13px] font-bold">
                    <MdFileDownload size={16} /> Export List
                </button>
            </div>

            {error && <p role="alert" className="font-body-sm text-body-sm text-error">{error}</p>}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
            </div>

            <div className="bg-surface border border-outline-variant rounded-xl overflow-hidden">
                <TableToolbar
                    search={search}
                    onSearchChange={handleSearchChange}
                    searchPlaceholder="Search by startup or founder..."
                    pillOptions={industryFilters}
                    activePill={activeIndustry}
                    onPillChange={handleIndustryChange}
                    statusOptions={statusFilters}
                    status={status}
                    onStatusChange={handleStatusFilterChange}
                />

                {selectedIds.length > 0 && (
                    <BulkActionBar
                        count={selectedIds.length}
                        onClear={() => setSelectedIds([])}
                        actions={[
                            { label: "Suspend", icon: MdBlock, onClick: () => handleBulkStatus("suspended") },
                            { label: "Reject", icon: MdCancel, danger: true, onClick: () => handleBulkStatus("rejected") },
                        ]}
                    />
                )}

                <DataTable
                    columns={columns}
                    rows={loading ? [] : visibleStartups}
                    selectedIds={selectedIds}
                    onToggleSelect={handleToggleSelect}
                    onToggleSelectAll={handleToggleSelectAll}
                    emptyLabel={loading ? "Loading startups..." : "No startups match your search or filters."}
                    renderActions={(startup) => (
                        <ActionsMenu
                            actions={[
                                { label: "View Profile", icon: MdVisibility, onClick: () => navigate(`/admin/startups/${startup.id}`) },
                                { label: "Approve Startup", icon: MdCheckCircleOutline, tone: "primary", visible: startup.status === "pending", onClick: () => handleUpdateStatus(startup.id, "active") },
                                { label: startup.status === "suspended" ? "Reactivate" : "Suspend", icon: startup.status === "suspended" ? MdCheckCircleOutline : MdBlock, visible: ["active", "suspended"].includes(startup.status), onClick: () => handleUpdateStatus(startup.id, startup.status === "suspended" ? "active" : "suspended") },
                                { label: "Reject", icon: MdCancel, danger: true, visible: startup.status === "pending", onClick: () => handleUpdateStatus(startup.id, "rejected") },
                            ]}
                        />
                    )}
                />

                <Pagination
                    page={page}
                    pageCount={pageCount}
                    totalCount={filteredStartups.length}
                    pageSize={PAGE_SIZE}
                    onPrev={() => setPage((p) => Math.max(1, p - 1))}
                    onNext={() => setPage((p) => Math.min(pageCount, p + 1))}
                />
            </div>
        </>
    )
}

export default AdminStartups