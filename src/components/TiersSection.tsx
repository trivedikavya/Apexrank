import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const TIERS = [
  { name: "Grandmaster", color: "#E63946", pct: "0.1%", shimmer: true },
  { name: "Master", color: "#F59E0B", pct: "1%", shimmer: false },
  { name: "Diamond", color: "#818CF8", pct: "5%", shimmer: false },
  { name: "Platinum", color: "#4ADE80", pct: "10%", shimmer: false },
  { name: "Gold", color: "#FFD700", pct: "20%", shimmer: false },
  { name: "Silver", color: "#C0C0C0", pct: "30%", shimmer: false },
  { name: "Bronze", color: "#CD7F32", pct: "33.9%", shimmer: false },
];

const DOMAINS = [
  { label: "Prompt Eng", score: 87, color: "#E63946" },
  { label: "Output Eval", score: 74, color: "#4361EE" },
  { label: "Agent Design", score: 62, color: "#4ADE80" },
  { label: "Workflow", score: 91, color: "#F59E0B" },
  { label: "Creativity", score: 68, color: "#818CF8" },
];

const SkillRing = ({
  label,
  score,
  color,
}: {
  label: string;
  score: number;
  color: string;
}) => {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center gap-2">
      <svg width="68" height="68" viewBox="0 0 68 68">
        <circle
          cx="34"
          cy="34"
          r={r}
          fill="none"
          stroke="rgba(0,0,0,0.06)"
          strokeWidth="5"
        />
        <circle
          cx="34"
          cy="34"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={`${(score / 100) * c} ${c}`}
          transform="rotate(-90 34 34)"
        />
        <text
          x="34"
          y="39"
          textAnchor="middle"
          fill="#1a1a1a"
          fontSize="14"
          fontWeight="700"
          fontFamily="'Inter', sans-serif"
        >
          {score}
        </text>
      </svg>
      <span className="text-zinc-500 text-[10px] md:text-xs whitespace-nowrap font-sans font-medium">
        {label} · {score}
      </span>
    </div>
  );
};

const TiersSection = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="community"
      className="relative bg-bg-base py-28 md:py-40 px-6 overflow-hidden scroll-mt-12"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.45)_0%,_transparent_60%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-end justify-between mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl text-[#1a1a1a] tracking-tight font-display font-semibold">
            Your rank tier
          </h2>
          <span className="hidden md:block text-zinc-400 font-sans text-sm font-bold uppercase tracking-wider">
            ELO System
          </span>
        </motion.div>

        {/* Two-card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Card 1 — Tier System */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white/70 border border-black/[0.05] shadow-sm backdrop-blur-sm rounded-3xl overflow-hidden group flex flex-col justify-between"
          >
            {/* Top: tier ladder */}
            <div className="aspect-video bg-gradient-to-br from-[#ffffff]/40 via-[#f9f9fc]/60 to-[#EDEEF5]/40 border-b border-black/[0.04] p-5 md:p-6 flex flex-col justify-center gap-1.5">
              {TIERS.map((tier, i) => (
                <div
                  key={tier.name}
                  className="relative flex items-center justify-between rounded-md px-3 py-1 overflow-hidden"
                  style={{
                    background: `${tier.color}18`,
                    borderLeft: `3px solid ${tier.color}`,
                    width: `${100 - i * 7}%`,
                  }}
                >
                  {tier.shimmer && (
                    <div className="absolute inset-0 shimmer pointer-events-none" />
                  )}
                  <span className="text-zinc-800 text-[10px] md:text-xs font-semibold font-sans">
                    {tier.name}
                  </span>
                  <span className="text-zinc-500 text-[10px] md:text-xs font-medium font-sans">
                    {tier.pct}
                  </span>
                </div>
              ))}
            </div>

            {/* Body */}
            <div className="p-6 md:p-8">
              <div className="flex items-start justify-between mb-4">
                <span className="text-zinc-400 text-xs font-sans font-bold tracking-widest uppercase">
                  Tier System
                </span>
                <span className="bg-white/80 border border-black/[0.05] rounded-full p-2 text-zinc-700 group-hover:text-zinc-950 group-hover:bg-white transition-all shadow-sm">
                  <ArrowUpRight size={16} />
                </span>
              </div>
              <h3 className="text-zinc-900 text-xl md:text-2xl mb-3 tracking-tight font-display font-semibold">
                Bronze → Grandmaster
              </h3>
              <p className="text-zinc-500 text-sm font-sans font-medium leading-relaxed">
                Seven tiers. ELO calculated after every duel. Top 0.1% reach
                Grandmaster. Your rank is public, permanent, and earned — not
                bought.
              </p>
            </div>
          </motion.div>

          {/* Card 2 — Skill Domains */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white/70 border border-black/[0.05] shadow-sm backdrop-blur-sm rounded-3xl overflow-hidden group flex flex-col justify-between"
          >
            {/* Top: skill rings */}
            <div className="aspect-video bg-gradient-to-br from-[#ffffff]/40 via-[#f9f9fc]/60 to-[#EDEEF5]/40 border-b border-black/[0.04] p-5 md:p-6 flex items-center justify-center">
              <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5">
                {DOMAINS.map((d) => (
                  <SkillRing key={d.label} {...d} />
                ))}
              </div>
            </div>

            {/* Body */}
            <div className="p-6 md:p-8">
              <div className="flex items-start justify-between mb-4">
                <span className="text-zinc-400 text-xs font-sans font-bold tracking-widest uppercase">
                  Skill Domains
                </span>
                <span className="bg-white/80 border border-black/[0.05] rounded-full p-2 text-zinc-700 group-hover:text-zinc-950 group-hover:bg-white transition-all shadow-sm">
                  <ArrowUpRight size={16} />
                </span>
              </div>
              <h3 className="text-zinc-900 text-xl md:text-2xl mb-3 tracking-tight font-display font-semibold">
                Five ways to prove it
              </h3>
              <p className="text-zinc-500 text-sm font-sans font-medium leading-relaxed">
                Prompt Engineering. Output Evaluation. Agent Design. Workflow
                Mastery. AI Creativity. Your skill breakdown is more honest
                than any certificate.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TiersSection;
