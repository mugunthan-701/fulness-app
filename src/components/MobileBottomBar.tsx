"use client";

export default function MobileBottomBar() {
  return (
    <div className="mobile-bottom-bar fixed bottom-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-white/[0.06] flex items-center justify-around py-2 px-2">
      {[
        {
          label: "Home",
          href: "#",
          icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            </svg>
          ),
          active: true,
        },
        {
          label: "Shop",
          href: "#products",
          icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
            </svg>
          ),
        },
        {
          label: "Love",
          href: "#reviews",
          icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 21C6 16 2 12 2 8c0-3 3-6 6-4 2 1 3.5 3 4 4 .5-1 2-3 4-4 3-2 6 1 6 4 0 4-4 8-10 13z" />
            </svg>
          ),
        },
        {
          label: "More",
          href: "#",
          icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="1" />
              <circle cx="12" cy="5" r="1" />
              <circle cx="12" cy="19" r="1" />
            </svg>
          ),
        },
      ].map((item, i) => (
        <a
          key={i}
          href={item.href}
          className={`flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg transition ${
            item.active ? "text-[var(--green-light)]" : "text-white/30 hover:text-white/60"
          }`}
        >
          {item.icon}
          <span className="text-[10px] font-medium">{item.label}</span>
        </a>
      ))}
    </div>
  );
}
