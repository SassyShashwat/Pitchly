import { useEffect, useState } from "react"
import PitchDeckHeader from "../components/UserComps/PitchDeck/PitchDeckHeader"
import UploadZone from "../components/UserComps/PitchDeck/UploadZone"
import SlideCarousel from "../components/UserComps/PitchDeck/SlideCarousel"
import { getMyStartupReq, addSlideReq, deleteSlideReq } from "../api/startupApi"
import { MAX_SLIDES, MAX_SLIDE_SIZE } from "../config/pitchDeckConfig"
import toSlides from "../utils/toSlies"

const ACCEPTED = ["image/png", "image/jpeg", "image/webp"]

const PitchDeck = () => {

    const [slides, setSlides] = useState([])
    const [loading, setLoading] = useState(true)
    const [loaded, setLoaded] = useState(false)
    const [uploading, setUploading] = useState(false)
    const [error, setError] = useState("")

    useEffect(() => {
        getMyStartupReq()
            .then(({ startup }) => {
                setSlides(toSlides(startup.slides))
                setLoaded(true)
            })
            .catch((err) => setError(
                err.response?.status === 404
                    ? "Pitch decks are managed from a startup account."
                    : err.response?.data?.message ?? "Could not load your pitch deck."
            ))
            .finally(() => setLoading(false))
    }, [])

    if (loading) {
        return <p className="font-body-sm text-body-sm text-on-surface-variant">Loading your pitch deck...</p>
    }

    if (!loaded) {
        return <p className="font-body-sm text-body-sm text-error">{error}</p>
    }

    const handleFileSelected = async (file) => {
        setError("")

        if (!ACCEPTED.includes(file.type)) {
            setError("Use a PNG, JPG or WEBP image for each slide.")
            return
        }

        if (file.size > MAX_SLIDE_SIZE) {
            setError("Each slide must be under 5 MB.")
            return
        }

        if (slides.length >= MAX_SLIDES) {
            setError(`You can add up to ${MAX_SLIDES} slides.`)
            return
        }

        setUploading(true)

        try {
            const result = await addSlideReq(file)
            setSlides(toSlides(result.slides))
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not upload that slide.")
        } finally {
            setUploading(false)
        }
    }

    const handleRemove = async (slideId) => {
        if (!window.confirm("Remove this slide?")) return

        setError("")

        try {
            const result = await deleteSlideReq(slideId)
            setSlides(toSlides(result.slides))
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not remove that slide.")
        }
    }

    return (
        <>
            <PitchDeckHeader />

            {error && <p className="font-body-sm text-body-sm text-error">{error}</p>}

            {slides.length > 0 && <SlideCarousel slides={slides} onRemove={handleRemove} />}

            {slides.length < MAX_SLIDES ? (
                <div className="space-y-2">
                    <UploadZone onFileSelected={handleFileSelected} uploading={uploading} compact={slides.length > 0} />
                    <p className="font-body-sm text-[11px] text-on-surface-variant">
                        {slides.length} of {MAX_SLIDES} slides added. Slides appear in the order you upload them.
                    </p>
                </div>
            ) : (
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                    You've reached the {MAX_SLIDES}-slide limit. Remove a slide to add another.
                </p>
            )}
        </>
    )
}

export default PitchDeck