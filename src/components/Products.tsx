"use client";

import { useRef } from "react";

/* ---------- Hand-drawn SVG illustrations ---------- */

const BasilLeaf = () => (
  <svg width="110" height="130" viewBox="0 0 110 130" fill="none" className="group-hover:scale-105 transition-transform duration-500">
    <path d="M55 120 C55 120, 50 80, 35 55 Q20 30, 30 15 Q40 5, 55 12 Q70 5, 80 15 Q90 30, 75 55 Q60 80, 55 120Z" stroke="#a8d573" strokeWidth="2" strokeLinecap="round" fill="#a8d573" fillOpacity="0.08"/>
    <path d="M55 115 L55 25" stroke="#a8d573" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 3" opacity="0.4"/>
    <path d="M55 50 Q40 40, 35 55" stroke="#a8d573" strokeWidth="1.5" strokeLinecap="round" opacity="0.3"/>
    <path d="M55 65 Q70 55, 75 70" stroke="#a8d573" strokeWidth="1.5" strokeLinecap="round" opacity="0.3"/>
    <path d="M55 80 Q42 72, 38 82" stroke="#a8d573" strokeWidth="1.5" strokeLinecap="round" opacity="0.3"/>
    <circle cx="55" cy="15" r="3" stroke="#a8d573" strokeWidth="1.5" fill="none" opacity="0.5"/>
  </svg>
);

const GarlicBulb = () => (
  <svg width="100" height="120" viewBox="0 0 100 120" fill="none" className="group-hover:scale-105 transition-transform duration-500">
    <path d="M50 10 C50 10, 48 5, 50 2" stroke="#d4a843" strokeWidth="2" strokeLinecap="round"/>
    <path d="M35 30 Q25 45, 28 70 Q30 90, 50 95 Q70 90, 72 70 Q75 45, 65 30" stroke="#d4a843" strokeWidth="2" strokeLinecap="round" fill="#d4a843" fillOpacity="0.06"/>
    <path d="M50 10 Q35 15, 35 30" stroke="#d4a843" strokeWidth="2" strokeLinecap="round"/>
    <path d="M50 10 Q65 15, 65 30" stroke="#d4a843" strokeWidth="2" strokeLinecap="round"/>
    <path d="M50 25 L50 75" stroke="#d4a843" strokeWidth="1" strokeDasharray="3 3" opacity="0.25"/>
    <path d="M38 40 Q50 35, 62 40" stroke="#d4a843" strokeWidth="1.2" strokeLinecap="round" opacity="0.3"/>
    <path d="M35 55 Q50 50, 65 55" stroke="#d4a843" strokeWidth="1.2" strokeLinecap="round" opacity="0.2"/>
    <ellipse cx="50" cy="95" rx="22" ry="4" stroke="#d4a843" strokeWidth="1" opacity="0.15" strokeDasharray="4 3"/>
  </svg>
);

const ChiliPepper = () => (
  <svg width="90" height="130" viewBox="0 0 90 130" fill="none" className="group-hover:scale-105 transition-transform duration-500">
    <path d="M45 8 C42 2, 48 0, 50 5 Q52 10, 48 12" stroke="#f87171" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M48 12 Q30 15, 25 35 Q18 60, 22 80 Q25 100, 35 115 Q40 122, 42 125" stroke="#f87171" strokeWidth="2.5" strokeLinecap="round" fill="#f87171" fillOpacity="0.07"/>
    <path d="M48 12 Q60 18, 55 35 Q50 55, 42 80 Q38 100, 42 125" stroke="#f87171" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <path d="M35 45 Q42 40, 50 45" stroke="#f87171" strokeWidth="1" strokeLinecap="round" opacity="0.25"/>
    <path d="M30 65 Q38 60, 48 66" stroke="#f87171" strokeWidth="1" strokeLinecap="round" opacity="0.2"/>
    <circle cx="55" cy="20" r="2" stroke="#f87171" strokeWidth="1.2" fill="none" opacity="0.4"/>
  </svg>
);

const MintLeaf = () => (
  <svg width="110" height="120" viewBox="0 0 110 120" fill="none" className="group-hover:scale-105 transition-transform duration-500">
    <path d="M55 110 L55 50" stroke="#6ee7b7" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M55 50 Q30 20, 20 35 Q10 50, 30 60 Q45 65, 55 50Z" stroke="#6ee7b7" strokeWidth="2" strokeLinecap="round" fill="#6ee7b7" fillOpacity="0.06"/>
    <path d="M55 50 Q80 20, 90 35 Q100 50, 80 60 Q65 65, 55 50Z" stroke="#6ee7b7" strokeWidth="2" strokeLinecap="round" fill="#6ee7b7" fillOpacity="0.06"/>
    <path d="M55 70 Q38 55, 28 65 Q20 75, 35 82 Q48 85, 55 70Z" stroke="#6ee7b7" strokeWidth="1.8" strokeLinecap="round" fill="#6ee7b7" fillOpacity="0.04"/>
    <path d="M55 70 Q72 55, 82 65 Q90 75, 75 82 Q62 85, 55 70Z" stroke="#6ee7b7" strokeWidth="1.8" strokeLinecap="round" fill="#6ee7b7" fillOpacity="0.04"/>
    <path d="M35 42 Q45 48, 55 50" stroke="#6ee7b7" strokeWidth="1" strokeLinecap="round" opacity="0.3"/>
    <path d="M75 42 Q65 48, 55 50" stroke="#6ee7b7" strokeWidth="1" strokeLinecap="round" opacity="0.3"/>
  </svg>
);

const TruffleSvg = () => (
  <svg width="100" height="110" viewBox="0 0 100 110" fill="none" className="group-hover:scale-105 transition-transform duration-500">
    <ellipse cx="50" cy="60" rx="35" ry="30" stroke="#c4b5fd" strokeWidth="2" strokeLinecap="round" fill="#c4b5fd" fillOpacity="0.06"/>
    <path d="M30 48 Q35 42, 42 45 Q48 38, 55 42 Q62 36, 68 42 Q74 45, 72 50" stroke="#c4b5fd" strokeWidth="1.8" strokeLinecap="round" opacity="0.5"/>
    <circle cx="40" cy="58" r="4" stroke="#c4b5fd" strokeWidth="1.2" opacity="0.25"/>
    <circle cx="55" cy="68" r="3" stroke="#c4b5fd" strokeWidth="1.2" opacity="0.2"/>
    <circle cx="62" cy="54" r="3.5" stroke="#c4b5fd" strokeWidth="1.2" opacity="0.2"/>
    <path d="M45 55 Q50 50, 56 55" stroke="#c4b5fd" strokeWidth="1" opacity="0.15"/>
    <path d="M50 15 L50 30" stroke="#c4b5fd" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
    <path d="M45 18 Q50 12, 55 18" stroke="#c4b5fd" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
    <ellipse cx="50" cy="92" rx="28" ry="4" stroke="#c4b5fd" strokeWidth="1" opacity="0.12" strokeDasharray="4 3"/>
  </svg>
);

const GiftBox = () => (
  <svg width="110" height="110" viewBox="0 0 110 110" fill="none" className="group-hover:scale-105 transition-transform duration-500">
    <rect x="15" y="40" width="80" height="55" rx="4" stroke="#a8d573" strokeWidth="2" fill="#a8d573" fillOpacity="0.05"/>
    <rect x="10" y="30" width="90" height="14" rx="3" stroke="#a8d573" strokeWidth="2" fill="#a8d573" fillOpacity="0.08"/>
    <line x1="55" y1="30" x2="55" y2="95" stroke="#a8d573" strokeWidth="2" opacity="0.4"/>
    <line x1="10" y1="37" x2="100" y2="37" stroke="#a8d573" strokeWidth="0.8" opacity="0.2"/>
    <path d="M55 30 Q45 15, 35 20 Q28 24, 35 30" stroke="#d4a843" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <path d="M55 30 Q65 15, 75 20 Q82 24, 75 30" stroke="#d4a843" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <circle cx="55" cy="30" r="3.5" stroke="#d4a843" strokeWidth="1.8" fill="#d4a843" fillOpacity="0.15"/>
    <text x="55" y="70" textAnchor="middle" fill="#a8d573" fontSize="8" opacity="0.3" fontWeight="600" letterSpacing="2">x3</text>
  </svg>
);

const illustrations = [BasilLeaf, GarlicBulb, ChiliPepper, MintLeaf, TruffleSvg, GiftBox];

const products = [
  {
    name: "Classic Herb Mayo",
    tagline: "The OG. Cleanest mayo. Ever.",
    bg: "#1a2e12",
    badge: "Bestseller",
    badgeColor: "bg-[var(--green-primary)]",
    ingredients: ["Basil", "Oregano", "Olive Oil", "Lemon", "Free-Range Eggs"],
    price: 249,
    original: 349,
  },
  {
    name: "Roasted Garlic Herb",
    tagline: "Slow-roasted. Bold flavour.",
    bg: "#2e2210",
    badge: "New",
    badgeColor: "bg-[var(--gold)]",
    ingredients: ["Roasted Garlic", "Rosemary", "Thyme", "Mustard"],
    price: 279,
    original: 379,
  },
  {
    name: "Spicy Chipotle Herb",
    tagline: "A fiery kick. No regrets.",
    bg: "#2e1515",
    badge: null,
    badgeColor: "",
    ingredients: ["Chipotle", "Cilantro", "Lime", "Smoked Paprika"],
    price: 279,
    original: 379,
  },
  {
    name: "Mint & Dill Mayo",
    tagline: "Refreshing. Garden fresh.",
    bg: "#122e28",
    badge: "Limited",
    badgeColor: "bg-[var(--green-primary)]",
    ingredients: ["Fresh Mint", "Dill", "Lemon Zest", "Black Pepper"],
    price: 299,
    original: 399,
  },
  {
    name: "Truffle Herb Mayo",
    tagline: "Gourmet. In a jar.",
    bg: "#211a2e",
    badge: null,
    badgeColor: "",
    ingredients: ["Truffle Oil", "Parsley", "Chives", "Sea Salt"],
    price: 449,
    original: 549,
  },
  {
    name: "The Fulness Box",
    tagline: "Classic + Garlic + Chipotle",
    bg: "#1a2e1a",
    badge: "Value",
    badgeColor: "bg-[var(--gold)]",
    ingredients: ["3 Flavours", "Great Value", "Gift Ready"],
    price: 699,
    original: 999,
  },
];

export default function Products() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const addToCart = () => {
    const count = parseInt(localStorage.getItem("fulness-cart") || "0") + 1;
    localStorage.setItem("fulness-cart", String(count));
    window.dispatchEvent(new Event("cart-update"));
  };

  return (
    <section id="products" className="py-24 md:py-32 bg-[var(--bg-dark)]">
      <div className="max-w-[1280px] mx-auto px-6 mb-12">
        <h2 className="handwritten text-[clamp(2.2rem,5vw,4rem)] text-[var(--bg-cream)] leading-tight">
          We make <span className="text-[var(--green-light)]">real mayo.</span>
        </h2>
        <div className="flex items-start gap-4 mt-4">
          <p className="text-lg text-white/50 max-w-lg">
            Food so clean, <span className="text-highlight">we declare</span> each and every ingredient, <span className="text-highlight">proudly, upfront.</span>
          </p>
          {/* doodle arrow instead of emoji */}
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" className="mt-1 flex-shrink-0" style={{ animation: "wiggle 2s ease-in-out infinite" }}>
            <path d="M18 30 L18 8" stroke="var(--green-light)" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M10 16 L18 6 L26 16" stroke="var(--green-light)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Horizontal scrolling carousel */}
      <div className="overflow-x-auto no-scrollbar" ref={carouselRef}>
        <div className="flex gap-6 px-[max(24px,calc((100vw-1280px)/2))]" style={{ width: "max-content" }}>
          {products.map((p, i) => {
            const Illust = illustrations[i];
            return (
              <div
                key={i}
                className="w-[300px] flex-shrink-0 rounded-2xl overflow-hidden border border-white/[0.06] bg-[var(--bg-dark-2)] hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_8px_40px_rgba(107,155,58,0.12)] group"
              >
                {/* Illustration area */}
                <div className="relative h-[220px] flex items-center justify-center" style={{ background: p.bg }}>
                  {p.badge && (
                    <div className={`absolute top-3 left-3 ${p.badgeColor} text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full`}>
                      {p.badge}
                    </div>
                  )}
                  {/* Decorative doodle circle */}
                  <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 220" fill="none">
                    <ellipse cx="150" cy="110" rx="60" ry="55" stroke="white" strokeWidth="1" strokeDasharray="6 4" opacity="0.06"/>
                  </svg>
                  <Illust />
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="handwritten text-[1.4rem] text-[var(--bg-cream)] mb-1">{p.name}</h3>
                  <p className="text-sm text-white/40 italic mb-3">{p.tagline}</p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {p.ingredients.map((ing, j) => (
                      <span key={j} className="text-[10px] bg-white/[0.05] text-white/50 px-2.5 py-1 rounded-full border border-white/[0.06]">
                        {ing}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="handwritten text-2xl text-[var(--bg-cream)]">₹{p.price}</span>
                      <span className="text-sm text-white/30 line-through ml-2">₹{p.original}</span>
                    </div>
                    <button
                      onClick={addToCart}
                      className="bg-[var(--green-primary)] hover:bg-[var(--green-light)] hover:text-[var(--bg-dark)] text-white text-sm font-bold px-4 py-2 rounded-full transition-all active:scale-95"
                    >
                      Add +
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
