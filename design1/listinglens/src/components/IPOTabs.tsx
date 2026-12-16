"use client";

import { useState, useRef, useEffect, useLayoutEffect } from "react";
import IPOCard, { type IPOCardData } from "@/components/IPOCard";
import { useTheme } from "@/components/ThemeProvider";

const tabs = ["Live Now", "Upcoming", "Recently Listed"] as const;
type Tab = (typeof tabs)[number];

/** Map each tab to the IPO statuses it should display */
function filterByTab(data: IPOCardData[], tab: Tab): IPOCardData[] {
  switch (tab) {
    case "Live Now":
      return data.filter((d) => d.status === "active");
    case "Upcoming":
      return data.filter((d) => d.status === "upcoming" || d.status === "pending");
    case "Recently Listed":
      return data.filter((d) => d.status === "priced");
    default:
      return data;
  }
}

// Use useLayoutEffect on client, fall back to useEffect during SSR
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export default function IPOTabs({ data }: { data: IPOCardData[] }) {
  const [active, setActive] = useState<Tab>("Live Now");
  const [pillStyle, setPillStyle] = useState<React.CSSProperties>({});
  const containerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Map<Tab, HTMLButtonElement>>(new Map());
  const { theme } = useTheme();
  const isDark = theme === "dark";

  /* Measure the active tab and position the sliding pill */
  useIsomorphicLayoutEffect(() => {
    const el = tabRefs.current.get(active);
    const container = containerRef.current;
    if (!el || !container) return;

    const cRect = container.getBoundingClientRect();
    const tRect = el.getBoundingClientRect();

    setPillStyle({
      left: tRect.left - cRect.left,
      width: tRect.width,
      height: tRect.height,
    });
  }, [active]);

  const filtered = filterByTab(data, active);

  return (
    <>
      {/* ── Tab bar ── */}
      <div className="flex items-center justify-between mb-5">
        <h2 className={`text-[22px] font-bold leading-7 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>
          Mainboard IPOs
        </h2>

        <div
          ref={containerRef}
          className={`relative flex items-center gap-1 rounded-full p-1 ${
            isDark ? "" : "bg-slate-100"
          }`}
          style={isDark ? { 
            background: "linear-gradient(135deg, rgba(22,28,52,0.7), rgba(12,16,36,0.6))",
            border: "1px solid rgba(120,140,200,0.1)",
            boxShadow: "0 0 0 1px rgba(255,255,255,0.02) inset"
          } : undefined}
        >
          {/* Sliding pill indicator with modern glow effect */}
          <div
            className={`absolute top-1 rounded-full transition-all duration-300 ease-out ${
              isDark
                ? "bg-[rgba(108,159,255,0.1)] border border-[rgba(108,159,255,0.12)] shadow-[0_0_20px_rgba(108,159,255,0.12),0_4px_12px_rgba(0,0,0,0.2)]"
                : "bg-white shadow-[0_0_20px_rgba(59,130,246,0.3),0_4px_12px_rgba(0,0,0,0.08),0_0_0_1px_rgba(59,130,246,0.1)]"
            }`}
            style={pillStyle}
          />

          {tabs.map((tab) => (
            <button
              key={tab}
              ref={(el) => {
                if (el) tabRefs.current.set(tab, el);
              }}
              onClick={() => setActive(tab)}
              className={`relative z-10 cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200 ${
                active === tab
                  ? isDark ? "text-[#B4D0FF]" : "text-slate-900"
                  : isDark ? "text-[#6B7FA0] hover:text-[#8B9EC7]" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* ── IPO Cards Grid ── */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {filtered.map((ipo) => (
            <IPOCard key={ipo.id} data={ipo} />
          ))}
        </div>
      ) : (
        <div className={`flex items-center justify-center rounded-2xl border border-dashed py-16 ${
          isDark ? "border-[rgba(120,140,200,0.15)] bg-[rgba(18,24,50,0.5)] backdrop-blur-sm" : "border-slate-200 bg-white"
        }`}>
          <p className={`text-sm ${isDark ? "text-[#6B7FA0]" : "text-slate-400"}`}>
            No IPOs in this category yet.
          </p>
        </div>
      )}
    </>
  );
}
