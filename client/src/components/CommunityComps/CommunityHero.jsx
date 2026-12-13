import { motion } from "motion/react";
import communityHeroBg from "../../assets/communityHeroBg.optimized.webp"
const CommunityHero = () => {
  return (
    <section className="h-screen center px-margin_mobile md:px-margin_desktop bg-cover bg-no-repeat bg-bottom" style={{backgroundImage : `url(${communityHeroBg})`}}>
      <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6 mb-16">

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-headline-lg text-headline-lg md:text-display md:leading-tight text-on-surface"
        >
          A network built for people who build companies.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-body-lg text-body-lg text-on-surface-variant max-w-xl"
        >
          Pitchly helps ambitious founders and investors discover relevant startups,
          build their network, and start meaningful conversations.
        </motion.p>
      </div>

      
    </section>
  );
}

export default CommunityHero