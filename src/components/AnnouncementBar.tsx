"use client";

import { useEffect, useState } from "react";

export default function AnnouncementBar() {
  const msgs = [
    "✦ Free shipping on orders above ₹499",
    "✦ 100% Natural Herbs — Zero Chemicals",
    "✦ Made fresh in small batches",
    "✦ Every ingredient declared. Proudly. Upfront.",
  ];
  const doubled = [...msgs, ...msgs];

  return (
    <div className="bg-[#1a1a1a] border-b border-white/5 py-2.5 overflow-hidden">
      <div
        className="flex gap-12 whitespace-nowrap"
        style={{ animation: "marquee 28s linear infinite" }}
      >
        {doubled.map((m, i) => (
          <span key={i} className="text-[13px] tracking-wide text-white/50 font-medium">
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}
