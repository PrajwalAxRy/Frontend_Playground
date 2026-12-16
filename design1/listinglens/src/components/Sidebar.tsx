"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { useTheme } from "@/components/ThemeProvider";

/* ── Navigation structure ── */
interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="2" y="2" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="11" y="2" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="2" y="11" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="11" y="11" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Market News",
    href: "/market-news",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="4" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 8H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M6 11H10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="13.5" cy="11.5" r="1.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    label: "Allotment Status",
    href: "/allotment-status",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="4" y="3.5" width="12" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 8L8.5 9.5L11 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7 12H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Apply for IPO",
    href: "/apply-for-ipo",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="4" y="3" width="12" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 7.5H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7 11H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12.5 12.5L15 10L16 11L13.5 13.5H12.5V12.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Open Demat Account",
    href: "/open-demat-account",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="5" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3 8H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M10 2.5V5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8.5 4H11.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Help FAQ",
    href: "/help-faq",
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8.5 7.5C8.5 6.67157 9.17157 6 10 6C10.8284 6 11.5 6.67157 11.5 7.5C11.5 8.32843 10 8.75 10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="10" cy="13" r="1" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </svg>
    ),
  },
];

/* ── Sidebar component ── */
export default function Sidebar() {
  const pathname = usePathname();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  function renderNavItem(item: NavItem) {
    const isActive = pathname === item.href;
    return (
      <Link
        key={item.href}
        href={item.href}
        className={`flex items-center gap-3 px-4 py-[10px] text-[14px] leading-[21px] font-medium tracking-[-0.15px] ${
          isActive ? "nav-item-active" : "nav-item"
        }`}
      >
        {item.icon}
        {item.label}
      </Link>
    );
  }

  return (
    <aside className="app-sidebar">
      <nav className="flex flex-col gap-1">
        {navItems.map(renderNavItem)}
      </nav>

      <div className="mt-8">
          <InteractiveHoverButton text="Deep Research" className="w-full bg-background" />
          <p
            className="mt-2 text-center text-[14px] leading-[18px] italic"
            style={{ color: "var(--slate-600)", fontFamily: '"Dancing Script", cursive' }}
          >
            Context-Aware RHP Research
          </p>
      </div>

      <div className="mt-auto pt-5" style={{ borderTop: `1px solid ${isDark ? "rgba(120,140,200,0.1)" : "var(--slate-200)"}` }}>
        <button
          type="button"
          className=" w-14/16 flex items-center gap-3 rounded-xl px-4 py-3 mx-auto text-left transition-all duration-200"
          style={{
            background: isDark
              ? "linear-gradient(135deg, rgba(22,30,60,0.6), rgba(12,16,36,0.5))"
              : "var(--slate-100)",
            border: isDark ? "1px solid rgba(120,140,200,0.1)" : "none",
            boxShadow: isDark ? "0 0 0 1px rgba(255,255,255,0.02) inset" : "none",
          }}
        >
          <svg width="24" height="24" viewBox="0 0 20 20" fill="none" style={{ color: isDark ? "#A78BFA" : "#4338CA" }}>
            <rect x="2.75" y="4.5" width="14.5" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M4.5 6.5L10 10.5L15.5 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <p className="text-[14px] leading-[20px] font-semibold tracking-[-0.15px]" style={{ color: isDark ? "#C4D5F5" : "var(--slate-900)" }}>
              Get in Touch
            </p>
            <p className=" text-[13px] leading-[18px]" style={{ color: isDark ? "#6B7FA0" : "var(--slate-400)" }}>
              Contact our team
            </p>
          </div>
        </button>
      </div>
    </aside>
  );
}
