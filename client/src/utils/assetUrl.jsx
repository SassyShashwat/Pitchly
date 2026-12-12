const apiOrigin = new URL(import.meta.env.VITE_API_URL ?? "http://localhost:3000/api").origin

const assetUrl = (storedPath) => {
    if (!storedPath) return null
    if (/^https?:\/\//i.test(storedPath)) return storedPath
    return `${apiOrigin}${storedPath}`
}

export default assetUrl