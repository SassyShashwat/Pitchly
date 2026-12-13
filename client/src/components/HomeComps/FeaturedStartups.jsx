import { Link } from "react-router-dom"
import { MdArrowForward } from "../SolarIcons.jsx";
import featuredBg from "../../assets/hero_bg2.optimized.webp"

export default function FeaturedStartups() {
    return (
        <section className="py-section_gap px-margin_mobile md:px-margin_desktop bg-no-repeat bg-center bg-cover" style={{backgroundImage : `url(${featuredBg})`}}>
            <div className="max-w-max_width mx-auto">
                <div className="flex justify-between items-end mb-10">
                    <div className="space-y-4">
    
                        <h2 className="font-headline-lg text-headline-lg text-on-surface">Trending in the Network</h2>
                    </div>
                    <Link to="/auth/signup" className="flex items-center gap-2 font-body-sm text-body-sm text-primary font-semibold">
                        View All <MdArrowForward size={18} />
                    </Link>
                </div>

                <div className="rounded-2xl bg-surface border border-outline-variant p-8 flex flex-wrap items-center justify-between gap-6">
                    <p className="font-body-md text-body-md text-on-surface-variant">
                        Sign in to explore active startup profiles and save the ones you want to revisit.
                    </p>
                    <Link to="/auth/signin" className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-on-primary font-body-sm text-[13px] font-bold">
                        Sign In <MdArrowForward size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}