import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-bg-base pt-24 pb-16 sm:pb-24">
      {/* Hero Content Alignment: 2-column grid */}
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-8 md:px-12 lg:px-16 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
        {/* Left Column: Headline copy */}
        <div className="flex flex-col items-start justify-center">
          {/* Main Title: Slide-up Fade Animation */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[32px] sm:text-[42px] md:text-[48px] lg:text-[56px] xl:text-[64px] leading-[1.2] sm:leading-[1.12] md:leading-[1.08] lg:leading-[1.04] tracking-tight font-semibold text-left max-w-xl"
          >
            <span className="text-[#1a1a1a] block sm:inline">
              Prove your{" "}
            </span>
            <span className="text-[#8e8e8e] block sm:inline">full-stack AI</span>
            <br className="hidden lg:block" />
            <span className="text-[#8e8e8e]">
              and agent development skills
            </span>
            <br className="hidden lg:block" />
            <span className="text-[#8e8e8e] inline-flex items-center flex-wrap">
              through{" "}
              {/* Rank Icon UI Element (Pill with upward trending arrow) */}
              <a
                href="https://chat.whatsapp.com/Ep8Unwb9y7cDquOXEcZK59"
                target="_blank"
                rel="noopener noreferrer"
                className="w-[18px] h-[11px] sm:w-[28px] sm:h-[16px] md:w-[32px] md:h-[20px] lg:w-[48px] lg:h-[28px] border-[1.5px] md:border-[2.5px] border-[#1a1a1a] rounded-full inline-flex items-center justify-center mx-1.5 md:mx-2 lg:mx-3 align-middle bg-transparent hover:scale-110 active:scale-95 transition-transform duration-300 cursor-pointer shadow-sm"
                title="Join our WhatsApp Community"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5 lg:w-3.5 lg:h-3.5 text-[#1a1a1a]"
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
              </a>{" "}
              live, adaptive engineering challenges.
            </span>
          </motion.h1>

          {/* CTA Button */}
          <div className="mt-8 md:mt-10">
            
          </div>
        </div>

        {/* Right Column: Contained AI Face Video */}
        <div className="w-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative w-full aspect-[4/3] md:aspect-square rounded-3xl overflow-hidden border border-black/[0.08] shadow-2xl bg-black/90 group max-w-md md:max-w-none"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover opacity-85 transition-opacity duration-500 group-hover:opacity-100"
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260603_132049_036591b8-6e92-4760-b94c-a7ea6eef315c.mp4"
            />
            {/* Subtle gradient overlay to make video look premium */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            {/* Futuristic grid overlay line */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          </motion.div>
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
