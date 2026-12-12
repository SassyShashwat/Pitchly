const units = [
    ["year", 31536000],
    ["month", 2592000],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
]



const formatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" })

const timeAgo = (date) => {
    const seconds = Math.round((new Date(date).getTime() - Date.now()) / 1000)

    const [unit, size] = units.find(([, unitSize]) => Math.abs(seconds) >= unitSize) ?? ["second", 1]

    return formatter.format(Math.round(seconds / size), unit)

    
}

export default timeAgo