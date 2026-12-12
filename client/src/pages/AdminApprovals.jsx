import { useState, useMemo, useEffect, useCallback } from "react"
import { useNavigate } from "react-router"
import { MdFileDownload, MdVisibility, MdCheckCircle, MdCancel, MdReplay, MdHourglassTop, MdTaskAlt } from "../components/SolarIcons.jsx"
import StatCard from "../components/StatCard"
import TableToolbar from "../components/AdminComps/TableToolbar"
import BulkActionBar from "../components/AdminComps/BulkActionBar"
import DataTable from "../components/AdminComps/DataTable"
import StatusBadge from "../components/AdminComps/StatusBadge"
import ActionsMenu from "../components/AdminComps/ActionsMenu"
import Pagination from "../components/AdminComps/Pagination"
import { statusDotTone } from "../config/adminApprovalsConfig"
import { industryFilters } from "../config/adminStartupsConfig"
import { getAllStartupReq, updateStartupStatusReq } from "../api/startupApi"
import downloadCsv from "../utils/downloadCsv"

const PAGE_SIZE = 5
const statusLabels = { pending: "Pending", active: "Approved", rejected: "Rejected", suspended: "Suspended" }
const statusOptions = ["All Statuses", "Pending", "Approved", "Suspended", "Rejected"]

const AdminApprovals = () => {
    const navigate = useNavigate()
    const [approvals, setApprovals] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [search, setSearch] = useState("")
    const [activeIndustry, setActiveIndustry] = useState("All")
    const [status, setStatus] = useState("All Statuses")
    const [selectedIds, setSelectedIds] = useState([])
    const [page, setPage] = useState(1)

    const loadApprovals = useCallback(async () => {
        try {
            const { startups } = await getAllStartupReq()
            setApprovals(startups.map((startup) => ({ ...startup, id: startup._id })))
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not load startup approvals.")
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        let isActive = true
        getAllStartupReq()
            .then(({ startups }) => {
                if (isActive) setApprovals(startups.map((startup) => ({ ...startup, id: startup._id })))
            })
            .catch((err) => {
                if (isActive) setError(err.response?.data?.message ?? "Could not load startup approvals.")
            })
            .finally(() => {
                if (isActive) setLoading(false)
            })

        return () => { isActive = false }
    }, [])

    const filteredApprovals = useMemo(() => {
        return approvals.filter((item) => {
            const matchesSearch =
                (item.startupName ?? "").toLowerCase().includes(search.toLowerCase()) ||
                (item.owner?.username ?? "").toLowerCase().includes(search.toLowerCase())
            const matchesIndustry = activeIndustry === "All" || item.industry === activeIndustry
            const matchesStatus = status === "All Statuses" || statusLabels[item.status] === status
            return matchesSearch && matchesIndustry && matchesStatus
        })
    }, [approvals, search, activeIndustry, status])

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

    const pageCount = Math.ceil(filteredApprovals.length / PAGE_SIZE)
    const visibleApprovals = filteredApprovals.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

    const handleToggleSelect = (id) => {
        setSelectedIds((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id])
    }

    const handleToggleSelectAll = () => {
        const visibleIds = visibleApprovals.map((item) => item.id)
        const allSelected = visibleIds.every((id) => selectedIds.includes(id))
        setSelectedIds(allSelected ? selectedIds.filter((id) => !visibleIds.includes(id)) : [...new Set([...selectedIds, ...visibleIds])])
    }

    const handleStatusChange = async (ids, nextStatus) => {
        setError("")
        try {
            await Promise.all(ids.map((id) => updateStartupStatusReq(id, nextStatus)))
            setSelectedIds([])
            await loadApprovals()
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not update startup approvals.")
        }
    }

    const columns = [
        {
            key: "startup",
            label: "Startup",
            render: (item) => (
                <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-lg center bg-primary/15 text-primary font-bold text-body-sm shrink-0">{(item.startupName ?? "?").charAt(0).toUpperCase()}</span>
                    <div>
                        <p className="font-body-sm text-body-sm font-bold text-on-surface">{item.startupName}</p>
                        <p className="font-body-sm text-[11px] text-on-surface-variant">{item.owner?.username ?? "—"}</p>
                    </div>
                </div>
            ),
        },
        {
            key: "industry",
            label: "Industry",
            render: (item) => (
                <span className="px-2.5 py-1 rounded-full bg-surface-container-low font-body-sm text-[11px] font-semibold text-on-surface-variant">
                    {item.industry}
                </span>
            ),
        },
        {
            key: "founder",
            label: "Founder",
            render: (item) => <span className="font-body-sm text-body-sm text-on-surface-variant">{item.owner?.username ?? "—"}</span>,
        },
        { key: "submitted", label: "Submitted", render: (item) => <span className="font-body-sm text-body-sm text-on-surface-variant">{new Date(item.createdAt).toLocaleDateString()}</span> },
        { key: "status", label: "Status", render: (item) => <StatusBadge status={statusLabels[item.status] ?? item.status} dotTone={statusDotTone} /> },
    ]

    const stats = [
        { icon: MdHourglassTop, label: "Pending Review", value: approvals.filter((item) => item.status === "pending").length, badge: approvals.some((item) => item.status === "pending") ? "Action Required" : null, badgeTone: "action" },
        { icon: MdTaskAlt, label: "Approved", value: approvals.filter((item) => item.status === "active").length },
        { icon: MdCancel, label: "Rejected", value: approvals.filter((item) => item.status === "rejected").length },
        { icon: MdCheckCircle, label: "Total Submissions", value: approvals.length },
    ]

    return (
        <>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="font-headline-lg text-headline-lg text-on-surface">Approvals</h1>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Review startup profiles and update their verification status.</p>
                </div>

                <button onClick={() => downloadCsv("startup-approvals.csv", ["Startup", "Founder", "Industry", "Submitted", "Status"], filteredApprovals.map((item) => [item.startupName, item.owner?.username, item.industry, item.createdAt, statusLabels[item.status]]))} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-on-primary font-body-sm text-[13px] font-bold">
                    <MdFileDownload size={16} /> Export Queue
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
                    statusOptions={statusOptions}
                    status={status}
                    onStatusChange={handleStatusFilterChange}
                />

                {selectedIds.length > 0 && (
                    <BulkActionBar
                        count={selectedIds.length}
                        onClear={() => setSelectedIds([])}
                        actions={[
                        { label: "Approve", icon: MdCheckCircle, onClick: () => handleStatusChange(selectedIds, "active") },
                        { label: "Reject", icon: MdCancel, danger: true, onClick: () => handleStatusChange(selectedIds, "rejected") },
                        ]}
                    />
                )}

                <DataTable
                    columns={columns}
                    rows={loading ? [] : visibleApprovals}
                    selectedIds={selectedIds}
                    onToggleSelect={handleToggleSelect}
                    onToggleSelectAll={handleToggleSelectAll}
                    emptyLabel={loading ? "Loading approvals..." : "No submissions match your search or filters."}
                    renderActions={(item) => (
                        item.status === "pending" ? (
                            <div className="flex items-center justify-end gap-2">
                                <button
                                    onClick={() => handleStatusChange([item.id], "active")}
                                    className="px-4 py-1.5 rounded-lg bg-primary text-on-primary font-body-sm text-[11px] font-bold"
                                >
                                    Approve
                                </button>
                                <button
                                    onClick={() => handleStatusChange([item.id], "rejected")}
                                    className="px-4 py-1.5 rounded-lg bg-error-container text-error font-body-sm text-[11px] font-bold"
                                >
                                    Reject
                                </button>
                            </div>
                        ) : (
                            <ActionsMenu
                                actions={[
                                    { label: "View Profile", icon: MdVisibility, onClick: () => navigate(`/admin/startups/${item.id}`) },
                                    { label: "Revert to Pending", icon: MdReplay, visible: item.status !== "pending", onClick: () => handleStatusChange([item.id], "pending") },
                                ]}
                            />
                        )
                    )}
                />

                <Pagination
                    page={page}
                    pageCount={pageCount}
                    totalCount={filteredApprovals.length}
                    pageSize={PAGE_SIZE}
                    onPrev={() => setPage((p) => Math.max(1, p - 1))}
                    onNext={() => setPage((p) => Math.min(pageCount, p + 1))}
                />
            </div>
        </>
    )
}

export default AdminApprovals