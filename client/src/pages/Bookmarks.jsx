import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router"
import DiscoverGrid from "../components/UserComps/Discover/DiscoverGrid"
import { getBookmarksReq, removeBookmarkReq } from "../api/bookmarkApi"
import { toDiscoverCard } from "../utils/discoverQuery"

const Bookmarks = () => {

    const navigate = useNavigate()
    const [startups, setStartups] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        getBookmarksReq()
            .then(({ startups }) => setStartups(startups.map(toDiscoverCard)))
            .catch((err) => setError(err.response?.data?.message ?? "Could not load your bookmarks."))
            .finally(() => setLoading(false))
    }, [])

    const handleRemove = async (id) => {
        setError("")

        try {
            await removeBookmarkReq(id)
            setStartups((prev) => prev.filter((startup) => startup.id !== id))
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not remove that bookmark.")
        }
    }

    return (
        <>
            <div>
                <h1 className="font-headline-lg text-headline-lg text-on-surface">Bookmarks</h1>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Startups you've saved to revisit.</p>
            </div>

            {error && <p className="font-body-sm text-body-sm text-error">{error}</p>}

            {loading ? (
                <p className="font-body-sm text-body-sm text-on-surface-variant">Loading your bookmarks...</p>
            ) : startups.length === 0 ? (
                <div className="bg-surface border border-dashed border-outline-variant rounded-2xl p-8 text-center space-y-2">
                    <p className="font-body-md text-body-md font-bold text-on-surface">No bookmarks yet</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Tap the bookmark icon on any startup in <Link to="/dashboard/discover" className="text-primary font-semibold">Discover</Link> to save it here.
                    </p>
                </div>
            ) : (
                <DiscoverGrid
                    startups={startups}
                    promo={null}
                    onViewProfile={(id) => navigate(`/dashboard/discover/${id}`)}
                    onBookmark={handleRemove}
                />
            )}
        </>
    )
}

export default Bookmarks