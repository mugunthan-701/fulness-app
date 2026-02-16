"use client";

const steps = [
  { num: "01", icon: "🌱", title: "Source Fresh Herbs", desc: "Hand-picked from partner farms across India. Fresh, organic, seasonal." },
  { num: "02", icon: "🥣", title: "Cold Blend", desc: "Herbs cold-blended with free-range eggs & cold-pressed oil at low temps." },
  { num: "03", icon: "🧪", title: "Taste & Test", desc: "Every batch taste-tested by our team & lab-tested for safety." },
  { num: "04", icon: "📦", title: "Jar & Ship", desc: "Packed in glass jars & shipped cold. Batch to doorstep in 48 hours." },
];

export default function Process() {
  return (
    <section className="py-24 md:py-32 bg-[var(--bg-dark)]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-[clamp(2rem,4vw,3.2rem)] font-extrabold text-[var(--bg-cream)] leading-tight mb-4">
            From farm to <span className="handwritten text-[var(--green-light)] text-[1.1em]">your table.</span>
          </h2>
          <p className="text-base text-white/40 max-w-lg mx-auto">
            Every jar goes through a meticulous process that preserves the goodness of every herb.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Dashed connector line (desktop) */}
          <div className="hidden lg:block absolute top-[72px] left-[12%] right-[12%] h-[2px]">
            <svg className="w-full h-full" viewBox="0 0 800 2" preserveAspectRatio="none">
              <line x1="0" y1="1" x2="800" y2="1" stroke="var(--green-primary)" strokeWidth="2" strokeDasharray="8 6" opacity="0.2" />
            </svg>
          </div>

          {steps.map((s, i) => (
            <div key={i} className="text-center relative z-10">
              <div className="w-[72px] h-[72px] rounded-full bg-[var(--bg-dark-2)] border-2 border-[var(--green-primary)]/30 flex items-center justify-center mx-auto mb-5">
                <span className="font-heading text-lg font-bold text-[var(--green-light)]">{s.num}</span>
              </div>
              <div className="text-3xl mb-4">{s.icon}</div>
              <h3 className="font-heading text-base font-bold text-[var(--bg-cream)] mb-2">{s.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed max-w-[200px] mx-auto">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
