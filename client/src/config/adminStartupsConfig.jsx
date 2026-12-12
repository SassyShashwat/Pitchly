import { industryOptions } from "./startupOptions"

export const industryFilters = ["All", ...industryOptions]

export const statusFilters = ["All Statuses", "Active", "Pending Review", "Suspended", "Rejected"]

export const statusDotTone = {
    Active: "bg-emerald-500",
    "Pending Review": "bg-tertiary",
    Suspended: "bg-error",
    Rejected: "bg-outline-variant",
}
