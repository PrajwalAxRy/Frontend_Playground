/* ── Stat card data types and component ── */

import { useTheme } from "@/components/ThemeProvider";

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  icon: React.ReactNode;
}

function ArrowUpIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M6 10V2M6 2L2 6M6 2L10 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowDownIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path d="M6 2V10M6 10L2 6M6 10L10 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function StatCard({
  label,
  value,
  change,
  changeType = "neutral",
  icon,
}: StatCardProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const changeColorMap = {
    up: "text-[var(--success-text)]",
    down: "text-[var(--alert)]",
    neutral: "text-[var(--text-secondary)]",
  };

  return (
    <div className="stat-card flex items-start justify-between">
      <div className="flex flex-col gap-2">
        <p
          className="text-[12px] font-medium uppercase tracking-[0.5px]"
          style={{ color: "var(--slate-500)" }}
        >
          {label}
        </p>
        <p
          className="text-[28px] font-bold leading-[34px] tracking-[-0.5px]"
          style={{ color: "var(--slate-900)" }}
        >
          {value}
        </p>
        {change && (
          <div className={`flex items-center gap-1 text-[12px] font-medium ${changeColorMap[changeType]}`}>
            {changeType === "up" && <ArrowUpIcon />}
            {changeType === "down" && <ArrowDownIcon />}
            <span>{change}</span>
          </div>
        )}
      </div>
      <div
        className="flex items-center justify-center w-[44px] h-[44px] rounded-[12px]"
        style={{
          background: isDark
            ? "linear-gradient(135deg, rgba(108,159,255,0.12), rgba(167,139,250,0.1))"
            : "var(--info-bg)",
          color: isDark ? "#6C9FFF" : "var(--blue-600)",
          border: isDark ? "1px solid rgba(108,159,255,0.1)" : "none",
          boxShadow: isDark ? "0 0 16px rgba(108,159,255,0.08)" : "none",
        }}
      >
        {icon}
      </div>
    </div>
  );
}
