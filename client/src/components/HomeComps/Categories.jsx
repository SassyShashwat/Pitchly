import { motion } from "motion/react";
import { MdEco as GreenTechIcon } from "../SolarIcons.jsx"
import { FaMicroscope as BioTechIcon } from "../SolarIcons.jsx";
import { FaPeopleGroup as SocialIcon} from "../SolarIcons.jsx";
import { TbHealthRecognition as HealthTechIcon } from "../SolarIcons.jsx";
import { HiOutlineCpuChip as TechnologyIcon } from "../SolarIcons.jsx";
import { GiReceiveMoney as FinTechIcon } from "../SolarIcons.jsx";


import {MdGroups, MdShoppingCart, MdPayments, MdMonitorHeart, MdCloud, MdBiotech, MdSchool } from "../SolarIcons.jsx"
const plainTone = {
    card: "bg-surface border-outline-variant",
    icon: "bg-primary/10 text-primary",
    title: "text-on-surface",
    desc: "text-on-surface-variant",
    tag: "bg-surface-container-low text-on-surface-variant",
}

const primaryTone = {
    card: "bg-[url(./assets/techBg.jpg)] bg-center bg-cover bg-norepeat bg-black/50 bg-blend-overlay",
    icon: "bg-white/15 text-on-primary",
    title: "text-on-primary",
    desc: "text-on-primary/70",
    tag: "bg-white/15 text-on-primary",
}
const secondaryTone = {
    card: "bg-[url(./assets/HealthBg.png)] bg-center bg-cover bg-norepeat bg-black/50 bg-blend-overlay",
    icon: "bg-white/15 text-on-primary",
    title: "text-on-primary",
    desc: "text-on-primary/70",
    tag: "bg-white/15 text-on-primary",
}
const tertiaryTone = {
    card: "bg-[url(./assets/EduBg.png)] bg-center bg-cover bg-norepeat bg-black/50 bg-blend-overlay",
    icon: "bg-white/15 text-on-primary",
    title: "text-on-primary",
    desc: "text-on-primary/70",
    tag: "bg-white/15 text-on-primary",
}


const industries = [
    {
        icon: TechnologyIcon,
        title: "Technology",
        description: "Platforms, hardware and infrastructure powering the next wave of innovation.",
        tags: ["AI & ML", "Cloud", "Hardware"],
        size: "md:col-span-2 lg:row-span-2",
        featured: true,
        tone: primaryTone,
    },
    {
        icon: SocialIcon,
        title: "social",
        description: "Communities and networks that connect people at scale.",
        tone: plainTone,
    },
    {
        icon: MdShoppingCart,
        title: "ecommerce",
        description: "Reinventing how the world buys, sells and ships.",
        tone: plainTone,
    },
    {
        icon: FinTechIcon,
        title: "FinTech",
        description: "Modernizing the movement of global capital.",
        tags: ["Payments", "Lending", "InsurTech"],
        size: "md:col-span-2",
        tone: plainTone,
    },
    {
        icon: HealthTechIcon,
        title: "HealthTech",
        description: "Revolutionizing patient outcomes through data.",
        tone: secondaryTone,
    },
    {
        icon: MdCloud,
        title: "SaaS",
        description: "Software platforms scaling modern business.",
        tone: plainTone,
    },
    {
        icon: BioTechIcon,
        title: "BioTech",
        description: "Science-driven breakthroughs in medicine and life sciences.",
        tone: plainTone,
    },
    {
        icon: MdSchool,
        title: "Education",
        description: "Learning tools built for how people grow.",
        tone: tertiaryTone,
    },
]

const Categories = () => {
    return (
        <section className="py-section_gap px-margin_mobile md:px-margin_desktop">
            <div className="max-w-max_width mx-auto">
                <div className="text-center mb-16">
                    <h2 className="font-headline-lg text-headline-lg mb-4">Focused on High-Impact Industries</h2>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                        An ecosystem tailored for the most demanding tech verticals.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(11rem,auto)] gap-4">
                    {industries.map((industry) => (
                        <div
                            key={industry.title}
                            className={`relative overflow-hidden rounded-2xl border p-6 flex flex-col justify-between gap-8 ${industry.size ?? ""} ${industry.tone.card}`}
                        >
                            {industry.featured && (
                                <industry.icon
                                    className="absolute -bottom-6 -right-6 text-white/10 pointer-events-none"
                                    size={180}
                                />
                            )}

                            <span className={`relative w-11 h-11 rounded-xl center ${industry.tone.icon}`}>
                                <industry.icon size={26} />
                            </span>

                            <div className="relative space-y-2">
                                <h4 className={`font-headline-md font-bold ${industry.featured ? "text-headline-md" : "text-body-lg"} ${industry.tone.title}`}>
                                    {industry.title}
                                </h4>
                                <p className={`font-body-sm text-body-sm ${industry.featured ? "max-w-xs" : ""} ${industry.tone.desc}`}>
                                    {industry.description}
                                </p>

                                {industry.tags && (
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {industry.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className={`px-2.5 py-1 rounded-full font-label-caps text-[10px] font-bold uppercase tracking-wide ${industry.tone.tag}`}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Categories