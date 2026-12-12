import { useState, useEffect, useRef } from "react"


import DiscoverHeader from "../components/UserComps/Discover/DiscoverHeader"
import CategoryPills from "../components/UserComps/Discover/CategoryPills"
import FilterSidebar from "../components/UserComps/Discover/FilterSidebar"
import DiscoverGrid from "../components/UserComps/Discover/DiscoverGrid"
import LoadMoreButton from "../components/UserComps/Discover/LoadMoreButton"

import { addBookmarkReq, removeBookmarkReq } from "../api/bookmarkApi"

import { getDiscoverStartupsReq } from "../api/startupApi"
import { buildDiscoverParams, toDiscoverCard } from "../utils/discoverQuery"
import { categoryPills, defaultFilters, sortOptions } from "../config/discoverConfig"

import { useNavigate } from "react-router"

const PAGE_SIZE = 8

const Discover = () => {

    const [sortValue, setSortValue] = useState(sortOptions[0])

    const [filters, setFilters] = useState(defaultFilters)
    const [appliedFilters, setAppliedFilters] = useState(defaultFilters)

    const [startups, setStartups] = useState([])
    const [total, setTotal] = useState(0)
    const [page, setPage] = useState(1)

    const [loading, setLoading] = useState(true)
    const [loadingMore, setLoadingMore] = useState(false)
    const [error, setError] = useState("")

    const versionRef = useRef(0)
    const pendingBookmarks = useRef(new Set())

    const navigate = useNavigate()

    useEffect(() => {
        const timer = setTimeout(() => setAppliedFilters(filters), 350)
        return () => clearTimeout(timer)
    }, [filters])

    useEffect(() => {
        const version = ++versionRef.current

        getDiscoverStartupsReq(buildDiscoverParams({ filters: appliedFilters, sort: sortValue, page: 1, limit: PAGE_SIZE }))
            .then(({ startups, total }) => {
                if (version !== versionRef.current) return
                setError("")
                setStartups(startups.map(toDiscoverCard))
                setTotal(total)
                setPage(1)
            })
            .catch((err) => {
                if (version !== versionRef.current) return
                setError(err.response?.data?.message ?? "Could not load startups.")
            })
            .finally(() => {
                if (version === versionRef.current) setLoading(false)
            })
    }, [appliedFilters, sortValue])

    const activePill = filters.industries.length === 0
        ? "All"
        : filters.industries.length === 1 ? filters.industries[0] : null

    const handlePillChange = (category) => {
        setFilters((prev) => ({ ...prev, industries: category === "All" ? [] : [category] }))
    }

    const handleReset = () => setFilters(defaultFilters)

    const handleLoadMore = async () => {
        const version = versionRef.current
        const nextPage = page + 1
        setLoadingMore(true)

        try {
            const { startups: more } = await getDiscoverStartupsReq(
                buildDiscoverParams({ filters: appliedFilters, sort: sortValue, page: nextPage, limit: PAGE_SIZE })
            )
            if (version !== versionRef.current) return

            setStartups((prev) => {
                const seen = new Set(prev.map((startup) => startup.id))
                return [...prev, ...more.map(toDiscoverCard).filter((startup) => !seen.has(startup.id))]
            })
            setPage(nextPage)
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not load more startups.")
        } finally {
            setLoadingMore(false)
        }
    }

    const handleViewProfile = (id) => {
        navigate(`/dashboard/discover/${id}`)
    }

    const handleBookmark = async (id) => {
        const target = startups.find((startup) => startup.id === id)
        if (!target || pendingBookmarks.current.has(id)) return

        const next = !target.bookmarked
        pendingBookmarks.current.add(id)
        setStartups((prev) => prev.map((startup) => (startup.id === id ? { ...startup, bookmarked: next } : startup)))

        try {
            await (next ? addBookmarkReq(id) : removeBookmarkReq(id))
        } catch {
            setStartups((prev) => prev.map((startup) => (startup.id === id ? { ...startup, bookmarked: !next } : startup)))
            setError("Could not update your bookmark.")
        } finally {
            pendingBookmarks.current.delete(id)
        }
    }

    const hasMore = startups.length < total

    return (
        <>
            <DiscoverHeader sortValue={sortValue} onSortChange={setSortValue} />

            <CategoryPills categories={categoryPills} active={activePill} onChange={handlePillChange} />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
                <div className="lg:col-span-1">
                    <FilterSidebar filters={filters} onChange={setFilters} onReset={handleReset} />
                </div>

                <div className="lg:col-span-3 space-y-6">
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {loading ? "Searching..." : `${total} ${total === 1 ? "startup" : "startups"} found`}
                    </p>

                    {error && <p className="font-body-sm text-body-sm text-error">{error}</p>}

                    {!(loading && startups.length === 0) && (
                        <div className={loading ? "opacity-60" : ""}>
                            <DiscoverGrid
                                startups={startups}
                                onViewProfile={handleViewProfile}
                                promo={null}
                                onBookmark={handleBookmark}
                                onResetFilters={handleReset}
                            />
                        </div>
                    )}

                    {hasMore && <LoadMoreButton onClick={handleLoadMore} loading={loadingMore} />}
                </div>
            </div>
        </>
    )
}

export default Discover