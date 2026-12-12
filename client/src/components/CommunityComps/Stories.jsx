import { motion } from "motion/react";
import { MdCalendarMonth, MdManageSearch, MdMessage } from "../SolarIcons.jsx";

const waysToConnect = [
    {
        icon: MdManageSearch,
        title: "Discover startups",
        description: "Explore company profiles and find startups by industry and stage.",
    },
    {
        icon: MdMessage,
        title: "Build your network",
        description: "Connect with founders and investors, then continue the conversation with messaging.",
    },
    {
        icon: MdCalendarMonth,
        title: "Meet and collaborate",
        description: "Schedule meetings to take promising conversations further.",
    },
];

const Stories = () => {
    return (
        <section className="py-section_gap px-margin_mobile md:px-margin_desktop">
            <div className="max-w-max_width mx-auto">
                <div className="mb-12 space-y-2">
                    <h2 className="font-headline-lg text-headline-lg text-on-surface">
                        Make your next connection count.
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                        Pitchly brings startup discovery, networking, and meetings together.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {waysToConnect.map((item, i) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="bg-surface border border-outline-variant rounded-xl p-6 flex flex-col gap-4"
                        >
                            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary center">
                                <item.icon size={20} />
                            </div>
                            <div className="space-y-2">
                                <h3 className="font-headline-md text-body-lg font-bold text-on-surface">{item.title}</h3>
                                <p className="font-body-sm text-body-sm text-on-surface-variant">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Stories
