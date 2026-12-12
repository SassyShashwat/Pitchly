import { useState, useRef, useEffect } from "react"
import { MdImage } from "./SolarIcons.jsx"

const MAX_SIZE = 3 * 1024 * 1024
const ACCEPTED = ["image/png", "image/jpeg", "image/webp"]

const ImagePicker = ({ label, hint, currentUrl, onChange, wide = false }) => {

    const inputRef = useRef(null)
    const previewRef = useRef(null)
    const [preview, setPreview] = useState(null)
    const [error, setError] = useState("")

    useEffect(() => () => {
        if (previewRef.current) URL.revokeObjectURL(previewRef.current)
    }, [])

    const handleSelect = (e) => {
        const selected = e.target.files?.[0]
        e.target.value = ""
        if (!selected) return

        if (!ACCEPTED.includes(selected.type)) {
            setError("Use a PNG, JPG or WEBP image.")
            return
        }

        if (selected.size > MAX_SIZE) {
            setError("Image must be under 3 MB.")
            return
        }

        if (previewRef.current) URL.revokeObjectURL(previewRef.current)
        previewRef.current = URL.createObjectURL(selected)
        setPreview(previewRef.current)
        setError("")
        onChange(selected)
    }

    const shown = preview ?? currentUrl

    return (
        <div className="space-y-2">
            <p className="font-label-caps text-label-caps text-on-surface-variant px-1">{label}</p>

            <div className={`${wide ? "h-32 w-full" : "h-24 w-24"} rounded-xl border border-dashed border-outline-variant bg-surface-container-low overflow-hidden center`}>
                {shown ? (
                    <img src={shown} alt="" className="w-full h-full object-cover" />
                ) : (
                    <MdImage className="text-on-surface-variant" size={28} />
                )}
            </div>

            <input
                ref={inputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={handleSelect}
            />

            <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="font-body-sm text-body-sm text-primary font-semibold"
            >
                {shown ? "Change image" : "Upload image"}
            </button>

            <p className="font-body-sm text-[11px] text-on-surface-variant">{hint}</p>
            {error && <p className="font-body-sm text-[11px] text-error">{error}</p>}
        </div>
    )
}

export default ImagePicker