import { useState, useMemo, useEffect, useCallback } from "react"
import { MdVisibility, MdBlock, MdCheckCircleOutline, MdVerifiedUser } from "../components/SolarIcons.jsx"
import StatCard from "../components/StatCard"
import { MdGroup, MdRocketLaunch, MdInsights } from "../components/SolarIcons.jsx"
import TableToolbar from "../components/AdminComps/TableToolbar"
import BulkActionBar from "../components/AdminComps/BulkActionBar"
import DataTable from "../components/AdminComps/DataTable"
import StatusBadge from "../components/AdminComps/StatusBadge"
import ActionsMenu from "../components/AdminComps/ActionsMenu"
import Pagination from "../components/AdminComps/Pagination"
import { roleFilters, statusFilters, roleTone, statusDotTone } from "../config/adminUsersConfig"

import { getAllUsersReq, updateUserRoleReq, updateUserStatusReq } from "../api/authApi"
import useAuth from "../context/useAuth"

const PAGE_SIZE = 5

const AdminUsers = () => {

    const { user: currentUser } = useAuth()
    const [users, setUsers] = useState([])

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [search, setSearch] = useState("")

    const [activeRole, setActiveRole] = useState("All")
    const [status, setStatus] = useState("All Statuses")
    const [selectedIds, setSelectedIds] = useState([])
    const [page, setPage] = useState(1)
    const [selectedUser, setSelectedUser] = useState(null)

    const loadUsers = useCallback(async () => {
        try {
            const { users } = await getAllUsersReq()
            setUsers(users)
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not load users.")
        } finally {
            setLoading(false)
        }
    }, [])

    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            const matchesSearch =
                user.username.toLowerCase().includes(search.toLowerCase()) ||
                user.email.toLowerCase().includes(search.toLowerCase())
            const matchesRole = activeRole === "All" || user.role === activeRole
            const matchesStatus = status === "All Statuses" || user.status === status
            return matchesSearch && matchesRole && matchesStatus
        })
    }, [users, search, activeRole, status])

    useEffect(() => {
        let isActive = true
        getAllUsersReq()
            .then(({ users }) => {
                if (isActive) setUsers(users)
            })
            .catch((err) => {
                if (isActive) setError(err.response?.data?.message ?? "Could not load users.")
            })
            .finally(() => {
                if (isActive) setLoading(false)
            })

        return () => { isActive = false }
    }, [])

    const handleSearchChange = (value) => {
        setSearch(value)
        setPage(1)
        setSelectedIds([])
    }

    const handleRoleChange = (value) => {
        setActiveRole(value)
        setPage(1)
        setSelectedIds([])
    }

    const handleStatusFilterChange = (value) => {
        setStatus(value)
        setPage(1)
        setSelectedIds([])
    }

    const pageCount = Math.ceil(filteredUsers.length / PAGE_SIZE)
    const visibleUsers = filteredUsers.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

    const handleToggleSelect = (id) => {
        setSelectedIds((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id])
    }

    const handleToggleSelectAll = () => {
        const visibleIds = visibleUsers.map((user) => user.id)
        const allSelected = visibleIds.every((id) => selectedIds.includes(id))
        setSelectedIds(allSelected ? selectedIds.filter((id) => !visibleIds.includes(id)) : [...new Set([...selectedIds, ...visibleIds])])
    }

    const handleStatusChange = async (ids, status) => {
        setError("")
        const allowedIds = ids.filter((id) => {
            const target = users.find((item) => item.id === id)
            return target && target.role !== "admin" && target.id !== currentUser?.id
        })

        if (allowedIds.length === 0) {
            setError("Select a non-admin account other than your own.")
            return
        }

        try {
            await Promise.all(allowedIds.map((id) => updateUserStatusReq(id, status)))
            setSelectedIds([])
            await loadUsers()
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not update account status.")
        }
    }

    const columns = [
        {
            key: "user",
            label: "User",
            render: (user) => (
                <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-primary/10 text-primary center font-bold text-body-sm shrink-0">
                        {user.username.charAt(0).toUpperCase()}
                    </span>
                    <div>
                        <p className="font-body-sm text-body-sm font-bold text-on-surface">{user.username}</p>
                        <p className="font-body-sm text-[11px] text-on-surface-variant">{user.email}</p>
                    </div>
                </div>
            ),
        },
        {
            key: "role",
            label: "Role",
            render: (user) => (
                <span className={`px-2.5 py-1 rounded-full font-body-sm text-[11px] font-semibold ${roleTone[user.role] ?? "bg-surface-container-low text-on-surface-variant"}`}>
                    {user.role}
                </span>
            ),
        },
        { key: "status", label: "Status", render: (user) => <StatusBadge status={user.status} dotTone={statusDotTone} /> },
        { key: "profile", label: "Profile", render: (user) => <span className="font-body-sm text-body-sm text-on-surface-variant">{user.startupName ?? user.investorName ?? "—"}</span> },
        { key: "joined", label: "Joined", render: (user) => <span className="font-body-sm text-body-sm text-on-surface-variant">{new Date(user.joined).toLocaleDateString()}</span> },
    ]

    const stats = [
        { icon: MdGroup, label: "Total Users", value: users.length },
        { icon: MdRocketLaunch, label: "Founders", value: users.filter((user) => user.role === "startup").length },
        { icon: MdInsights, label: "Investors", value: users.filter((user) => user.role === "investor").length },
        { icon: MdBlock, label: "Suspended", value: users.filter((user) => user.status === "suspended").length, badge: users.some((user) => user.status === "suspended") ? "Needs Review" : null, badgeTone: "critical" },
    ]

    return (
        <>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="font-headline-lg text-headline-lg text-on-surface">Users</h1>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">View and manage every account on the platform.</p>
                </div>

            </div>

            {error && <p role="alert" className="font-body-sm text-body-sm text-error">{error}</p>}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
            </div>

            <div className="bg-surface border border-outline-variant rounded-xl overflow-hidden">
                <TableToolbar
                    search={search}
                    onSearchChange={handleSearchChange}
                    searchPlaceholder="Search by name or email..."
                    pillOptions={roleFilters}
                    activePill={activeRole}
                    onPillChange={handleRoleChange}
                    statusOptions={statusFilters}
                    status={status}
                    onStatusChange={handleStatusFilterChange}
                />

                {selectedIds.length > 0 && (
                    <BulkActionBar
                        count={selectedIds.length}
                        onClear={() => setSelectedIds([])}
                        actions={[
                            { label: "Suspend selected", icon: MdBlock, onClick: () => handleStatusChange(selectedIds, "suspended") },
                            { label: "Reactivate selected", icon: MdCheckCircleOutline, onClick: () => handleStatusChange(selectedIds, "active") },
                        ]}
                    />
                )}

                <DataTable
                    columns={columns}
                    rows={loading ? [] : visibleUsers}
                    selectedIds={selectedIds}
                    onToggleSelect={handleToggleSelect}
                    onToggleSelectAll={handleToggleSelectAll}
                    emptyLabel={loading ? "Loading users..." : "No users match your search or filters."}
                    renderActions={(user) => (
                        <ActionsMenu
                            actions={[
                                { label: "View Profile", icon: MdVisibility, onClick: () => setSelectedUser(user) },
                                { label: "Make Admin", icon: MdVerifiedUser, tone: "primary", visible: user.role !== "admin", onClick: async () => {
                                    setError("")
                                    try {
                                        await updateUserRoleReq(user.id, "admin")
                                        await loadUsers()
                                    } catch (err) {
                                        setError(err.response?.data?.message ?? "Could not update user role.")
                                    }
                                } },
                                { label: user.status === "suspended" ? "Reactivate User" : "Suspend User", icon: user.status === "suspended" ? MdCheckCircleOutline : MdBlock, visible: user.id !== currentUser?.id && user.role !== "admin", onClick: () => handleStatusChange([user.id], user.status === "suspended" ? "active" : "suspended") },
                            ]}
                        />
                    )}
                />

                <Pagination
                    page={page}
                    pageCount={pageCount}
                    totalCount={filteredUsers.length}
                    pageSize={PAGE_SIZE}
                    onPrev={() => setPage((p) => Math.max(1, p - 1))}
                    onNext={() => setPage((p) => Math.min(pageCount, p + 1))}
                />
            </div>

            {selectedUser && (
                <div className="fixed inset-0 z-50 center bg-black/40 p-4" onClick={() => setSelectedUser(null)}>
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="admin-user-profile-title"
                        className="w-full max-w-lg rounded-2xl bg-surface border border-outline-variant p-6 space-y-4"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex justify-between gap-4">
                            <div>
                                <h2 id="admin-user-profile-title" className="font-headline-md text-body-lg font-bold text-on-surface">{selectedUser.username}</h2>
                                <p className="font-body-sm text-body-sm text-on-surface-variant">{selectedUser.email}</p>
                            </div>
                            <button onClick={() => setSelectedUser(null)} className="text-primary font-body-sm">Close</button>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface">Role: {selectedUser.role}</p>
                        <p className="font-body-sm text-body-sm text-on-surface">Profile: {selectedUser.startupName ?? selectedUser.investorName ?? "Not created"}</p>
                        <p className="font-body-sm text-body-sm text-on-surface">Joined: {new Date(selectedUser.joined).toLocaleDateString()}</p>
                        <StatusBadge status={selectedUser.status} dotTone={statusDotTone} />
                    </section>
                </div>
            )}
        </>
    )
}

export default AdminUsers