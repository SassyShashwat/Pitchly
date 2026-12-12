import { motion } from "motion/react";

const CommunityCalendar = () => {
  return (
    <section className="py-section_gap px-margin_mobile md:px-margin_desktop">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mt-2">
            Upcoming Community Gatherings
          </h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="rounded-xl border border-outline-variant bg-surface p-6 text-center font-body-md text-body-md text-on-surface-variant"
        >
          No upcoming events are scheduled right now. Check back for future community gatherings.
        </motion.p>
      </div>
    </section>
  );
}

export default CommunityCalendar