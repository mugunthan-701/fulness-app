"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function MobileBottomBar() {
  const { totalItems } = useCart();

  return (
    <div className="mobile-bottom-bar fixed bottom-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-white/[0.06] flex items-center justify-around py-2 px-2">
      {/* Home */}
      <a
        href="/#"
        className="flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg transition text-[var(--green-light)]"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        </svg>
        <span className="text-[10px] font-medium">Home</span>
      </a>

      {/* Shop */}
      <a
        href="/#products"
        className="flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg transition text-white/30 hover:text-white/60"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
        </svg>
        <span className="text-[10px] font-medium">Shop</span>
      </a>

      {/* Cart */}
      <Link
        href="/cart"
        className="relative flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg transition text-white/30 hover:text-white/60"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
        </svg>
        {totalItems > 0 && (
          <span className="absolute -top-1 right-2 w-4 h-4 rounded-full bg-[var(--green-primary)] text-[9px] font-bold flex items-center justify-center text-white">
            {totalItems}
          </span>
        )}
        <span className="text-[10px] font-medium">Cart</span>
      </Link>

      {/* Love */}
      <a
        href="/#reviews"
        className="flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg transition text-white/30 hover:text-white/60"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 21C6 16 2 12 2 8c0-3 3-6 6-4 2 1 3.5 3 4 4 .5-1 2-3 4-4 3-2 6 1 6 4 0 4-4 8-10 13z" />
        </svg>
        <span className="text-[10px] font-medium">Love</span>
      </a>
    </div>
  );
}
