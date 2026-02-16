"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Listen for cart updates
  useEffect(() => {
    const handler = () => {
      const count = parseInt(localStorage.getItem("fulness-cart") || "0");
      setCartCount(count);
    };
    window.addEventListener("cart-update", handler);
    handler();
    return () => window.removeEventListener("cart-update", handler);
  }, []);

  const links = [
    { href: "#products", label: "Shop" },
    { href: "#story", label: "Our Story" },
    { href: "#ingredients", label: "Ingredients" },
    { href: "#reviews", label: "Love Wall" },
  ];

  return (
    <>
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0a0a0a]/95 backdrop-blur-xl shadow-lg shadow-black/20"
            : "bg-[#0a0a0a]"
        } border-b border-white/5`}
      >
        <div className="max-w-[1280px] mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1">
            <span className="handwritten text-[32px] text-[var(--bg-cream)]">
              ful<span className="text-[var(--green-light)]">ness</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="nav-links-desktop flex items-center gap-10">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-white/60 hover:text-white transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[var(--green-primary)] rounded transition-all group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <button
              className="w-9 h-9 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/5 transition-all"
              aria-label="Search"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <line x1="16.5" y1="16.5" x2="21" y2="21" />
              </svg>
            </button>

            {/* Cart */}
            <a
              href="#"
              className="relative w-9 h-9 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/5 transition-all"
              aria-label="Cart"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-[18px] h-[18px] rounded-full bg-[var(--green-primary)] text-[10px] font-bold flex items-center justify-center text-white">
                  {cartCount}
                </span>
              )}
            </a>

            {/* Hamburger */}
            <button
              className="hamburger-btn flex flex-col gap-[5px] w-7 cursor-pointer"
              onClick={() => setMobileOpen(true)}
              aria-label="Menu"
            >
              <span className="block h-[2.5px] w-full bg-white/70 rounded" />
              <span className="block h-[2.5px] w-full bg-white/70 rounded" />
              <span className="block h-[2.5px] w-full bg-white/70 rounded" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[999] transition-all duration-300 ${
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
        <div
          className={`absolute right-0 top-0 bottom-0 w-[280px] bg-[#141414] p-8 flex flex-col gap-6 transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            className="self-end text-2xl text-white/60 hover:text-white"
            onClick={() => setMobileOpen(false)}
          >
            ✕
          </button>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="text-xl font-semibold text-white/80 hover:text-[var(--green-light)] transition"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#products"
            onClick={() => setMobileOpen(false)}
            className="mt-4 bg-[var(--green-primary)] text-white font-bold py-3 px-6 rounded-full text-center hover:bg-[var(--green-light)] hover:text-[var(--bg-dark)] transition"
          >
            Shop Now →
          </a>
        </div>
      </div>
    </>
  );
}
