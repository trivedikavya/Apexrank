import { useRef } from "react";
import { motion, useInView } from "motion/react";

const AboutSection = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative bg-bg-base pt-32 md:pt-44 pb-10 md:pb-14 px-6 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.45)_0%,_transparent_70%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-zinc-400 text-xs sm:text-sm tracking-widest uppercase mb-8 font-sans font-bold"
        >
          What is ApexRank
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.15] tracking-tight font-display font-medium"
        >
          <span className="text-zinc-400">Chess.com existed for chess.</span>
          <br />
          <span className="text-zinc-400">LeetCode existed for code.</span>
          <br />
          <em className="not-italic text-zinc-900 font-semibold">Nothing existed for AI.</em>
        </motion.h2>
      </div>
    </section>
  );
};

export default AboutSection;
