import { useRef } from "react";
import { motion, useInView } from "motion/react";

const OPTIONS = [
  { label: "Redux/Context API", highlighted: false },
  { label: "LangChain Memory", highlighted: false },
  { label: "Vector Database", highlighted: false },
  { label: "Stateful WebSockets", highlighted: true },
];

const QuizSection = () => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="quiz"
      className="bg-bg-base pt-6 md:pt-10 pb-20 md:pb-32 px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#ffffff]/40 via-[#f9f9fc]/60 to-[#EDEEF5]/40 border border-black/[0.05] shadow-lg backdrop-blur-sm p-6 md:p-10 flex flex-col justify-between min-h-[580px] md:min-h-[620px]"
        >
          {/* Top Container */}
          <div className="w-full flex flex-col">
            {/* Top bar */}
            <div className="flex items-center justify-between text-zinc-500 text-xs sm:text-sm font-sans font-medium">
              <span>AI Developer Assessment</span>
              <span>Question 3 / 20</span>
            </div>

            {/* Progress bar */}
            <div className="w-full h-1.5 bg-zinc-200/60 rounded-full mt-3 overflow-hidden">
              <div className="h-full bg-brand-green rounded-full" style={{ width: "15%" }} />
            </div>

            {/* Question card */}
            <div className="bg-white/80 border border-black/[0.05] shadow-sm rounded-2xl p-6 md:p-8 max-w-2xl w-full mx-auto mt-8">
              <p className="text-zinc-900 text-base md:text-lg font-display font-semibold">
                Which state-management approach is most efficient for an
                autonomous, multi-agent negotiation system?
              </p>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OPTIONS.map((opt) => (
                  <div
                    key={opt.label}
                    className={
                      opt.highlighted
                        ? "bg-brand-green/20 border-2 border-brand-green text-zinc-900 rounded-xl px-5 py-3 text-sm cursor-pointer font-bold shadow-sm flex items-center transition-all duration-200"
                        : "bg-white/40 hover:bg-white/95 border border-black/[0.04] text-zinc-600 hover:text-zinc-900 rounded-xl px-5 py-3 text-sm cursor-pointer transition-all duration-200 flex items-center"
                    }
                  >
                    {opt.label}
                  </div>
                ))}
              </div>
              <p className="text-zinc-400 text-xs font-sans mt-5">Time remaining: 47s</p>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="w-full mt-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="bg-white/80 border border-black/[0.05] shadow-sm rounded-2xl p-6 md:p-8 max-w-md w-full">
                <p className="text-zinc-400 text-xs tracking-widest uppercase mb-2 font-sans font-bold">
                  Developer Assessment
                </p>
                <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed font-sans font-medium">
                  20 scenario-based challenges testing React, Node.js, and LLM integrations. Get your rank instantly.
                </p>
              </div>
              <motion.a
  href="https://apex-rank.web.app/"
  target="_blank"
  rel="noopener noreferrer"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="bg-[#1a1a1a] hover:bg-black text-white rounded-full px-8 py-3.5 text-sm font-sans font-semibold self-start md:self-auto shadow-md transition-all duration-200 inline-block text-center cursor-pointer"
>
  Start the Challenge
</motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default QuizSection;
