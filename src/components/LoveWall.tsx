"use client";

const reviews = [
  { stars: 5, text: "I've tried every 'healthy' mayo out there and they all taste like lies. Fulness is the first one that actually tastes like real food. The herb flavour is incredible!", name: "Priya Sharma", role: "Fitness Coach, Mumbai", avatar: "P" },
  { stars: 5, text: "Finally, a mayo I can give to my kids without guilt. The ingredient list is shorter than my grocery list. That's how food should be!", name: "Arjun Reddy", role: "Parent & Food Blogger", avatar: "A" },
  { stars: 5, text: "The Roasted Garlic variant is absolutely addictive. I put it on everything — sandwiches, salads, even parathas. My family is obsessed!", name: "Meera Nair", role: "Home Chef, Bangalore", avatar: "M" },
  { stars: 5, text: "As a nutritionist, I finally have a mayo brand I can recommend to my clients. Clean label, honest ingredients, and it actually tastes amazing.", name: "Dr. Kavita Rao", role: "Nutritionist, Delhi", avatar: "D" },
  { stars: 5, text: "Bought the Fulness Box as a gift and ended up ordering 3 more for myself. The Chipotle one is 🔥. My sandwiches will never be the same.", name: "Rahul Desai", role: "Engineer, Pune", avatar: "R" },
  { stars: 5, text: "I love that the colour varies between batches. It shows it's real. Every other brand's mayo looks like white paint. Not Fulness.", name: "Sneha Kulkarni", role: "Yoga Instructor, Goa", avatar: "S" },
];

export default function LoveWall() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-[var(--bg-dark-2)]">
      <div className="max-w-[1280px] mx-auto px-6 mb-12">
        <h2 className="handwritten text-[clamp(2.2rem,4.5vw,3.5rem)] text-[var(--bg-cream)] leading-tight">
          Real people. <span className="text-[var(--green-light)]">Real love.</span>
        </h2>
        <div className="flex items-center gap-2 mt-3">
          <p className="text-base text-white/40">We&apos;re blessed! Because we have you</p>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M12 21 C6 16, 2 12, 2 8 C2 5, 5 2, 8 4 C10 5, 11.5 7, 12 8 C12.5 7, 14 5, 16 4 C19 2, 22 5, 22 8 C22 12, 18 16, 12 21Z" stroke="#f87171" strokeWidth="2" />
          </svg>
        </div>
      </div>

      {/* Horizontal scroll carousel */}
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex gap-5 px-[max(24px,calc((100vw-1280px)/2))]" style={{ width: "max-content" }}>
          {reviews.map((r, i) => (
            <div
              key={i}
              className="w-[340px] flex-shrink-0 bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 hover:bg-white/[0.05] hover:border-white/[0.1] transition-all duration-300"
            >
              <div className="text-[var(--gold)] text-sm tracking-widest mb-4">
                {"★".repeat(r.stars)}
              </div>
              <p className="text-sm text-white/60 leading-relaxed mb-6 italic">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[var(--green-primary)]/20 flex items-center justify-center text-sm font-bold text-[var(--green-light)]">
                  {r.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--bg-cream)]">{r.name}</p>
                  <p className="text-xs text-white/30">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
