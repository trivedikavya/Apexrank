import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Animated hamburger lines
  const lineVariants = {
    top: {
      closed: { rotate: 0, y: 0 },
      open: { rotate: 45, y: 5 },
    },
    middle: {
      closed: { opacity: 1 },
      open: { opacity: 0 },
    },
    bottom: {
      closed: { rotate: 0, y: 0 },
      open: { rotate: -45, y: -5 },
    },
  };

  const handleScrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-6 md:py-10 bg-gradient-to-b from-[#f1f1f1]/80 to-transparent backdrop-blur-[2px]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-12 items-center">
        {/* Left (Cols 1-3): Logo and Brand */}
        <div className="col-span-6 md:col-span-3 flex items-center gap-3">
          <svg
            className="w-6 h-6 fill-[#1a1a1a] flex-shrink-0"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 2L2 12l10 10 10-10L12 2z" />
          </svg>
          <span className="font-display text-2xl font-bold tracking-tight text-[#1a1a1a] select-none">
            ApexRank
          </span>
        </div>

        {/* Center (Cols 4-9): Desktop Nav Links */}
        <div className="hidden md:flex col-span-6 justify-center items-center gap-8">
          <a
            href="https://apex-rank.web.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-sans font-semibold text-[#1a1a1a]/60 hover:text-[#1a1a1a] transition-colors duration-200"
          >
            Quiz
          </a>
          <button
            onClick={() => handleScrollToSection("leaderboard")}
            className="text-sm font-sans font-semibold text-[#1a1a1a]/60 hover:text-[#1a1a1a] transition-colors duration-200 cursor-pointer"
          >
            Leaderboard
          </button>
          <button
            onClick={() => handleScrollToSection("how-it-works")}
            className="text-sm font-sans font-semibold text-[#1a1a1a]/60 hover:text-[#1a1a1a] transition-colors duration-200 cursor-pointer"
          >
            How It Works
          </button>
          <button
            onClick={() => handleScrollToSection("community")}
            className="text-sm font-sans font-semibold text-[#1a1a1a]/60 hover:text-[#1a1a1a] transition-colors duration-200 cursor-pointer"
          >
            Community
          </button>
        </div>

        {/* Right (Cols 10-12): Right Actions & Mobile Toggle */}
        <div className="col-span-6 md:col-span-3 flex items-center justify-end gap-6">
          <a
            href="https://apex-rank.web.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-block text-sm font-sans font-semibold text-[#1a1a1a] hover:opacity-85 transition-opacity duration-200"
          >
            Login
          </a>
          <a
            href="https://chat.whatsapp.com/Ep8Unwb9y7cDquOXEcZK59"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center justify-center bg-[#1a1a1a] text-white text-sm font-sans font-semibold px-6 py-2.5 rounded-full hover:bg-black/90 active:scale-95 transition-all duration-200 shadow-sm"
          >
            Join Beta →
          </a>

          {/* Hamburger Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 rounded-full focus:outline-none transition-transform duration-200 active:scale-90"
            aria-label="Toggle Navigation Menu"
          >
            <motion.span
              variants={lineVariants.top}
              animate={isOpen ? "open" : "closed"}
              transition={{ duration: 0.2 }}
              className="w-5 h-[2px] bg-[#1a1a1a] block mb-[4px] rounded-full origin-center"
            />
            <motion.span
              variants={lineVariants.middle}
              animate={isOpen ? "open" : "closed"}
              transition={{ duration: 0.2 }}
              className="w-5 h-[2px] bg-[#1a1a1a] block mb-[4px] rounded-full"
            />
            <motion.span
              variants={lineVariants.bottom}
              animate={isOpen ? "open" : "closed"}
              transition={{ duration: 0.2 }}
              className="w-5 h-[2px] bg-[#1a1a1a] block rounded-full origin-center"
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Slide-down Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="absolute top-full left-0 w-full bg-[#EDEEF5]/95 backdrop-blur-md border-b border-black/[0.04] overflow-hidden md:hidden shadow-lg z-40"
          >
            <div className="flex flex-col px-8 py-8 gap-5">
              <a
                href="https://apex-rank.web.app/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="text-[#1a1a1a]/70 hover:text-[#1a1a1a] text-base font-sans font-semibold transition-colors py-1.5 border-b border-black/[0.03]"
              >
                Quiz
              </a>
              <button
                onClick={() => handleScrollToSection("leaderboard")}
                className="text-left text-[#1a1a1a]/70 hover:text-[#1a1a1a] text-base font-sans font-semibold transition-colors py-1.5 border-b border-black/[0.03] cursor-pointer"
              >
                Leaderboard
              </button>
              <button
                onClick={() => handleScrollToSection("how-it-works")}
                className="text-left text-[#1a1a1a]/70 hover:text-[#1a1a1a] text-base font-sans font-semibold transition-colors py-1.5 border-b border-black/[0.03] cursor-pointer"
              >
                How It Works
              </button>
              <button
                onClick={() => handleScrollToSection("community")}
                className="text-left text-[#1a1a1a]/70 hover:text-[#1a1a1a] text-base font-sans font-semibold transition-colors py-1.5 border-b border-black/[0.03] cursor-pointer"
              >
                Community
              </button>

              <div className="flex items-center justify-between mt-4">
                <a
                  href="https://apex-rank.web.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-sans font-semibold text-[#1a1a1a] hover:opacity-85 transition-opacity"
                >
                  Login
                </a>
                <a
                  href="https://chat.whatsapp.com/Ep8Unwb9y7cDquOXEcZK59"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="bg-[#1a1a1a] text-white text-sm font-sans font-semibold px-6 py-2.5 rounded-full hover:bg-black/90 active:scale-95 transition-all shadow-sm"
                >
                  Join Beta →
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
