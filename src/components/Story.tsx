"use client";

export default function Story() {
  return (
    <section id="story" className="py-24 md:py-32 bg-[var(--bg-dark-2)]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[3px] text-[var(--green-primary)] mb-6">WHY WE EXIST</p>
            <h2 className="handwritten text-[clamp(2.2rem,4.5vw,3.5rem)] text-[var(--bg-cream)] leading-tight mb-8">
              Most mayo is a lie.<br />
              <span className="text-[var(--green-light)]">We said enough.</span>
            </h2>
            <div className="space-y-5 text-base text-white/50 leading-relaxed">
              <p>
                Go read the back of any mayonnaise jar. You&apos;ll find refined soybean oil, EDTA, calcium disodium, &ldquo;permitted emulsifiers &amp; stabilizers&rdquo; and a bunch of ingredients you can&apos;t pronounce.
              </p>
              <p>
                We started Fulness because we believed <strong className="text-white/70">mayo can be made with just real food.</strong> Herbs you can see. Oil you can trust. Eggs from happy hens. That&apos;s it.
              </p>
              <p>
                We literally have <span className="handwritten text-[var(--green-light)] text-xl">#nothingtohide.</span>
              </p>
            </div>
          </div>

          {/* Comparison cards */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-md">
              {/* Others card (back) */}
              <div className="bg-[#1c1616] border border-white/[0.08] rounded-2xl p-6 rotate-[-3deg] shadow-2xl">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="mb-3"><rect x="4" y="10" width="24" height="16" rx="2" stroke="var(--bg-cream)" strokeWidth="1.8" opacity="0.5"/><path d="M4 16 L28 16" stroke="var(--bg-cream)" strokeWidth="1" opacity="0.3"/><circle cx="10" cy="13" r="2" stroke="var(--bg-cream)" strokeWidth="1" opacity="0.3"/><circle cx="22" cy="13" r="2" stroke="var(--bg-cream)" strokeWidth="1" opacity="0.3"/><path d="M12 6 L12 10" stroke="var(--bg-cream)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/><path d="M20 4 L20 10" stroke="var(--bg-cream)" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/></svg>
                <p className="handwritten text-lg text-[var(--bg-cream)] mb-3">Most mayo brands</p>
                <ul className="space-y-2 text-sm text-white/40">
                  <li>✗ Refined soybean oil</li>
                  <li>✗ EDTA preservative</li>
                  <li>✗ &ldquo;Natural flavours&rdquo;</li>
                  <li>✗ Artificial colour</li>
                </ul>
              </div>

              {/* Fulness card (front) */}
              <div className="bg-[#1a2e12] border border-[var(--green-primary)]/20 rounded-2xl p-6 rotate-[2deg] shadow-2xl absolute top-8 left-8 md:left-12 w-full">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" className="mb-3"><path d="M16 28 L16 14" stroke="var(--green-light)" strokeWidth="1.8" strokeLinecap="round"/><path d="M16 14 Q8 6, 6 12 Q5 18, 16 16Z" stroke="var(--green-light)" strokeWidth="1.8" fill="var(--green-light)" fillOpacity="0.1"/><path d="M16 14 Q24 6, 26 12 Q27 18, 16 16Z" stroke="var(--green-light)" strokeWidth="1.8" fill="var(--green-light)" fillOpacity="0.1"/></svg>
                <p className="handwritten text-lg text-[var(--bg-cream)] mb-3">Fulness</p>
                <ul className="space-y-2 text-sm text-[var(--green-light)]">
                  <li>✓ Cold-pressed olive oil</li>
                  <li>✓ Fresh herbs</li>
                  <li>✓ Free-range eggs</li>
                  <li>✓ Real lemon juice</li>
                </ul>
              </div>

              {/* Doodle "vs" */}
              <div className="absolute top-[45%] left-[45%] z-10 handwritten text-3xl text-white/30">vs</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
