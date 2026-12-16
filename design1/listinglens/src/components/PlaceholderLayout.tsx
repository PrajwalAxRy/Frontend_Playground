"use client";

import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { useTheme } from "@/components/ThemeProvider";

interface PlaceholderPageProps {
  title: string;
  description: string;
  placeholder: string;
}

function PlaceholderLayout({ title, description, placeholder }: PlaceholderPageProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main
          className={`flex-1 overflow-y-auto p-8 ${isDark ? "bg-transparent" : ""}`}
          style={isDark ? undefined : { background: "var(--slate-50)" }}
        >
          <p
            className="text-[12px] font-bold uppercase tracking-[0.5px] mb-1"
            style={{ color: "var(--blue-600)", fontFamily: "var(--font-accent)" }}
          >
            IPO Intelligence
          </p>
          <h1
            className="text-[32px] font-bold leading-[39px]"
            style={{ color: "var(--slate-900)" }}
          >
            {title}
          </h1>
          <p className="text-[14px] leading-[21px] mt-2" style={{ color: "var(--slate-500)" }}>
            {description}
          </p>
          <div
            className={`mt-10 flex items-center justify-center h-[300px] rounded-[13px] border ${
              isDark ? "backdrop-blur-2xl" : ""
            }`}
            style={{
              borderColor: isDark ? "rgba(120,140,200,0.12)" : "var(--slate-200)",
              background: isDark
                ? "linear-gradient(160deg, rgba(22,30,60,0.7), rgba(12,16,36,0.65))"
                : "var(--white)",
              boxShadow: isDark
                ? "0 0 0 1px rgba(255,255,255,0.03) inset, 0 4px 24px rgba(0,0,0,0.25)"
                : "none",
            }}
          >
            <p className="text-[16px] font-medium" style={{ color: isDark ? "#6B7FA0" : "var(--slate-400)" }}>
              {placeholder}
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default PlaceholderLayout;
