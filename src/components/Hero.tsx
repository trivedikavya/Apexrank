import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] sm:min-h-[110vh] w-full flex flex-col items-center justify-start overflow-hidden bg-bg-base">
      {/* Background Video Container */}
      <div className="absolute top-[15vh] sm:top-[20vh] left-0 w-full h-[75vh] sm:h-[90vh] z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-100"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260603_132049_036591b8-6e92-4760-b94c-a7ea6eef315c.mp4"
        />
        {/* Gradient Mask to blend video top with #EDEEF5 background */}
        <div className="absolute top-0 left-0 w-full h-24 sm:h-32 bg-gradient-to-b from-bg-base to-transparent"></div>
      </div>

      {/* Hero Content Alignment: 12-column grid */}
      <div className="max-w-7xl w-full mx-auto px-8 md:px-16 lg:px-20 relative z-10 grid grid-cols-12 gap-x-4 md:gap-x-8 pt-[28vh] sm:pt-[34vh] pb-16">
        <div className="col-span-12 md:col-span-10 md:col-start-2 flex flex-col items-start">
          {/* Main Title: Slide-up Fade Animation */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[34px] sm:text-[52px] md:text-[68px] lg:text-[84px] leading-[1.2] sm:leading-[1.12] md:leading-[1.08] lg:leading-[1.04] tracking-tight font-semibold text-left max-w-5xl"
          >
            <span className="text-[#1a1a1a] block sm:inline">
              ApexRank: Prove your{" "}
            </span>
            <span className="text-[#8e8e8e] block sm:inline">practical AI skills</span>
            <br className="hidden md:block" />
            <span className="text-[#8e8e8e]">
              through live competition and
            </span>
            <br className="hidden md:block" />
            <span className="text-[#8e8e8e] inline-flex items-center flex-wrap">
              your{" "}
              {/* Rank Icon UI Element (Pill with upward trending arrow) */}
              <span
                className="w-[18px] h-[11px] sm:w-[28px] sm:h-[16px] md:w-[44px] md:h-[26px] lg:w-[62px] lg:h-[34px] border-[1.5px] md:border-[2.5px] border-[#1a1a1a] rounded-full inline-flex items-center justify-center mx-1.5 md:mx-2.5 lg:mx-3.5 align-middle bg-transparent hover:scale-110 active:scale-95 transition-transform duration-300 cursor-pointer shadow-sm"
                title="rank signal"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3 lg:w-4 lg:h-4 text-[#1a1a1a]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                >
                  <path
                    d="M7 17L17 7M17 7H9M17 7V15"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>{" "}
              national ELO rating.
            </span>
          </motion.h1>
        </div>
      </div>

      {/* Architectural Edge Anchors */}

      {/* Absolute bottom left corner: Place "2026" */}
      <div className="absolute bottom-6 sm:bottom-10 left-8 sm:left-16 lg:left-20 text-xs text-[#1a1a1a]/40 font-sans tracking-widest font-semibold z-20 pointer-events-none select-none">
        2026
      </div>

      {/* Absolute bottom right corner: Place "ai skill verification" */}
      <div className="absolute bottom-6 sm:bottom-10 right-8 sm:right-16 lg:right-20 text-xs text-[#1a1a1a]/40 font-sans tracking-wide uppercase font-semibold z-20 pointer-events-none select-none">
        ai skill verification
      </div>
    </section>
  );
}
