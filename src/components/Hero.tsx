"use client";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-[var(--bg-dark)]">
      {/* Doodle background elements */}
      <svg className="absolute top-[10%] left-[5%] opacity-[0.06]" width="120" height="120" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="50" stroke="var(--green-light)" strokeWidth="1.5" strokeDasharray="6 4" />
      </svg>
      <svg className="absolute top-[60%] right-[8%] opacity-[0.06]" width="60" height="60" viewBox="0 0 60 60" fill="none">
        <path d="M30 5 L35 20 L50 20 L38 30 L42 45 L30 36 L18 45 L22 30 L10 20 L25 20 Z" stroke="var(--green-light)" strokeWidth="1.5" />
      </svg>
      <svg className="absolute bottom-[15%] left-[12%] opacity-[0.05]" width="80" height="40" viewBox="0 0 80 40" fill="none">
        <path d="M5 20 Q20 5, 40 20 T75 20" stroke="var(--green-light)" strokeWidth="1.5" />
      </svg>

      <div className="max-w-[1280px] mx-auto px-6 w-full grid md:grid-cols-2 gap-12 md:gap-16 items-center relative z-10 py-20">
        {/* Left — Text */}
        <div className="max-w-[560px]" style={{ animation: "fadeInUp 0.8s ease-out" }}>
          <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/[0.08] rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-[var(--green-primary)] animate-pulse" />
            <span className="text-xs font-semibold text-white/60 tracking-wide uppercase">India&apos;s 1st clean-label herb mayo</span>
          </div>

          <h1 className="handwritten text-[clamp(2.8rem,6vw,5rem)] leading-[1.1] mb-6">
            <span className="text-[var(--bg-cream)]">We&apos;re re-building</span>
            <br />
            <span className="relative inline-block">
              <span className="text-[var(--green-light)]">the world&apos;s trust</span>
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                <path d="M2 8 C50 2, 100 12, 150 6 S250 2, 298 8" stroke="var(--green-primary)" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
            <br />
            <span className="text-[var(--bg-cream)]">in mayo.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/50 leading-relaxed mb-8">
            We&apos;re India&apos;s first <strong className="text-white/80">100% clean-label</strong> herb mayo brand
          </p>

          {/* Star rating — doodly style */}
          <div className="flex items-center gap-2 mb-8">
            <span className="text-[var(--gold)] text-lg tracking-widest">★★★★★</span>
            <span className="text-xs text-white/40">4.9 / 5</span>
          </div>

          <a
            href="#story"
            className="group inline-flex items-center gap-3 text-sm font-medium text-white/50 hover:text-[var(--green-light)] transition"
          >
            Short story looong of why we exist
            <svg className="w-14 h-5 group-hover:translate-x-1 transition-transform" viewBox="0 0 60 24" fill="none">
              <path d="M2 12 C20 12, 40 12, 52 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M46 6 L54 12 L46 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        {/* Right — Jar Visual */}
        <div className="relative flex items-center justify-center" style={{ animation: "fadeInUp 1s ease-out 0.2s both" }}>
          <div className="w-[320px] h-[320px] md:w-[400px] md:h-[400px] rounded-full bg-gradient-to-br from-[var(--green-primary)]/20 to-[var(--green-dark)]/10 border border-white/[0.06] flex items-center justify-center relative">
            {/* Hand-drawn jar illustration */}
            <div className="text-center flex flex-col items-center">
              <svg width="140" height="180" viewBox="0 0 140 180" fill="none" className="mb-3">
                {/* Lid */}
                <path d="M45 28 C45 18, 55 12, 70 11 C85 12, 95 18, 95 28" stroke="var(--bg-cream)" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M45 28 L45 38 C45 40, 47 42, 50 42 L90 42 C93 42, 95 40, 95 38 L95 28" stroke="var(--bg-cream)" strokeWidth="2" fill="var(--green-primary)" fillOpacity="0.1"/>
                {/* Body */}
                <path d="M38 42 C30 44, 26 56, 26 68 L26 140 C26 158, 48 166, 70 166 C92 166, 114 158, 114 140 L114 68 C114 56, 110 44, 102 42" stroke="var(--bg-cream)" strokeWidth="2.5" strokeLinecap="round" fill="var(--green-primary)" fillOpacity="0.06"/>
                {/* Label */}
                <rect x="40" y="75" width="60" height="48" rx="5" stroke="var(--bg-cream)" strokeWidth="1.5" strokeDasharray="5 3" opacity="0.3"/>
                {/* Herb leaf on label */}
                <path d="M62 88 Q55 80, 58 92 Q56 98, 65 102 Q72 98, 70 92 Q73 80, 66 88 Z" stroke="var(--green-light)" strokeWidth="1.5" fill="var(--green-light)" fillOpacity="0.15"/>
                <path d="M64 85 L64 105" stroke="var(--green-light)" strokeWidth="1" strokeDasharray="2 2" opacity="0.3"/>
                {/* Shine */}
                <path d="M36 60 L36 90" stroke="var(--bg-cream)" strokeWidth="1.5" strokeLinecap="round" opacity="0.1"/>
              </svg>
              <div className="handwritten text-3xl text-[var(--bg-cream)]">Fulness</div>
              <div className="text-sm text-white/40 mt-1 italic">Classic Herb Mayo</div>
            </div>

            {/* Doodle annotations */}
            <div className="absolute -top-2 -right-4 md:-right-12" style={{ animation: "float 5s ease-in-out infinite" }}>
              <div className="bg-white/[0.06] backdrop-blur border border-white/[0.08] rounded-xl px-3 py-2 text-xs text-[var(--green-light)] font-medium handwritten text-[15px]">
                100% real herbs!
              </div>
              <svg className="absolute -bottom-4 -left-3" width="40" height="30" viewBox="0 0 40 30" fill="none">
                <path d="M35 25 Q20 5, 8 12" stroke="var(--green-primary)" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
              </svg>
            </div>

            <div className="absolute -bottom-4 -left-4 md:-left-16" style={{ animation: "float 6s ease-in-out infinite 2s" }}>
              <div className="bg-white/[0.06] backdrop-blur border border-white/[0.08] rounded-xl px-3 py-2 text-xs text-white/50 font-medium handwritten text-[15px]">
                zero chemicals →
              </div>
            </div>

            <div className="absolute top-[55%] -right-8 md:-right-20 hidden md:block" style={{ animation: "float 7s ease-in-out infinite 4s" }}>
              <div className="bg-white/[0.06] backdrop-blur border border-white/[0.08] rounded-xl px-3 py-2 text-xs text-white/50 font-medium handwritten text-[15px]">
                ← cold-pressed oil
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
