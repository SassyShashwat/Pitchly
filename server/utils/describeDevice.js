const browsers = [
    ["Edg/", "Edge"],
    ["OPR/", "Opera"],
    ["Firefox/", "Firefox"],
    ["Chrome/", "Chrome"],
    ["Safari/", "Safari"],
]

const systems = [
    ["Windows", "Windows"],
    ["iPhone", "iOS"],
    ["iPad", "iOS"],
    ["Android", "Android"],
    ["Mac OS X", "macOS"],
    ["Linux", "Linux"],
]

const describeDevice = (userAgent = "") => {
    const browser = browsers.find(([marker]) => userAgent.includes(marker))?.[1]
    const system = systems.find(([marker]) => userAgent.includes(marker))?.[1]

    if (browser && system) return `${browser} on ${system}`
    return browser ?? system ?? "Unknown device"
}

export default describeDevice