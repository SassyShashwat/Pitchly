import { useState, useMemo, useEffect, useCallback } from "react"
import { MdFileDownload, MdVisibility, MdBlock, MdCheckCircleOutline, MdInsights, MdVerifiedUser } from "../components/SolarIcons.jsx"
import StatCard from "../components/StatCard"
import TableToolbar from "../components/AdminComps/TableToolbar"
import BulkActionBar from "../components/AdminComps/BulkActionBar"
import DataTable from "../components/AdminComps/DataTable"
import StatusBadge from "../components/AdminComps/StatusBadge"
import ActionsMenu from "../components/AdminComps/ActionsMenu"
import Pagination from "../components/AdminComps/Pagination"
import { getAllInvestorReq, updateInvestorStatusReq } from "../api/investorApi"
import downloadCsv from "../utils/downloadCsv"

const PAGE_SIZE = 5

const stageFilters = ["All", "Pre-Seed", "Seed", "Series A", "Series B+", "Growth"]
const statusFilters = ["All Statuses", "Pending", "Verified", "Suspended"]

const statusDotTone = {
    pending: "bg-tertiary",
    verified: "bg-emerald-500",
    suspended: "bg-error",
}

const AdminInvestors = () => {

    const [investors, setInvestors] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [search, setSearch] = useState("")
    const [activeStage, setActiveStage] = useState("All")
    const [status, setStatus] = useState("All Statuses")
    const [selectedIds, setSelectedIds] = useState([])
    const [page, setPage] = useState(1)
    const [selectedInvestor, setSelectedInvestor] = useState(null)

    const loadInvestors = useCallback(async () => {
        try {
            const { investors } = await getAllInvestorReq()
            setInvestors(investors.map((investor) => ({ ...investor, id: investor._id })))
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not load investor profiles.")
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        let isActive = true
        getAllInvestorReq()
            .then(({ investors }) => {
                if (isActive) setInvestors(investors.map((investor) => ({ ...investor, id: investor._id })))
            })
            .catch((err) => {
                if (isActive) setError(err.response?.data?.message ?? "Could not load investor profiles.")
            })
            .finally(() => {
                if (isActive) setLoading(false)
            })

        return () => { isActive = false }
    }, [])

    const filteredInvestors = useMemo(() => {
        return investors.filter((investor) => {
            const matchesSearch =
                (investor.investorName ?? "").toLowerCase().includes(search.toLowerCase()) ||
                (investor.owner?.username ?? "").toLowerCase().includes(search.toLowerCase())
            const matchesStage = activeStage === "All" || investor.stage === activeStage
            const matchesStatus = status === "All Statuses" || investor.status === status.toLowerCase()
            return matchesSearch && matchesStage && matchesStatus
        })
    }, [investors, search, activeStage, status])

    const handleSearchChange = (value) => {
        setSearch(value)
        setPage(1)
        setSelectedIds([])
    }

    const handleStageChange = (value) => {
        setActiveStage(value)
        setPage(1)
        setSelectedIds([])
    }

    const handleStatusFilterChange = (value) => {
        setStatus(value)
        setPage(1)
        setSelectedIds([])
    }

    const pageCount = Math.ceil(filteredInvestors.length / PAGE_SIZE)
    const visibleInvestors = filteredInvestors.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

    const handleToggleSelect = (id) => {
        setSelectedIds((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id])
    }

    const handleToggleSelectAll = () => {
        const visibleIds = visibleInvestors.map((investor) => investor._id)
        const allSelected = visibleIds.every((id) => selectedIds.includes(id))
        setSelectedIds(allSelected ? selectedIds.filter((id) => !visibleIds.includes(id)) : [...new Set([...selectedIds, ...visibleIds])])
    }

    const handleVerify = async (id) => {
        setError("")
        try {
            await updateInvestorStatusReq(id, "verified")
            await loadInvestors()
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not verify investor.")
        }
    }

    const handleToggleSuspend = async (id) => {
        setError("")
        const target = investors.find((investor) => investor._id === id)
        if (!target) return
        try {
            await updateInvestorStatusReq(id, target.status === "suspended" ? "verified" : "suspended")
            await loadInvestors()
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not update investor status.")
        }
    }

    const handleVerifySelected = async () => {
        await handleBulkStatus("verified")
    }

    const handleSuspendSelected = async () => {
        await handleBulkStatus("suspended")
    }

    const handleBulkStatus = async (nextStatus) => {
        setError("")
        try {
            await Promise.all(selectedIds.map((id) => updateInvestorStatusReq(id, nextStatus)))
            setSelectedIds([])
            await loadInvestors()
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not update selected investors.")
        }
    }

    const columns = [
        {
            key: "investor",
            label: "Investor",
            render: (investor) => (
                <div>
                    <p className="font-body-sm text-body-sm font-bold text-on-surface">{investor.investorName}</p>
                    <p className="font-body-sm text-[11px] text-on-surface-variant">{investor.owner?.username}</p>
                </div>
            ),
        },
        {
            key: "industries",
            label: "Focus",
            render: (investor) => (
                <div className="flex flex-wrap gap-1">
                    {(investor.industries ?? []).slice(0, 2).map((industry) => (
                        <span key={industry} className="px-2 py-0.5 rounded-full bg-surface-container-low font-body-sm text-[11px] font-semibold text-on-surface-variant">
                            {industry}
                        </span>
                    ))}
                </div>
            ),
        },
        { key: "stage", label: "Stage", render: (investor) => <span className="font-body-sm text-body-sm text-on-surface-variant">{investor.stage}</span> },
        { key: "range", label: "Investment Range", render: (investor) => <span className="font-numeric-data text-body-sm text-on-surface">{investor.investmentRange}</span> },
        { key: "status", label: "Status", render: (investor) => <StatusBadge status={investor.status} dotTone={statusDotTone} /> },
    ]

    const stats = [
        { icon: MdInsights, label: "Total Investors", value: investors.length },
        { icon: MdCheckCircleOutline, label: "Verified", value: investors.filter((investor) => investor.status === "verified").length },
        { icon: MdVerifiedUser, label: "Pending Review", value: investors.filter((investor) => investor.status === "pending").length, badge: investors.filter((investor) => investor.status === "pending").length > 0 ? "Needs Action" : null, badgeTone: "action" },
        { icon: MdBlock, label: "Suspended", value: investors.filter((investor) => investor.status === "suspended").length, badge: investors.filter((investor) => investor.status === "suspended").length > 0 ? "Critical" : null, badgeTone: "critical" },
    ]

    return (
        <>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="font-headline-lg text-headline-lg text-on-surface">Investors</h1>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Review and manage every investor profile on the platform.</p>
                </div>

                <button onClick={() => downloadCsv("investors.csv", ["Investor", "Owner", "Email", "Industries", "Stage", "Investment Range", "Status"], investors.map((investor) => [investor.investorName, investor.owner?.username, investor.owner?.email, investor.industries?.join("; "), investor.stage, investor.investmentRange, investor.status]))} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-on-primary font-body-sm text-[13px] font-bold">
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
                    searchPlaceholder="Search by investor or owner..."
                    pillOptions={stageFilters}
                    activePill={activeStage}
                    onPillChange={handleStageChange}
                    statusOptions={statusFilters}
                    status={status}
                    onStatusChange={handleStatusFilterChange}
                />

                {selectedIds.length > 0 && (
                    <BulkActionBar
                        count={selectedIds.length}
                        onClear={() => setSelectedIds([])}
                        actions={[
                            { label: "Verify", icon: MdCheckCircleOutline, onClick: handleVerifySelected },
                            { label: "Suspend", icon: MdBlock, danger: true, onClick: handleSuspendSelected },
                        ]}
                    />
                )}

                <DataTable
                    columns={columns}
                    rows={loading ? [] : visibleInvestors}
                    selectedIds={selectedIds}
                    onToggleSelect={handleToggleSelect}
                    onToggleSelectAll={handleToggleSelectAll}
                    emptyLabel={loading ? "Loading..." : "No investors match your search or filters."}
                    renderActions={(investor) => (
                        <ActionsMenu
                            actions={[
                                { label: "View Profile", icon: MdVisibility, onClick: () => setSelectedInvestor(investor) },
                                { label: "Verify Investor", icon: MdCheckCircleOutline, tone: "primary", visible: investor.status === "pending", onClick: () => handleVerify(investor._id) },
                                { label: investor.status === "suspended" ? "Reactivate" : "Suspend", icon: investor.status === "suspended" ? MdCheckCircleOutline : MdBlock, danger: investor.status !== "suspended", onClick: () => handleToggleSuspend(investor._id) },
                            ]}
                        />
                    )}
                />

                <Pagination
                    page={page}
                    pageCount={pageCount}
                    totalCount={filteredInvestors.length}
                    pageSize={PAGE_SIZE}
                    onPrev={() => setPage((p) => Math.max(1, p - 1))}
                    onNext={() => setPage((p) => Math.min(pageCount, p + 1))}
                />
            </div>

            {selectedInvestor && (
                <div className="fixed inset-0 z-50 center bg-black/40 p-4" onClick={() => setSelectedInvestor(null)}>
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="investor-profile-title"
                        className="w-full max-w-lg rounded-2xl bg-surface border border-outline-variant p-6 space-y-4"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex justify-between gap-4">
                            <div>
                                <h2 id="investor-profile-title" className="font-headline-md text-body-lg font-bold text-on-surface">{selectedInvestor.investorName}</h2>
                                <p className="font-body-sm text-body-sm text-on-surface-variant">{selectedInvestor.owner?.username} · {selectedInvestor.owner?.email}</p>
                            </div>
                            <button onClick={() => setSelectedInvestor(null)} className="text-primary font-body-sm">Close</button>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface">Investment stages: {selectedInvestor.stage || "Not specified"}</p>
                        <p className="font-body-sm text-body-sm text-on-surface">Typical range: {selectedInvestor.investmentRange || "Not specified"}</p>
                        <p className="font-body-sm text-body-sm text-on-surface">Industries: {selectedInvestor.industries?.join(", ") || "Not specified"}</p>
                        <StatusBadge status={selectedInvestor.status} dotTone={statusDotTone} />
                    </section>
                </div>
            )}
        </>
    )
}

export default AdminInvestors