// src/components/CommunitySection.tsx

export default function CommunitySection() {
  return (
    <section id="community" className="scroll-mt-24 pb-24 pt-12 px-6">
      <div className="max-w-4xl mx-auto text-center bg-white/40 border border-black/[0.05] rounded-3xl p-8 sm:p-12 shadow-md backdrop-blur-sm">
        <h2 className="font-display text-2xl sm:text-4xl font-bold text-zinc-900 tracking-tight">
          Join the Developer Community
        </h2>
        <p className="mt-4 text-zinc-600 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
          Connect with fellow full-stack AI builders, discuss agent architectures, share benchmarks, and access exclusive live engineering challenges.
        </p>
        <div className="mt-8">
          <a
            href="https://chat.whatsapp.com/Ep8Unwb9y7cDquOXEcZK59"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#1a1a1a] hover:bg-black text-white rounded-full px-8 py-3.5 text-sm font-sans font-semibold inline-flex items-center gap-2.5 shadow-md active:scale-95 transition-all duration-200"
          >
            <svg className="w-4.5 h-4.5 fill-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.454L0 24zm6.59-4.846c1.66.986 3.292 1.502 4.975 1.503 5.429 0 9.85-4.426 9.853-9.86.002-2.634-1.02-5.11-2.881-6.973C16.674 1.96 14.197.935 11.586.935 6.158.935 1.74 5.358 1.737 10.793c-.001 1.764.47 3.426 1.365 4.981L2.096 21.03l5.09-1.334-.539-.542z"/>
            </svg>
            Join WhatsApp Group
          </a>
        </div>
      </div>
    </section>
  );
}