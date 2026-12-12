import { useEffect, useState } from "react"
import { motion } from "motion/react";
import { getPublicStatusReq } from "../../api/statsApi"

const CommunityStats = () => {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState("")

  useEffect(() => {
    getPublicStatusReq()
      .then((data) => setStats([
        { value: data.activeStartups, label: "Active Startups" },
        { value: data.verifiedInvestors, label: "Verified Investors" },
        { value: data.industries, label: "Industries Represented" },
      ]))
      .catch((err) => setError(err.response?.data?.message ?? "Could not load community statistics."))
  }, [])

  return (
    <section className="py-16 px-margin_mobile md:px-margin_desktop bg-surface-container-low">
      <div className="max-w-max_width mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">
        {error && <p role="alert" className="col-span-full text-center font-body-sm text-body-sm text-error">{error}</p>}
        {(stats ?? [
          { value: "—", label: "Active Startups" },
          { value: "—", label: "Verified Investors" },
          { value: "—", label: "Industries Represented" },
        ]).map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="text-center"
          >
            <p className="font-numeric-data text-headline-md text-primary">{stat.value}</p>
            <p className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wide">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default CommunityStats