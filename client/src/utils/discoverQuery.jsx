import assetUrl from "./assetUrl"
import { MAX_FUNDING, sortParams } from "../config/discoverConfig"

const SNIPPET_LENGTH = 160

const snippet = (text) => {
    if (!text) return ""
    return text.length > SNIPPET_LENGTH ? `${text.slice(0, SNIPPET_LENGTH).trimEnd()}...` : text
}

export const buildDiscoverParams = ({ filters, sort, page, limit }) => {
    const params = { sort: sortParams[sort] ?? "newest", page, limit }

    if (filters.industries.length > 0) params.industry = filters.industries.join(",")
    if (filters.stage !== "Any Stage") params.stage = filters.stage
    if (filters.location.trim()) params.location = filters.location.trim()
    if (filters.fundingGoal < MAX_FUNDING) params.maxFunding = filters.fundingGoal

    return params
}

export const toDiscoverCard = (startup) => ({
    id: startup._id,
    name: startup.startupName,
    
    category: startup.industry,

    stage: startup.stage,
    description: snippet(startup.overview),
    image: assetUrl(startup.banner),

    location: startup.location,
    fundingGoalLabel: startup.fundingGoal > 0 ? `$${startup.fundingGoal}M` : null,
    founder: startup.owner?.username ? { name: startup.owner.username } : null,

     bookmarked: Boolean(startup.bookmarked),
})