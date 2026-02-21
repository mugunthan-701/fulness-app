"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface OrderData {
  orderId: string;
  items: { name: string; qty: number; price: number }[];
  totalPrice: number;
  deliveryFee: number;
  grandTotal: number;
  address: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  paymentMethod: string;
  placedAt: string;
}

const PAYMENT_LABELS: Record<string, string> = {
  upi: "UPI",
  card: "Credit / Debit Card",
  netbanking: "Net Banking",
  cod: "Cash on Delivery",
};

export default function OrderSuccessPage() {
  const [order, setOrder] = useState<OrderData | null>(null);
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("fulness-last-order");
      if (stored) {
        setOrder(JSON.parse(stored));
      }
    } catch {
      /* noop */
    }
    const timer = setTimeout(() => setShowConfetti(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  if (!order) {
    return (
      <div className="min-h-screen bg-[var(--bg-dark)] flex flex-col items-center justify-center px-6 text-center">
        <p className="text-white/40 mb-4">No recent order found.</p>
        <Link
          href="/"
          className="bg-[var(--green-primary)] hover:bg-[var(--green-light)] hover:text-[var(--bg-dark)] text-white font-bold px-8 py-3 rounded-full transition-all"
        >
          Go Home
        </Link>
      </div>
    );
  }

  const estimatedDate = new Date(
    new Date(order.placedAt).getTime() + 3 * 24 * 60 * 60 * 1000
  ).toLocaleDateString("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-[var(--bg-dark)] relative overflow-hidden">
      {/* Confetti effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            >
              <div
                className="w-2 h-3 rounded-sm"
                style={{
                  background: ["#6b9b3a", "#a8d573", "#d4a843", "#f87171", "#f5f0e8"][
                    Math.floor(Math.random() * 5)
                  ],
                  transform: `rotate(${Math.random() * 360}deg)`,
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-[1280px] mx-auto px-6 flex items-center h-16">
          <Link href="/" className="flex items-center gap-1">
            <span className="handwritten text-[32px] text-[var(--bg-cream)]">
              ful<span className="text-[var(--green-light)]">ness</span>
            </span>
          </Link>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        {/* Success icon */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[var(--green-primary)]/20 border-2 border-[var(--green-primary)] mb-6">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--green-light)" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h1 className="handwritten text-[clamp(2rem,5vw,3rem)] text-[var(--bg-cream)] mb-2">
            Order Placed! 🌿
          </h1>
          <p className="text-white/40 text-sm max-w-md mx-auto">
            Thank you for choosing clean, herb-powered goodness. Your fulness is on its way!
          </p>
        </div>

        {/* Order ID & status */}
        <div className="rounded-2xl bg-[var(--bg-dark-2)] border border-white/[0.06] p-6 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
            <div>
              <p className="text-xs text-white/30 uppercase tracking-wider">Order ID</p>
              <p className="text-lg text-[var(--bg-cream)] font-mono font-bold mt-0.5">
                {order.orderId}
              </p>
            </div>
            <div className="flex items-center gap-2 bg-[var(--green-primary)]/10 text-[var(--green-light)] px-3 py-1.5 rounded-full text-xs font-semibold">
              <div className="w-2 h-2 rounded-full bg-[var(--green-light)] animate-pulse" />
              Order Confirmed
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-4">
            {[
              { icon: "✅", label: "Order confirmed", time: "Just now", active: true },
              { icon: "📦", label: "Packing your herbs", time: "Within 24 hours", active: false },
              { icon: "🚚", label: "Out for delivery", time: "1–2 days", active: false },
              { icon: "🏡", label: "Delivered", time: estimatedDate, active: false },
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="relative flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                      step.active
                        ? "bg-[var(--green-primary)]/20 border border-[var(--green-primary)]"
                        : "bg-white/[0.04] border border-white/[0.06]"
                    }`}
                  >
                    {step.icon}
                  </div>
                  {i < 3 && (
                    <div className={`w-px h-6 mt-1 ${step.active ? "bg-[var(--green-primary)]" : "bg-white/[0.06]"}`} />
                  )}
                </div>
                <div className="pt-1">
                  <p className={`text-sm ${step.active ? "text-[var(--bg-cream)] font-medium" : "text-white/40"}`}>
                    {step.label}
                  </p>
                  <p className="text-xs text-white/20 mt-0.5">{step.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order items */}
        <div className="rounded-2xl bg-[var(--bg-dark-2)] border border-white/[0.06] p-6 mb-6">
          <h3 className="handwritten text-xl text-[var(--bg-cream)] mb-4">Items Ordered</h3>
          <div className="space-y-3">
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-[var(--green-light)]">🌿</span>
                  <span className="text-[var(--bg-cream)]">{item.name}</span>
                  <span className="text-white/20">× {item.qty}</span>
                </div>
                <span className="text-[var(--bg-cream)]">₹{item.price * item.qty}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-white/[0.06] mt-4 pt-3 space-y-1.5 text-sm">
            <div className="flex justify-between text-white/40">
              <span>Subtotal</span>
              <span>₹{order.totalPrice}</span>
            </div>
            <div className="flex justify-between text-white/40">
              <span>Delivery</span>
              <span className={order.deliveryFee === 0 ? "text-[var(--green-light)]" : ""}>
                {order.deliveryFee === 0 ? "FREE" : `₹${order.deliveryFee}`}
              </span>
            </div>
            <div className="border-t border-white/[0.06] pt-2 flex justify-between font-semibold">
              <span className="text-[var(--bg-cream)]">Total Paid</span>
              <span className="handwritten text-xl text-[var(--bg-cream)]">
                ₹{order.grandTotal}
              </span>
            </div>
          </div>
        </div>

        {/* Details row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          {/* Delivery address */}
          <div className="rounded-2xl bg-[var(--bg-dark-2)] border border-white/[0.06] p-5">
            <p className="text-xs text-white/30 uppercase tracking-wider mb-2">Delivering to</p>
            <p className="text-sm text-[var(--bg-cream)] font-medium">{order.address.name}</p>
            <p className="text-xs text-white/40 mt-1 leading-relaxed">
              {order.address.address}
              <br />
              {order.address.city}, {order.address.state} — {order.address.pincode}
            </p>
            <p className="text-xs text-white/30 mt-1">{order.address.phone}</p>
          </div>

          {/* Payment */}
          <div className="rounded-2xl bg-[var(--bg-dark-2)] border border-white/[0.06] p-5">
            <p className="text-xs text-white/30 uppercase tracking-wider mb-2">Payment</p>
            <p className="text-sm text-[var(--bg-cream)] font-medium">
              {PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod}
            </p>
            <p className="text-xs text-white/40 mt-1">
              {order.paymentMethod === "cod"
                ? "Pay on delivery"
                : "Payment successful"}
            </p>
            <div className="flex items-center gap-1.5 mt-2 text-xs text-[var(--green-light)]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{order.paymentMethod === "cod" ? "Confirmed" : "Paid"}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="w-full sm:w-auto bg-[var(--green-primary)] hover:bg-[var(--green-light)] hover:text-[var(--bg-dark)] text-white font-bold px-8 py-3.5 rounded-full transition-all active:scale-[0.98] text-sm text-center"
          >
            Continue Shopping 🌿
          </Link>
          <Link
            href="/#products"
            className="w-full sm:w-auto border border-white/[0.1] hover:border-white/[0.2] text-white/60 hover:text-white font-semibold px-8 py-3.5 rounded-full transition-all text-sm text-center"
          >
            Browse More Products
          </Link>
        </div>

        {/* Support */}
        <p className="text-center text-xs text-white/20 mt-10">
          Need help? Email us at{" "}
          <a href="mailto:hello@fulness.in" className="text-[var(--green-light)] hover:underline">
            hello@fulness.in
          </a>
        </p>
      </div>
    </div>
  );
}
