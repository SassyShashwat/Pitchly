import { useRef, useState } from "react"
import { MdCloudUpload } from "../../SolarIcons.jsx"
import { acceptedFileTypes } from "../../../config/pitchDeckConfig"

const UploadZone = ({ onFileSelected, uploading, compact = false }) => {

    const inputRef = useRef(null)
    const [dragActive, setDragActive] = useState(false)

    const handleFiles = (files) => {
        if (files && files[0]) onFileSelected(files[0])
    }

    const handleDrop = (e) => {
        e.preventDefault()
        setDragActive(false)
        if (!uploading) handleFiles(e.dataTransfer.files)
    }

    return (
        <div
            onDragOver={(e) => { e.preventDefault(); setDragActive(true) }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            onClick={() => !uploading && inputRef.current?.click()}
            className={`flex flex-col items-center justify-center text-center gap-3 border-2 border-dashed rounded-2xl px-6 cursor-pointer transition-colors duration-150 ${compact ? "py-8" : "py-16"} ${dragActive ? "border-primary bg-primary/5" : "border-outline-variant hover:border-primary"
                }`}
        >
            <input
                ref={inputRef}
                type="file"
                accept={acceptedFileTypes}
                className="hidden"
                onChange={(e) => {
                    handleFiles(e.target.files)
                    e.target.value = ""
                }}
            />

            <span className="w-14 h-14 rounded-full bg-primary/10 text-primary center">
                <MdCloudUpload size={26} />
            </span>

            {uploading ? (
                <p className="font-body-md text-body-md font-bold text-on-surface">Uploading your slide...</p>
            ) : (
                <>
                    <p className="font-body-md text-body-md font-bold text-on-surface">
                        {compact ? "Add another slide" : "Drag & drop your first slide here"}
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">or click to browse • PNG, JPG or WEBP, up to 5 MB</p>
                    {!compact && (
                        <p className="font-body-sm text-[11px] text-on-surface-variant">
                            Using PowerPoint or Google Slides? Export your slides as images, then add them here in order.
                        </p>
                    )}
                </>
            )}
        </div>
    )
}

export default UploadZone