const dashboardPathForUser = (user) => {
    if (user?.role === "admin") return "/admin"
    if (user?.role === "startup" || user?.role === "investor") return "/dashboard"
    return null
}

export default dashboardPathForUser
