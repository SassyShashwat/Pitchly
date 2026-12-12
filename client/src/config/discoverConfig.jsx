import { industryOptions, stageOptions as signupStageOptions } from "./startupOptions"

export const MAX_FUNDING = 50

export const categoryPills = ["All", ...industryOptions]

export const industryFilters = industryOptions

export const stageOptions = ["Any Stage", ...signupStageOptions]

export const sortOptions = ["Newest", "Most Funded", "Alphabetical"]

export const sortParams = {
    Newest: "newest",
    "Most Funded": "funded",
    Alphabetical: "alphabetical",
}

export const defaultFilters = {
    industries: [],
    stage: "Any Stage",
    fundingGoal: MAX_FUNDING,
    location: "",
}

export const promoCard = {
    id: "ai-visionary-program",
    title: "AI Visionary Program",
    description: "Join the exclusive incubator for generative AI startups. Apply by Nov 15th.",
    ctaLabel: "Apply Now",
}