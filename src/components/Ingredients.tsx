"use client";

/* Hand-drawn SVG icons for each ingredient */
const OilDrop = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <path d="M14 4 Q8 12, 6 18 Q4 24, 14 26 Q24 24, 22 18 Q20 12, 14 4Z" stroke="var(--green-light)" strokeWidth="1.8" strokeLinecap="round" fill="var(--green-light)" fillOpacity="0.08"/>
    <path d="M11 18 Q12 15, 14 17" stroke="var(--green-light)" strokeWidth="1" strokeLinecap="round" opacity="0.4"/>
  </svg>
);
const EggSvg = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <ellipse cx="14" cy="16" rx="9" ry="11" stroke="var(--green-light)" strokeWidth="1.8" fill="var(--green-light)" fillOpacity="0.06"/>
    <ellipse cx="14" cy="14" rx="5" ry="6" stroke="var(--green-light)" strokeWidth="1" strokeDasharray="3 2" opacity="0.25"/>
  </svg>
);
const HerbLeaf = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <path d="M14 24 L14 10" stroke="var(--green-light)" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M14 10 Q6 4, 5 12 Q4 18, 14 16Z" stroke="var(--green-light)" strokeWidth="1.8" fill="var(--green-light)" fillOpacity="0.08"/>
    <path d="M14 10 Q22 4, 23 12 Q24 18, 14 16Z" stroke="var(--green-light)" strokeWidth="1.8" fill="var(--green-light)" fillOpacity="0.08"/>
  </svg>
);
const LemonSvg = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <ellipse cx="14" cy="14" rx="10" ry="8" stroke="var(--green-light)" strokeWidth="1.8" fill="var(--green-light)" fillOpacity="0.06" transform="rotate(-20 14 14)"/>
    <path d="M10 14 Q14 11, 18 14" stroke="var(--green-light)" strokeWidth="1" strokeLinecap="round" opacity="0.35"/>
    <circle cx="20" cy="9" r="1.5" stroke="var(--green-light)" strokeWidth="1" opacity="0.3"/>
  </svg>
);
const SaltSvg = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <path d="M9 8 L9 22 L19 22 L19 8 Q14 4, 9 8Z" stroke="var(--green-light)" strokeWidth="1.8" strokeLinecap="round" fill="var(--green-light)" fillOpacity="0.06"/>
    <path d="M9 12 L19 12" stroke="var(--green-light)" strokeWidth="1" opacity="0.3"/>
    <circle cx="12" cy="17" r="1" fill="var(--green-light)" opacity="0.3"/><circle cx="16" cy="16" r="0.8" fill="var(--green-light)" opacity="0.25"/><circle cx="14" cy="19" r="0.8" fill="var(--green-light)" opacity="0.2"/>
  </svg>
);
const NoNasties = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <circle cx="14" cy="14" r="10" stroke="var(--green-light)" strokeWidth="1.8"/>
    <path d="M8 8 L20 20" stroke="var(--green-light)" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const ingredients = [
  { icon: <OilDrop />, title: "Cold-Pressed Oils", desc: "No refined soybean or canola. We use cold-pressed olive and sunflower oil." },
  { icon: <EggSvg />, title: "Free-Range Eggs", desc: "Sourced from free-range farms. Happy hens make the creamiest mayo." },
  { icon: <HerbLeaf />, title: "Fresh Herbs", desc: "Basil, oregano, rosemary, thyme — hand-picked and added fresh. Always." },
  { icon: <LemonSvg />, title: "Real Lemon Juice", desc: "Fresh-squeezed lemons. Not \"acidity regulators\" or citric acid powder." },
  { icon: <SaltSvg />, title: "Himalayan Pink Salt", desc: "A pinch of the good stuff. No iodized industrial salt here." },
  { icon: <NoNasties />, title: "Zero Nasties", desc: "No preservatives, no stabilizers, no emulsifiers, no refined sugar. Ever." },
];

export default function Ingredients() {
  return (
    <section id="ingredients" className="py-24 md:py-32 bg-[var(--bg-dark)]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="mb-16">
          <h2 className="handwritten text-[clamp(2.2rem,4.5vw,3.5rem)] text-[var(--bg-cream)] leading-tight mb-4">
            Food so clean, we declare <span className="text-[var(--green-light)]">everything.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ingredients.map((ing, i) => (
            <div
              key={i}
              className="group bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 hover:bg-white/[0.05] hover:border-[var(--green-primary)]/20 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-full bg-white/[0.04] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {ing.icon}
              </div>
              <h3 className="handwritten text-xl text-[var(--bg-cream)] mb-2">{ing.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed">{ing.desc}</p>
            </div>
          ))}
        </div>

        {/* Doodle annotation */}
        <div className="flex items-center gap-3 mt-10 justify-end">
          <svg width="60" height="40" viewBox="0 0 60 40" fill="none">
            <path d="M55 35 Q35 5, 10 12" stroke="var(--green-primary)" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
            <path d="M14 6 L8 14 L16 16" stroke="var(--green-primary)" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
          </svg>
          <span className="handwritten text-[var(--green-light)] text-xl">only 6 ingredients!</span>
        </div>
      </div>
    </section>
  );
}
