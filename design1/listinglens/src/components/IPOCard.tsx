import Link from "next/link";
import { Bookmark } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

/* ── IPO Card types ── */
export interface IPOCardData {
  id: string;
  companyName: string;
  fullName: string;
  openDate: string;
  closeDate: string;
  listingDate: string;
  priceBand: string;
  issueSize: string;
  gmp: string;
  subscription: string;
  /** Keep old fields as optional aliases for backward-compat */
  ticker?: string;
  exchange?: string;
  sector?: string;
  expectedDate?: string;
  priceRange?: string;
  valuation?: string;
  status?: "upcoming" | "active" | "priced" | "pending" | "withdrawn";
  filingStatus?: string;
  updatedAgo?: string;
  initials?: string;
}

export default function IPOCard({ data }: { data: IPOCardData }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  /* Determine if GMP is positive for green styling */
  const gmpValue = parseFloat(data.gmp);
  const isGmpPositive = !isNaN(gmpValue) && gmpValue > 0;

  return (
    <div className="ipo-card p-5 sm:p-6 cursor-pointer">
      {/* ── Header: Company info + bookmark ── */}
      <div className="flex items-start justify-between mb-5">
        <div className="min-w-0">
          <h3
            className="text-[18px] sm:text-[20px] font-bold leading-tight tracking-tight truncate"
            style={{ color: "var(--slate-900)" }}
          >
            {data.companyName}
          </h3>
          <p
            className="text-[13px] sm:text-[14px] font-medium mt-0.5 truncate"
            style={{ color: "var(--slate-500)" }}
          >
            {data.fullName}
          </p>
        </div>
        <button
          className={`shrink-0 ml-3 w-9 h-9 flex items-center justify-center rounded-lg border transition-all duration-200 ${
            isDark
              ? "border-[rgba(120,140,200,0.12)] text-[#6B7FA0] hover:bg-[rgba(108,159,255,0.08)] hover:text-[#A5B4FC] hover:border-[rgba(108,159,255,0.2)] hover:shadow-[0_0_12px_rgba(108,159,255,0.08)]"
              : "border-slate-200 text-slate-400 hover:bg-slate-100"
          }`}
          aria-label="Bookmark"
          onClick={(e) => e.stopPropagation()}
        >
          <Bookmark size={18} />
        </button>
      </div>

      {/* ── Dates row: Open / Close / Listing ── */}
      <div
        className="grid grid-cols-3 gap-3 sm:gap-4 pb-5 mb-5 border-b"
        style={{ borderColor: isDark ? "rgba(120,140,200,0.1)" : "var(--slate-200)" }}
      >
        {[
          { label: "Open", value: data.openDate },
          { label: "Close", value: data.closeDate },
          { label: "Listing", value: data.listingDate },
        ].map((item) => (
          <div key={item.label}>
            <p
              className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-wide mb-1"
              style={{ color: "var(--success-text)" }}
            >
              {item.label}
            </p>
            <p
              className="text-[14px] sm:text-[16px] font-bold leading-snug"
              style={{ color: "var(--slate-900)" }}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* ── Metrics row: Price Band, Issue Size, GMP, Subscription ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-5">
        {/* Price Band */}
        <div>
          <p
            className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-wide mb-1"
            style={{ color: "var(--slate-400)" }}
          >
            Price Band
          </p>
          <p
            className="text-[14px] sm:text-[16px] font-bold"
            style={{ color: "var(--slate-900)" }}
          >
            {data.priceBand}
          </p>
        </div>

        {/* Issue Size */}
        <div>
          <p
            className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-wide mb-1"
            style={{ color: "var(--slate-400)" }}
          >
            Issue Size
          </p>
          <p
            className="text-[14px] sm:text-[16px] font-bold"
            style={{ color: "var(--slate-900)" }}
          >
            {data.issueSize}
          </p>
        </div>

        {/* GMP Badge */}
        <div
          className="rounded-xl px-4 py-2.5 flex flex-col items-center justify-center"
          style={{
            background: isGmpPositive
              ? (isDark ? "linear-gradient(135deg, rgba(16,70,40,0.3), rgba(6,78,59,0.2))" : "var(--success-bg)")
              : (isDark ? "rgba(22,28,52,0.5)" : "var(--slate-100)"),
            border: isGmpPositive
              ? `1px solid ${isDark ? "rgba(52,211,153,0.2)" : "var(--success-border)"}`
              : `1px solid ${isDark ? "rgba(120,140,200,0.1)" : "var(--slate-200)"}`,
            boxShadow: isDark && isGmpPositive ? "0 0 16px rgba(52,211,153,0.06)" : "none",
          }}
        >
          <p
            className="text-[10px] font-bold uppercase tracking-wider mb-0.5"
            style={{
              color: isGmpPositive ? "var(--success-text)" : "var(--slate-500)",
            }}
          >
            GMP
          </p>
          <p
            className="text-[18px] sm:text-[20px] font-bold leading-tight"
            style={{
              color: isGmpPositive ? "var(--success-text)" : "var(--slate-600)",
            }}
          >
            {data.gmp}
          </p>
        </div>

        {/* Subscription Badge */}
        <div
          className="rounded-xl px-4 py-2.5 flex flex-col items-center justify-center border"
          style={{
            borderColor: isDark ? "rgba(165,180,252,0.2)" : "var(--indigo-600)",
            background: isDark ? "linear-gradient(135deg, rgba(30,45,110,0.3), rgba(55,48,120,0.2))" : "var(--info-bg)",
            boxShadow: isDark ? "0 0 16px rgba(167,139,250,0.06)" : "none",
          }}
        >
          <p
            className="text-[10px] font-bold uppercase tracking-wider mb-0.5"
            style={{ color: "var(--indigo-600)" }}
          >
            Subscription
          </p>
          <p
            className="text-[18px] sm:text-[20px] font-bold leading-tight"
            style={{ color: "var(--slate-900)" }}
          >
            {data.subscription}
          </p>
        </div>
      </div>

      {/* ── Action buttons ── */}
      <div className="grid grid-cols-2 gap-3">
        <Link
          href={`/ipo/${data.id}`}
          className="btn-primary text-center text-[14px] font-semibold py-3 rounded-xl no-underline inline-block"
        >
          View Details →
        </Link>
        <button
          className="btn-secondary text-[14px] font-semibold py-3 rounded-xl"
          onClick={(e) => e.stopPropagation()}
        >
          Apply Now
        </button>
      </div>
    </div>
  );
}
