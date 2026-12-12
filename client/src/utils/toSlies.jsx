import assetUrl from "./assetUrl"

const toSlides = (slides) => (slides ?? []).map((slide) => ({
    id: slide._id,
    image: assetUrl(slide.image),
}))

export default toSlides