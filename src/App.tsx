import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import QuizSection from "./components/QuizSection";
import HowItWorksSection from "./components/HowItWorksSection";
import TiersSection from "./components/TiersSection";

export default function App() {
  return (
    <div className="min-h-screen bg-bg-base selection:bg-brand-green selection:text-black flex flex-col justify-between">
      <div>
        <Navbar />
        <main>
          <Hero />
          <AboutSection />
          <QuizSection />
          <HowItWorksSection />
          <TiersSection />
        </main>
      </div>

      {/* STICKY / BOTTOM BETA BANNER (Light Glassmorphic Styling) */}
      <div className="w-full backdrop-blur-md bg-white/60 py-4 px-6 text-center border-t border-black/[0.05] z-40 relative">
        <p className="text-zinc-500 text-sm inline-block mr-2 font-sans font-semibold">
          <span className="text-emerald-500 mr-1.5 animate-pulse">●</span> Beta is live for IIM-A cohort &bull;
        </p>
        <a
          href="https://apex-rank.web.app/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-950 font-sans font-bold hover:opacity-85 transition-opacity cursor-pointer inline-block"
        >
          Take the assessment &rarr;
        </a>
      </div>
    </div>
  );
}
