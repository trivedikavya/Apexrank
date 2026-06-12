import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Trophy } from "lucide-react";

const ROWS = [
  { rank: "#1", name: "Arjun S.", score: "2847", tier: "Gold", you: false },
  { rank: "#2", name: "Priya A.", score: "2791", tier: "Gold", you: false },
  { rank: "#3", name: "You", score: "2654", tier: "Silver", you: true },
  { rank: "#4", name: "Rahul K.", score: "2601", tier: "Silver", you: false },
  { rank: "#5", name: "Dev M.", score: "2540", tier: "Silver", you: false },
];

const HowItWorksSection = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="how-it-works"
      className="bg-bg-base py-28 md:py-40 px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#1a1a1a] tracking-tight mb-16 md:mb-24 font-display font-semibold"
        >
          Compete{" "}
          <span className="text-zinc-300 font-sans italic font-normal">
            ×
          </span>{" "}
          Rank
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left: mock leaderboard */}
          <motion.div
            id="leaderboard"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-3xl overflow-hidden bg-white/70 border border-black/[0.05] shadow-sm backdrop-blur-sm flex flex-col justify-start scroll-mt-24 pb-6 w-full"
          >
            <p className="flex items-center gap-2 text-zinc-500 text-xs font-sans font-bold uppercase tracking-widest px-6 pt-6 pb-4">
              <Trophy size={14} className="text-[#FFD700] fill-[#FFD700]" />
              Live Leaderboard — IIM-A Beta
            </p>
            <div className="flex-grow flex flex-col">
              {ROWS.map((row) => (
                <div
                  key={row.rank}
                  className={`flex items-center justify-between px-6 py-4 border-b border-black/[0.04] transition-colors duration-200 ${
                    row.you ? "bg-brand-green/25" : ""
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-zinc-400 text-sm font-sans font-medium w-6">{row.rank}</span>
                    <span className="text-zinc-800 text-sm font-sans font-semibold">
                      {row.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[#1a1a1a] text-sm font-sans font-bold">
                      {row.score}
                    </span>
                    <span className="bg-white/80 border border-black/[0.06] rounded-full px-2.5 py-0.5 text-xs font-sans font-medium text-zinc-500 shadow-sm">
                      {row.tier}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: two text blocks */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-10"
          >
            <div>
              <p className="text-zinc-400 text-xs font-sans font-bold tracking-widest uppercase mb-3">
                Challenge Loop
              </p>
              <p className="text-zinc-600 text-sm sm:text-base leading-relaxed font-sans font-medium">
                Answer 20 adaptive questions. Your difficulty adjusts in
                real-time based on your streak. Every answer moves your rank —
                up or down.
              </p>
            </div>

            <div className="w-full h-px bg-black/[0.06]" />

            <div>
              <p className="text-zinc-400 text-xs font-sans font-bold tracking-widest uppercase mb-3">
                Rank &amp; Identity
              </p>
              <p className="text-zinc-600 text-sm sm:text-base leading-relaxed font-sans font-medium">
                Your Apex Rank score is your AI proficiency signal. Shareable,
                verifiable, competitive. The score that says what your resume
                can&rsquo;t.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
