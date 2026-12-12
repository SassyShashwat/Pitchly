import { useEffect, useState } from "react"
import { motion } from "motion/react";
import { getPublicStatusReq } from "../../api/statsApi"

export default function Stats() {
    const [stats, setStats] = useState(null)
    const [error, setError] = useState("")

    useEffect(() => {
        getPublicStatusReq()
            .then((data) => setStats([
                { value: data.activeStartups, label: "Active Startups" },
                { value: data.verifiedInvestors, label: "Verified Investors" },
                { value: data.industries, label: "Industries Represented" },
            ]))
            .catch((err) => setError(err.response?.data?.message ?? "Could not load platform statistics."))
    }, [])

    return (
        <section className="py-section_gap px-margin_mobile md:px-margin_desktop bg-surface-container-lowest">
            <div className="max-w-max_width mx-auto">
                {error && <p role="alert" className="mb-6 font-body-sm text-body-sm text-error">{error}</p>}
                <div className="grid grid-cols-1 justify-around md:flex gap-12 text-center md:text-left">
                    {(stats ?? [
                        { value: "—", label: "Active Startups" },
                        { value: "—", label: "Verified Investors" },
                        { value: "—", label: "Industries Represented" },
                    ]).map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="space-y-2 border-l-4 border-primary pl-10"
                        >
                            <h3 className="font-numeric-data text-[56px] leading-none text-primary">{stat.value}</h3>
                            <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}