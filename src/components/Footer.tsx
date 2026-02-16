export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/[0.04] pt-20 pb-8">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Top Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <span className="handwritten text-3xl text-[var(--bg-cream)] block mb-4">
              ful<span className="text-[var(--green-light)]">ness</span>
            </span>
            <p className="text-sm text-white/35 leading-relaxed mb-6 max-w-[280px]">
              India&apos;s first 100% clean-label herb mayonnaise. Real herbs, real ingredients, full of goodness.
            </p>
            <div className="flex gap-3">
              {["𝕏", "f", "📷", "▶"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/[0.04] flex items-center justify-center text-xs text-white/40 hover:bg-[var(--green-primary)] hover:text-white transition-all"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[2px] text-white/50 mb-5">Products</h4>
            {["Classic Herb Mayo", "Roasted Garlic Herb", "Spicy Chipotle", "Mint & Dill", "Truffle Herb", "The Fulness Box"].map((item) => (
              <a key={item} href="#products" className="block text-sm text-white/30 hover:text-[var(--green-light)] hover:pl-2 transition-all py-1.5">
                {item}
              </a>
            ))}
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[2px] text-white/50 mb-5">Company</h4>
            {["Why We Exist", "Ingredients", "Careers", "Blog", "Contact Us"].map((item) => (
              <a key={item} href="#" className="block text-sm text-white/30 hover:text-[var(--green-light)] hover:pl-2 transition-all py-1.5">
                {item}
              </a>
            ))}
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[2px] text-white/50 mb-5">Support</h4>
            {["FAQs", "Shipping Policy", "Return Policy", "Terms of Service", "Privacy Policy"].map((item) => (
              <a key={item} href="#" className="block text-sm text-white/30 hover:text-[var(--green-light)] hover:pl-2 transition-all py-1.5">
                {item}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/[0.04] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-white/25">
            Securely pay using:
            {["Visa", "Mastercard", "UPI", "GPay", "PhonePe"].map((p) => (
              <span key={p} className="bg-white/[0.04] px-2.5 py-1 rounded text-[10px]">{p}</span>
            ))}
            <em className="text-white/15">Oh! and Cash On Delivery too :)</em>
          </div>
          <p className="text-xs text-white/20">&copy; 2026 Fulness Foods Pvt. Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
