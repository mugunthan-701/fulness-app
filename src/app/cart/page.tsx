"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const router = useRouter();
  const {
    items,
    totalItems,
    totalPrice,
    totalSavings,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const deliveryFee = totalPrice >= 499 ? 0 : 49;
  const grandTotal = totalPrice + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[var(--bg-dark)] flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/5">
          <div className="max-w-[1280px] mx-auto px-6 flex items-center h-16">
            <Link href="/" className="flex items-center gap-1">
              <span className="handwritten text-[32px] text-[var(--bg-cream)]">
                ful<span className="text-[var(--green-light)]">ness</span>
              </span>
            </Link>
          </div>
        </header>

        {/* Empty state */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="w-24 h-24 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mb-6">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/20">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
          </div>
          <h1 className="handwritten text-3xl text-[var(--bg-cream)] mb-2">Your cart is empty</h1>
          <p className="text-white/40 mb-8 max-w-sm">
            Looks like you haven&apos;t added any herb mayo yet. Let&apos;s fix that!
          </p>
          <Link
            href="/#products"
            className="bg-[var(--green-primary)] hover:bg-[var(--green-light)] hover:text-[var(--bg-dark)] text-white font-bold px-8 py-3 rounded-full transition-all active:scale-95"
          >
            Browse Products →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-dark)]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-[1280px] mx-auto px-6 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-1">
            <span className="handwritten text-[32px] text-[var(--bg-cream)]">
              ful<span className="text-[var(--green-light)]">ness</span>
            </span>
          </Link>
          <Link
            href="/#products"
            className="text-sm text-white/50 hover:text-white transition flex items-center gap-1"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Continue Shopping
          </Link>
        </div>
      </header>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 md:py-12">
        {/* Title */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="handwritten text-[clamp(1.8rem,4vw,3rem)] text-[var(--bg-cream)]">
            Your Cart <span className="text-[var(--green-light)]">({totalItems})</span>
          </h1>
          <button
            onClick={clearCart}
            className="text-sm text-white/30 hover:text-red-400 transition"
          >
            Clear all
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* ─── Cart Items ─── */}
          <div className="flex-1 flex flex-col gap-4">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-4 p-4 rounded-2xl bg-[var(--bg-dark-2)] border border-white/[0.06] hover:border-white/[0.1] transition group"
              >
                {/* Product color swatch */}
                <div
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl flex-shrink-0 flex items-center justify-center"
                  style={{ background: item.product.bg }}
                >
                  <span className="text-3xl">🌿</span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="handwritten text-lg sm:text-xl text-[var(--bg-cream)] leading-tight">
                        {item.product.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/30 italic mt-0.5">
                        {item.product.tagline}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-white/20 hover:text-red-400 transition p-1 flex-shrink-0"
                      aria-label={`Remove ${item.product.name}`}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>

                  {/* Ingredient pills (hidden on small screens) */}
                  <div className="hidden sm:flex flex-wrap gap-1 mt-2">
                    {item.product.ingredients.slice(0, 3).map((ing, j) => (
                      <span
                        key={j}
                        className="text-[10px] bg-white/[0.04] text-white/40 px-2 py-0.5 rounded-full border border-white/[0.05]"
                      >
                        {ing}
                      </span>
                    ))}
                    {item.product.ingredients.length > 3 && (
                      <span className="text-[10px] text-white/25">
                        +{item.product.ingredients.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Price & Quantity */}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-1">
                      <span className="handwritten text-xl text-[var(--bg-cream)]">
                        ₹{item.product.price * item.quantity}
                      </span>
                      {item.quantity > 1 && (
                        <span className="text-xs text-white/30">
                          (₹{item.product.price} × {item.quantity})
                        </span>
                      )}
                      <span className="text-xs text-white/20 line-through ml-1">
                        ₹{item.product.original * item.quantity}
                      </span>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-0 bg-white/[0.04] rounded-full border border-white/[0.08]">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="w-8 h-8 flex items-center justify-center text-white/50 hover:text-white transition rounded-l-full"
                        aria-label="Decrease quantity"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-[var(--bg-cream)]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="w-8 h-8 flex items-center justify-center text-white/50 hover:text-white transition rounded-r-full"
                        aria-label="Increase quantity"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ─── Order Summary ─── */}
          <div className="w-full lg:w-[380px] flex-shrink-0">
            <div className="sticky top-24 rounded-2xl bg-[var(--bg-dark-2)] border border-white/[0.06] p-6">
              <h2 className="handwritten text-2xl text-[var(--bg-cream)] mb-5">Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-white/50">
                  <span>Subtotal ({totalItems} items)</span>
                  <span className="text-[var(--bg-cream)]">₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-white/50">
                  <span>You save</span>
                  <span className="text-[var(--green-light)]">-₹{totalSavings}</span>
                </div>
                <div className="flex justify-between text-white/50">
                  <span>Delivery</span>
                  <span className={deliveryFee === 0 ? "text-[var(--green-light)]" : "text-[var(--bg-cream)]"}>
                    {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                  </span>
                </div>
                {deliveryFee > 0 && (
                  <p className="text-[11px] text-white/25 italic">
                    Add ₹{499 - totalPrice} more for free delivery
                  </p>
                )}

                <div className="border-t border-white/[0.06] pt-3 mt-3 flex justify-between items-center">
                  <span className="font-semibold text-[var(--bg-cream)]">Total</span>
                  <span className="handwritten text-2xl text-[var(--bg-cream)]">₹{grandTotal}</span>
                </div>
              </div>

              {/* Checkout button */}
              <button
                onClick={() => router.push("/checkout")}
                className="w-full mt-6 bg-[var(--green-primary)] hover:bg-[var(--green-light)] hover:text-[var(--bg-dark)] text-white font-bold py-3.5 rounded-full transition-all active:scale-[0.98] text-sm"
              >
                Proceed to Checkout →
              </button>

              {/* Trust signals */}
              <div className="mt-5 flex flex-col gap-2">
                {[
                  { icon: "🚚", text: "Free delivery above ₹499" },
                  { icon: "❄️", text: "Temperature-controlled shipping" },
                  { icon: "🛡️", text: "7-day return guarantee" },
                  { icon: "🌿", text: "100% clean-label promise" },
                ].map((t, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-white/30">
                    <span>{t.icon}</span>
                    <span>{t.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
