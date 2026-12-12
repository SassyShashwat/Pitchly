import FeaturedStartupCard from "./FeaturedStartupCard"
import PromoCard from "./PromoCard"
import StartupCard from "./StartupCard"
import EmptyState from "./EmptyState"

const DiscoverGrid = ({ startups, promo, onViewProfile, onApplyPromo, onBookmark, onResetFilters }) => {

    if (startups.length === 0) {
        return (
            <div className="columns-1 sm:columns-2 xl:columns-3 gap-6">
                <EmptyState onReset={onResetFilters} />
            </div>
        )
    }

    const promoInsertIndex = Math.min(3, startups.length)

    const renderCard = (startup) => (
        startup.featured
            ? <FeaturedStartupCard key={startup.id} startup={startup} onViewProfile={onViewProfile} />
            : <StartupCard key={startup.id} startup={startup} onBookmark={onBookmark} onViewProfile={onViewProfile} />
    )

    return (
        <div className="columns-1 sm:columns-2 xl:columns-3 gap-6">
            {startups.slice(0, promoInsertIndex).map(renderCard)}

            {promo && <PromoCard promo={promo} onApply={onApplyPromo} />}

            {startups.slice(promoInsertIndex).map(renderCard)}
        </div>
    )
}

export default DiscoverGrid