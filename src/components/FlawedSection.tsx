"use client";

export default function FlawedSection() {
  return (
    <section className="py-24 md:py-32 bg-[var(--bg-dark-2)] relative overflow-hidden">
      {/* Doodle circle bg */}
      <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03]" width="500" height="500" viewBox="0 0 500 500" fill="none">
        <ellipse cx="250" cy="250" rx="240" ry="230" stroke="var(--bg-cream)" strokeWidth="2" strokeDasharray="10 6" />
      </svg>

      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <div className="flex items-center justify-center relative">
            <div className="relative">
              {/* Hand-drawn jar illustration */}
              <svg width="200" height="260" viewBox="0 0 200 260" fill="none">
                <path d="M65 40 C65 25, 78 18, 100 17 C122 18, 135 25, 135 40" stroke="var(--bg-cream)" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M65 40 L65 55 C65 58, 68 60, 72 60 L128 60 C132 60, 135 58, 135 55 L135 40" stroke="var(--bg-cream)" strokeWidth="2" fill="var(--green-primary)" fillOpacity="0.08"/>
                <path d="M55 60 C44 64, 38 80, 38 95 L38 200 C38 225, 68 238, 100 238 C132 238, 162 225, 162 200 L162 95 C162 80, 156 64, 145 60" stroke="var(--bg-cream)" strokeWidth="2.5" strokeLinecap="round" fill="var(--green-primary)" fillOpacity="0.04"/>
                <rect x="56" y="110" width="88" height="65" rx="6" stroke="var(--bg-cream)" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.2"/>
                <path d="M90 130 Q80 118, 85 135 Q82 145, 95 150 Q108 145, 105 135 Q110 118, 100 130 Z" stroke="var(--green-light)" strokeWidth="1.8" fill="var(--green-light)" fillOpacity="0.1"/>
                <path d="M95 125 L95 155" stroke="var(--green-light)" strokeWidth="1" strokeDasharray="3 2" opacity="0.3"/>
                <path d="M50 85 L50 130" stroke="var(--bg-cream)" strokeWidth="2" strokeLinecap="round" opacity="0.08"/>
              </svg>
              {/* Doodle circle around jar */}
              <svg className="absolute inset-0 w-full h-full scale-[1.3]" viewBox="0 0 200 260" fill="none">
                <ellipse cx="100" cy="140" rx="90" ry="100" stroke="var(--bg-cream)" strokeWidth="1.5" strokeDasharray="8 5" opacity="0.1" />
              </svg>
              {/* Doodle arrow pointing at jar */}
              <svg className="absolute -top-6 -right-12 opacity-30" width="80" height="50" viewBox="0 0 80 50" fill="none">
                <path d="M5 40 Q30 5, 70 15" stroke="var(--bg-cream)" strokeWidth="2" strokeLinecap="round" />
                <path d="M62 8 L72 16 L60 20" stroke="var(--bg-cream)" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Text */}
          <div>
            <h2 className="handwritten text-[clamp(2.2rem,4.5vw,3.5rem)] text-[var(--bg-cream)] leading-tight mb-2">
              Real mayo is <span className="scratched">perfect</span> flawed.
            </h2>
            <svg className="mb-4 opacity-30" width="200" height="10" viewBox="0 0 200 10" fill="none">
              <path d="M2 7 Q50 1, 100 6 T198 5" stroke="var(--bg-cream)" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <p className="text-2xl handwritten text-[var(--green-light)] mb-6">And those flaws are perfect!</p>
            <p className="text-base text-white/50 leading-relaxed mb-4">
              Our mayo doesn&apos;t always look uniform. The colour varies slightly with each batch because we use <strong className="text-white/70">real herbs</strong> — not artificial colours.
            </p>
            <p className="text-xl handwritten text-white/40 mb-6">(But it tastes great!)</p>
            <p className="text-base text-white/50 leading-relaxed mb-10">
              Proof that we didn&apos;t tamper with nature.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {[
              {icon: (<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="7" stroke="var(--green-light)" strokeWidth="1.5"/><circle cx="7" cy="9" r="2" stroke="var(--green-light)" strokeWidth="1" opacity="0.5"/><circle cx="12" cy="11" r="2.5" stroke="var(--green-light)" strokeWidth="1" opacity="0.4"/></svg>), text: "Colour varies naturally" },
                { icon: (<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="3" y="6" width="14" height="11" rx="2" stroke="var(--green-light)" strokeWidth="1.5"/><path d="M3 6 L10 2 L17 6" stroke="var(--green-light)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>), text: "Small batch made" },
                { icon: (<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M6 4 L6 16" stroke="var(--green-light)" strokeWidth="1.5" strokeLinecap="round"/><path d="M14 4 L14 16" stroke="var(--green-light)" strokeWidth="1.5" strokeLinecap="round"/><path d="M3 8 L17 8" stroke="var(--green-light)" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.5"/><circle cx="10" cy="12" r="2" stroke="var(--green-light)" strokeWidth="1.2"/></svg>), text: "Keep refrigerated" },
                { icon: (<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="3" y="3" width="14" height="14" rx="2" stroke="var(--green-light)" strokeWidth="1.5"/><path d="M3 7 L17 7" stroke="var(--green-light)" strokeWidth="1" opacity="0.4"/><circle cx="7" cy="12" r="1.5" fill="var(--green-light)" opacity="0.4"/></svg>), text: "Short shelf life = real food" },
              ].map((f, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-3 hover:bg-white/[0.06] transition"
                >
                  <span className="text-lg">{f.icon}</span>
                  <span className="text-sm text-white/60 font-medium">{f.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
