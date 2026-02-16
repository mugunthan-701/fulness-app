"use client";

import { useState } from "react";

export default function Community() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <section className="py-24 md:py-32 bg-[var(--bg-dark)]">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Left — Social */}
          <div>
            <h2 className="handwritten text-[clamp(2.2rem,4.5vw,3.5rem)] text-[var(--bg-cream)] leading-tight mb-4">
              Come, join the <span className="text-[var(--green-light)]">fam!</span>
            </h2>
            <p className="text-base text-white/40 mb-8">Meet fellow herb mayo enthusiasts.</p>

            <div className="space-y-3">
              {[
                { icon: "📷", name: "Instagram", desc: "Join our Mayo Community" },
                { icon: "▶️", name: "YouTube", desc: "Recipes & behind the scenes" },
                { icon: "💼", name: "LinkedIn", desc: "Our story, unfiltered" },
              ].map((link, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex items-center gap-4 bg-white/[0.02] border border-white/[0.06] rounded-xl p-4 hover:bg-white/[0.05] hover:border-white/[0.1] transition-all group"
                >
                  <span className="text-xl">{link.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[var(--bg-cream)]">{link.name}</p>
                    <p className="text-xs text-white/30">{link.desc}</p>
                  </div>
                  <span className="text-white/20 group-hover:text-[var(--green-light)] group-hover:translate-x-1 transition-all text-lg">→</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right — Newsletter */}
          <div>
            <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8">
              <div className="text-3xl mb-4">📬</div>
              <h3 className="handwritten text-2xl text-[var(--bg-cream)] mb-2">
                Herb Lovers, Unite!
              </h3>
              <p className="text-sm text-white/40 leading-relaxed mb-6">
                One, BS-free, in-depth article about food &amp; health. Delivered every Saturday. Free (for now).
              </p>
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="flex-1 bg-white/[0.04] border border-white/[0.1] rounded-full px-5 py-3 text-sm text-[var(--bg-cream)] placeholder:text-white/25 outline-none focus:border-[var(--green-primary)] transition"
                />
                <button
                  type="submit"
                  className="bg-[var(--green-primary)] hover:bg-[var(--green-light)] hover:text-[var(--bg-dark)] text-white font-bold px-6 py-3 rounded-full transition-all whitespace-nowrap text-sm"
                >
                  {subscribed ? "✅ Subscribed!" : "Subscribe 🌿"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
