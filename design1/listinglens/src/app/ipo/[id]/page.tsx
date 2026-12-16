"use client";

import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { useTheme } from "@/components/ThemeProvider";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowLeft, Bookmark, Download, CircleCheck, CalendarDays, Landmark, BadgeIndianRupee } from "lucide-react";

type IPOStatus = "upcoming" | "active" | "closed";

interface IPODetail {
  id: string;
  companyName: string;
  legalName: string;
  status: IPOStatus;
  openDate: string;
  closeDate: string;
  listingDate: string;
  priceBand: string;
  issueSize: string;
  lotSize: string;
  faceValue: string;
  registrar: string;
  leadManager: string;
  exchange: string;
  gmp: string;
  subscription: string;
  about: string;
}

const ipoDetails: Record<string, IPODetail> = {
  "orion-tech": {
    id: "orion-tech",
    companyName: "ORION TECH",
    legalName: "Orion Technologies Pvt Ltd",
    status: "active",
    openDate: "Apr 10, 2026",
    closeDate: "Apr 14, 2026",
    listingDate: "Apr 20, 2026",
    priceBand: "₹510 - ₹530",
    issueSize: "₹3,000 Cr",
    lotSize: "28 Shares",
    faceValue: "₹10",
    registrar: "Link Intime India Pvt Ltd",
    leadManager: "ICICI Securities, Axis Capital",
    exchange: "NSE, BSE",
    gmp: "+30%",
    subscription: "12.0x",
    about:
      "Orion Technologies is a cloud and AI infrastructure company building enterprise-grade data platforms for finance, healthcare, and logistics clients across India and Southeast Asia.",
  },
  "datacore-ai": {
    id: "datacore-ai",
    companyName: "DATACORE AI",
    legalName: "DataCore Artificial Intelligence Ltd",
    status: "upcoming",
    openDate: "Apr 15, 2026",
    closeDate: "Apr 18, 2026",
    listingDate: "Apr 25, 2026",
    priceBand: "₹380 - ₹440",
    issueSize: "₹1,200 Cr",
    lotSize: "34 Shares",
    faceValue: "₹10",
    registrar: "KFin Technologies Ltd",
    leadManager: "Kotak Mahindra Capital",
    exchange: "NSE",
    gmp: "+22%",
    subscription: "8.5x",
    about:
      "DataCore AI delivers custom machine learning and automation solutions for large enterprises, with a focus on model operations, compliance, and decision intelligence.",
  },
  "novabio-health": {
    id: "novabio-health",
    companyName: "NOVABIO HEALTH",
    legalName: "NovaBio Health Sciences Pvt Ltd",
    status: "active",
    openDate: "Apr 2, 2026",
    closeDate: "Apr 5, 2026",
    listingDate: "Apr 12, 2026",
    priceBand: "₹220 - ₹260",
    issueSize: "₹4,500 Cr",
    lotSize: "52 Shares",
    faceValue: "₹10",
    registrar: "Bigshare Services Pvt Ltd",
    leadManager: "SBI Capital Markets",
    exchange: "NSE, BSE",
    gmp: "+15%",
    subscription: "5.2x",
    about:
      "NovaBio Health Sciences develops specialty therapeutics and diagnostics with a portfolio focused on oncology, immunology, and precision medicine.",
  },
};

const fallbackIpo: IPODetail = {
  id: "default",
  companyName: "IPO DETAILS",
  legalName: "IPO filing information",
  status: "upcoming",
  openDate: "TBA",
  closeDate: "TBA",
  listingDate: "TBA",
  priceBand: "TBA",
  issueSize: "TBA",
  lotSize: "TBA",
  faceValue: "TBA",
  registrar: "TBA",
  leadManager: "TBA",
  exchange: "TBA",
  gmp: "-",
  subscription: "-",
  about: "Detailed filing and valuation data will be published shortly.",
};

const issueDetailsRows = [
  { label: "Issue Size", value: "850 Cr" },
  { label: "Fresh Issue", value: "60%" },
  { label: "Offer for Sale", value: "40%" },
  { label: "Face Value", value: "₹10 per share" },
  { label: "Issue Price Band", value: "₹450 - ₹480" },
];

const valuationRows = [
  { label: "Market Cap (Rs. Cr)", value: "4,080" },
  { label: "EPS*", value: "12.50" },
  { label: "PE*", value: "38.4" },
  { label: "EV/EBITDA", value: "28.6" },
  { label: "Enterprise Value (Rs. Cr)", value: "3,920 Cr" },
];

const objectRows = [
  { label: "Expansion of cloud infrastructure", value: "280.00" },
  { label: "Research and development", value: "150.00" },
  { label: "Working capital requirements", value: "120.00" },
  { label: "General corporate purposes", value: "50.00" },
];

const particularsRows = [
  { category: "Promoter Group", preOffer: "65.20%", postOffer: "52.16%" },
  { category: "Public", preOffer: "34.80%", postOffer: "47.84%" },
];

const shareReservationRows = [
  { category: "Total Offered Shares", offeredPct: "100%", offeredShares: "5,748,333" },
  { category: "Retail (Min)", offeredPct: "-", offeredShares: "-" },
  { category: "S-HNI (Max)", offeredPct: "50%", offeredShares: "88,54,166" },
  { category: "B-HNI (Max)", offeredPct: "-", offeredShares: "-" },
  { category: "Retail", offeredPct: "35%", offeredShares: "61,97,917" },
];

const applicationRows = [
  { category: "Retail (Min)", application: "1", lots: "30", amount: "₹4,400" },
  { category: "Retail (Max)", application: "13", lots: "390", amount: "₹1,67,200" },
  { category: "S-HNI (Min)", application: "13", lots: "420", amount: "₹2,21,400" },
  { category: "S-HNI (Max)", application: "69", lots: "2,070", amount: "₹9,93,600" },
  { category: "B-HNI (Min)", application: "70", lots: "2,100", amount: "₹10,08,000" },
];

function getStatusPill(status: IPOStatus) {
  if (status === "active") return "pill pill-success";
  if (status === "closed") return "pill pill-neutral";
  return "pill pill-info";
}

function getStatusLabel(status: IPOStatus) {
  if (status === "active") return "Open";
  if (status === "closed") return "Closed";
  return "Upcoming";
}

function parseNumber(value: string) {
  const numeric = value.replace(/[^\d]/g, "");
  return Number.parseInt(numeric, 10) || 0;
}

function parseUpperBand(priceBand: string) {
  const matches = priceBand.match(/\d+/g);
  if (!matches || matches.length === 0) return 0;
  return Number.parseInt(matches[matches.length - 1], 10) || 0;
}

function formatRupees(value: number) {
  return `₹${value.toLocaleString("en-IN")}`;
}

export default function IPODetailPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const params = useParams<{ id?: string | string[] }>();

  const rawId = params?.id;
  const idValue = Array.isArray(rawId) ? rawId[0] : rawId;
  const ipo = (idValue && ipoDetails[idValue]) || fallbackIpo;

  const isPositiveGmp = ipo.gmp.startsWith("+");
  const lotSizeValue = useMemo(() => parseNumber(ipo.lotSize), [ipo.lotSize]);
  const pricePerShare = useMemo(() => parseUpperBand(ipo.priceBand), [ipo.priceBand]);
  const [lotsInput, setLotsInput] = useState("1");

  const lotCount = Math.max(1, Number.parseInt(lotsInput || "1", 10) || 1);
  const shares = lotCount * lotSizeValue;
  const totalInvestment = shares * pricePerShare;

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <main className={`flex-1 overflow-y-auto px-8 py-6 ${isDark ? "bg-transparent" : "bg-slate-50"}`}>
          <div className="flex items-center justify-between mb-4">
            <Link
              href="/"
              className={`inline-flex items-center gap-2 text-[13px] font-semibold ${
                isDark ? "text-[#8BB4FF] hover:text-[#A5C4FF]" : "text-blue-600"
              }`}
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>

            <button className="btn-secondary inline-flex items-center gap-2 px-4 py-2.5">
              <Bookmark size={16} />
              Save IPO
            </button>
          </div>

          <section className="mb-6">
            <p
              className="text-[12px] font-bold uppercase tracking-[0.5px]"
              style={{ color: "var(--blue-600)", fontFamily: "var(--font-accent)" }}
            >
              IPO Intelligence
            </p>

            <div className="flex flex-wrap items-end justify-between gap-4 mt-1">
              <div>
                <h1 className={`text-[32px] font-bold leading-9.75 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>
                  {ipo.companyName}
                </h1>
                <p className={`text-[14px] leading-5.25 mt-1 ${isDark ? "text-[#8FA2C7]" : "text-slate-500"}`}>
                  {ipo.legalName}
                </p>
              </div>

              <span className={getStatusPill(ipo.status)}>{getStatusLabel(ipo.status)}</span>
            </div>
          </section>

          <section className="grid grid-cols-12 gap-5">
            <div className="col-span-8 space-y-5">
              <div
                className={`rounded-[13px] border p-5 sm:p-6 ${
                  isDark
                    ? "border-[rgba(120,140,200,0.12)] bg-linear-to-br from-[rgba(22,30,60,0.7)] to-[rgba(12,16,36,0.65)] backdrop-blur-2xl"
                    : "border-slate-200 bg-white"
                }`}
                style={
                  isDark
                    ? { boxShadow: "0 0 0 1px rgba(255,255,255,0.03) inset, 0 4px 24px rgba(0,0,0,0.25)" }
                    : undefined
                }
              >
                <h2 className={`text-[22px] font-bold leading-7 mb-5 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>
                  Key Details
                </h2>

                <div className="grid grid-cols-3 gap-4 pb-5 mb-5 border-b" style={{ borderColor: isDark ? "rgba(120,140,200,0.12)" : "var(--slate-200)" }}>
                  {[
                    { label: "Open Date", value: ipo.openDate, icon: <CalendarDays size={16} /> },
                    { label: "Close Date", value: ipo.closeDate, icon: <CalendarDays size={16} /> },
                    { label: "Listing Date", value: ipo.listingDate, icon: <CircleCheck size={16} /> },
                  ].map((item) => (
                    <div key={item.label}>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.12px] mb-1 inline-flex items-center gap-1.5" style={{ color: "var(--success-text)" }}>
                        {item.icon}
                        {item.label}
                      </p>
                      <p className={`text-[16px] font-bold ${isDark ? "text-[#E2EAFF]" : "text-slate-900"}`}>{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: "Price Band", value: ipo.priceBand },
                    { label: "Issue Size", value: ipo.issueSize },
                    { label: "Lot Size", value: ipo.lotSize },
                    { label: "Face Value", value: ipo.faceValue },
                  ].map((item) => (
                    <div key={item.label}>
                      <p className={`text-[12px] font-semibold uppercase tracking-[0.12px] mb-1 ${isDark ? "text-[#7A8CB0]" : "text-slate-400"}`}>
                        {item.label}
                      </p>
                      <p className={`text-[16px] font-bold ${isDark ? "text-[#E2EAFF]" : "text-slate-900"}`}>{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`rounded-[13px] border p-5 sm:p-6 ${
                  isDark
                    ? "border-[rgba(120,140,200,0.12)] bg-linear-to-br from-[rgba(22,30,60,0.7)] to-[rgba(12,16,36,0.65)] backdrop-blur-2xl"
                    : "border-slate-200 bg-white"
                }`}
                style={
                  isDark
                    ? { boxShadow: "0 0 0 1px rgba(255,255,255,0.03) inset, 0 4px 24px rgba(0,0,0,0.25)" }
                    : undefined
                }
              >
                <h2 className={`text-[22px] font-bold leading-7 mb-3 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>
                  Company Overview
                </h2>
                <p className={`text-[14px] leading-5.25 ${isDark ? "text-[#A5B4D6]" : "text-slate-600"}`}>{ipo.about}</p>

                <div className="grid grid-cols-2 gap-4 mt-5">
                  <div className={`rounded-[10px] border px-4 py-3 ${isDark ? "border-[rgba(120,140,200,0.12)]" : "border-slate-200"}`}>
                    <p className={`text-[12px] font-semibold uppercase tracking-[0.12px] mb-1 ${isDark ? "text-[#7A8CB0]" : "text-slate-400"}`}>Registrar</p>
                    <p className={`text-[14px] font-semibold ${isDark ? "text-[#DFE8FF]" : "text-slate-900"}`}>{ipo.registrar}</p>
                  </div>
                  <div className={`rounded-[10px] border px-4 py-3 ${isDark ? "border-[rgba(120,140,200,0.12)]" : "border-slate-200"}`}>
                    <p className={`text-[12px] font-semibold uppercase tracking-[0.12px] mb-1 ${isDark ? "text-[#7A8CB0]" : "text-slate-400"}`}>Lead Manager</p>
                    <p className={`text-[14px] font-semibold ${isDark ? "text-[#DFE8FF]" : "text-slate-900"}`}>{ipo.leadManager}</p>
                  </div>
                  <div className={`rounded-[10px] border px-4 py-3 ${isDark ? "border-[rgba(120,140,200,0.12)]" : "border-slate-200"}`}>
                    <p className={`text-[12px] font-semibold uppercase tracking-[0.12px] mb-1 ${isDark ? "text-[#7A8CB0]" : "text-slate-400"}`}>Exchange</p>
                    <p className={`text-[14px] font-semibold ${isDark ? "text-[#DFE8FF]" : "text-slate-900"}`}>{ipo.exchange}</p>
                  </div>
                  <div className={`rounded-[10px] border px-4 py-3 ${isDark ? "border-[rgba(120,140,200,0.12)]" : "border-slate-200"}`}>
                    <p className={`text-[12px] font-semibold uppercase tracking-[0.12px] mb-1 ${isDark ? "text-[#7A8CB0]" : "text-slate-400"}`}>Issue Type</p>
                    <p className={`text-[14px] font-semibold ${isDark ? "text-[#DFE8FF]" : "text-slate-900"}`}>Book Built Issue</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-4 space-y-5">
              <div className={`rounded-[13px] border p-5 ${isDark ? "border-[rgba(120,140,200,0.12)] bg-[rgba(15,25,50,0.55)]" : "border-slate-200 bg-white"}`}>
                <h3 className={`text-[16px] font-semibold mb-4 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>Live Metrics</h3>

                <div
                  className="rounded-xl px-4 py-3 mb-3"
                  style={{
                    background: isPositiveGmp ? "var(--success-bg)" : "var(--slate-100)",
                    border: `1px solid ${isPositiveGmp ? "var(--success-border)" : "var(--slate-200)"}`,
                  }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.117px] mb-1" style={{ color: isPositiveGmp ? "var(--success-text)" : "var(--slate-500)" }}>
                    GMP
                  </p>
                  <p className="text-[22px] font-bold leading-6" style={{ color: isPositiveGmp ? "var(--success-text)" : "var(--slate-600)" }}>
                    {ipo.gmp}
                  </p>
                </div>

                <div className="rounded-xl px-4 py-3 mb-4" style={{ background: "var(--info-bg)", border: "1px solid var(--info-border)" }}>
                  <p className="text-[10px] font-bold uppercase tracking-[0.117px] mb-1" style={{ color: "var(--indigo-600)" }}>
                    Subscription
                  </p>
                  <p className="text-[22px] font-bold leading-6" style={{ color: "var(--slate-900)" }}>
                    {ipo.subscription}
                  </p>
                </div>

                <button className="btn-primary w-full inline-flex items-center justify-center gap-2 py-3">
                  <Landmark size={16} />
                  Apply for IPO
                </button>
              </div>

              <div className={`rounded-[13px] border p-5 ${isDark ? "border-[rgba(120,140,200,0.12)] bg-[rgba(15,25,50,0.55)]" : "border-slate-200 bg-white"}`}>
                <h3 className={`text-[16px] font-semibold mb-4 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>Quick Actions</h3>
                <div className="space-y-3">
                  <button className="btn-secondary w-full inline-flex items-center justify-center gap-2 py-2.5">
                    <Download size={16} />
                    Download RHP
                  </button>
                  <button className="btn-secondary w-full inline-flex items-center justify-center gap-2 py-2.5">
                    <BadgeIndianRupee size={16} />
                    Price Alerts
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-12 gap-5 mt-5">
            <div className="col-span-8 space-y-5">
              <div
                className={`rounded-[13px] border p-5 sm:p-6 ${
                  isDark
                    ? "border-[rgba(120,140,200,0.12)] bg-linear-to-br from-[rgba(22,30,60,0.7)] to-[rgba(12,16,36,0.65)] backdrop-blur-2xl"
                    : "border-slate-200 bg-white"
                }`}
                style={
                  isDark
                    ? { boxShadow: "0 0 0 1px rgba(255,255,255,0.03) inset, 0 4px 24px rgba(0,0,0,0.25)" }
                    : undefined
                }
              >
                <h2 className={`text-[22px] font-bold leading-7 mb-5 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>
                  Financial Snapshot
                </h2>

                <div className={`rounded-[10px] border overflow-hidden ${isDark ? "border-[rgba(120,140,200,0.12)]" : "border-slate-200"}`}>
                  <div className={`grid grid-cols-4 px-4 py-3 border-b text-[12px] font-semibold uppercase tracking-[0.12px] ${isDark ? "border-[rgba(120,140,200,0.12)] text-[#8FA2C7]" : "border-slate-200 text-slate-400"}`}>
                    <p>Period</p>
                    <p>Revenue</p>
                    <p>EBITDA</p>
                    <p>PAT</p>
                  </div>
                  {[
                    ["FY 2023", "₹1,482 Cr", "₹312 Cr", "₹188 Cr"],
                    ["FY 2024", "₹1,896 Cr", "₹408 Cr", "₹246 Cr"],
                    ["FY 2025", "₹2,241 Cr", "₹486 Cr", "₹302 Cr"],
                  ].map((row) => (
                    <div
                      key={row[0]}
                      className={`grid grid-cols-4 px-4 py-3 text-[14px] leading-5.25 border-b last:border-b-0 ${
                        isDark
                          ? "border-[rgba(120,140,200,0.08)] text-[#D9E6FF]"
                          : "border-slate-200 text-slate-700"
                      }`}
                    >
                      <p className="font-semibold">{row[0]}</p>
                      <p>{row[1]}</p>
                      <p>{row[2]}</p>
                      <p>{row[3]}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`rounded-[13px] border p-5 sm:p-6 ${
                  isDark
                    ? "border-[rgba(120,140,200,0.12)] bg-linear-to-br from-[rgba(22,30,60,0.7)] to-[rgba(12,16,36,0.65)] backdrop-blur-2xl"
                    : "border-slate-200 bg-white"
                }`}
                style={
                  isDark
                    ? { boxShadow: "0 0 0 1px rgba(255,255,255,0.03) inset, 0 4px 24px rgba(0,0,0,0.25)" }
                    : undefined
                }
              >
                <h2 className={`text-[22px] font-bold leading-7 mb-4 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>
                  Objects of the Issue
                </h2>
                <div className="space-y-3">
                  {[
                    "Capital expenditure for new manufacturing and technology expansion.",
                    "Debt repayment and working capital support.",
                    "General corporate purposes including product development.",
                  ].map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full" style={{ background: "var(--info-bg)", color: "var(--indigo-600)" }}>
                        <CircleCheck size={12} />
                      </span>
                      <p className={`text-[14px] leading-5.25 ${isDark ? "text-[#C4D5F5]" : "text-slate-600"}`}>{point}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-span-4 space-y-5">
              <div className={`rounded-[13px] border p-5 ${isDark ? "border-[rgba(120,140,200,0.12)] bg-[rgba(15,25,50,0.55)]" : "border-slate-200 bg-white"}`}>
                <h3 className={`text-[16px] font-semibold mb-4 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>IPO Timeline</h3>
                <div className="space-y-3">
                  {[
                    ["Issue Opens", ipo.openDate],
                    ["Issue Closes", ipo.closeDate],
                    ["Allotment", "Apr 17, 2026"],
                    ["Refunds", "Apr 18, 2026"],
                    ["Listing", ipo.listingDate],
                  ].map((item, index) => (
                    <div key={item[0]} className="flex items-start gap-3">
                      <div className="flex flex-col items-center">
                        <span className="w-2.5 h-2.5 rounded-full mt-1" style={{ background: index < 2 ? "var(--blue-600)" : "var(--slate-300)" }} />
                        {index < 4 && <span className="w-px h-7 mt-1" style={{ background: isDark ? "rgba(120,140,200,0.2)" : "var(--slate-200)" }} />}
                      </div>
                      <div>
                        <p className={`text-[13px] font-semibold ${isDark ? "text-[#E2EAFF]" : "text-slate-900"}`}>{item[0]}</p>
                        <p className={`text-[12px] ${isDark ? "text-[#8FA2C7]" : "text-slate-500"}`}>{item[1]}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`rounded-[13px] border p-5 ${isDark ? "border-[rgba(120,140,200,0.12)] bg-[rgba(15,25,50,0.55)]" : "border-slate-200 bg-white"}`}>
                <h3 className={`text-[16px] font-semibold mb-4 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>Issue Checklist</h3>
                <div className="space-y-3">
                  {[
                    "Demat account verified",
                    "UPI mandate enabled",
                    "Bid quantity and lot size reviewed",
                    "RHP and risk factors reviewed",
                  ].map((item) => (
                    <label key={item} className="flex items-start gap-3 cursor-pointer">
                      <input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300" defaultChecked={item === "Demat account verified"} />
                      <span className={`text-[13px] leading-5 ${isDark ? "text-[#C4D5F5]" : "text-slate-600"}`}>{item}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="mt-6 grid grid-cols-12 gap-6 pb-6">
            <div className="col-span-12 xl:col-span-9 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className={`rounded-xl border p-6 ${isDark ? "border-[rgba(120,140,200,0.14)] bg-[rgba(15,25,50,0.55)]" : "border-slate-200 bg-white"}`}>
              <div className="flex items-center gap-2.5 mb-5">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                <h3 className={`text-[18px] font-semibold leading-6 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>Issue Details</h3>
              </div>
              <div className={`divide-y ${isDark ? "divide-[rgba(120,140,200,0.14)]" : "divide-slate-200"}`}>
                {issueDetailsRows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                    <p className={`text-[13px] ${isDark ? "text-[#9DB0D8]" : "text-gray-500"}`}>{row.label}</p>
                    <p className={`text-[14px] font-semibold ${isDark ? "text-[#DFE8FF]" : "text-slate-900"}`}>{row.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={`rounded-xl border p-6 ${isDark ? "border-[rgba(120,140,200,0.14)] bg-[rgba(15,25,50,0.55)]" : "border-slate-200 bg-white"}`}>
              <div className="flex items-center gap-2.5 mb-5">
                <span className="h-2.5 w-2.5 rounded-full bg-purple-500" />
                <h3 className={`text-[18px] font-semibold leading-6 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>Valuation (Upper Band)</h3>
              </div>
              <div className={`divide-y ${isDark ? "divide-[rgba(120,140,200,0.14)]" : "divide-slate-200"}`}>
                {valuationRows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                    <p className={`text-[13px] ${isDark ? "text-[#9DB0D8]" : "text-gray-500"}`}>{row.label}</p>
                    <p className={`text-[14px] font-semibold ${isDark ? "text-[#DFE8FF]" : "text-slate-900"}`}>{row.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={`rounded-xl border p-6 ${isDark ? "border-[rgba(120,140,200,0.14)] bg-[rgba(15,25,50,0.55)]" : "border-slate-200 bg-white"}`}>
              <div className="flex items-center gap-2.5 mb-5">
                <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                <h3 className={`text-[18px] font-semibold leading-6 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>Objects of the Issue - Amount (₹ Cr)</h3>
              </div>
              <div className={`divide-y ${isDark ? "divide-[rgba(120,140,200,0.14)]" : "divide-slate-200"}`}>
                {objectRows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                    <p className={`text-[13px] ${isDark ? "text-[#9DB0D8]" : "text-gray-500"}`}>{row.label}</p>
                    <p className={`text-[14px] font-semibold ${isDark ? "text-[#DFE8FF]" : "text-slate-900"}`}>{row.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className={`rounded-xl border p-6 ${isDark ? "border-[rgba(120,140,200,0.14)] bg-[rgba(15,25,50,0.55)]" : "border-slate-200 bg-white"}`}>
              <div className="flex items-center gap-2.5 mb-5">
                <span className="h-2.5 w-2.5 rounded-full bg-teal-500" />
                <h3 className={`text-[18px] font-semibold leading-6 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>Particulars</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className={`border-b ${isDark ? "border-[rgba(120,140,200,0.14)]" : "border-slate-200"}`}>
                      <th className={`text-left text-[12px] font-semibold pb-3 ${isDark ? "text-[#9DB0D8]" : "text-gray-500"}`}>Category</th>
                      <th className={`text-right text-[12px] font-semibold pb-3 ${isDark ? "text-[#9DB0D8]" : "text-gray-500"}`}>Pre-Offer</th>
                      <th className={`text-right text-[12px] font-semibold pb-3 ${isDark ? "text-[#9DB0D8]" : "text-gray-500"}`}>Post-Offer</th>
                    </tr>
                  </thead>
                  <tbody>
                    {particularsRows.map((row) => (
                      <tr key={row.category} className={`border-b last:border-b-0 ${isDark ? "border-[rgba(120,140,200,0.08)]" : "border-slate-200"}`}>
                        <td className={`py-3 text-[13px] ${isDark ? "text-[#D9E6FF]" : "text-slate-700"}`}>{row.category}</td>
                        <td className={`py-3 text-right text-[14px] font-semibold ${isDark ? "text-[#DFE8FF]" : "text-slate-900"}`}>{row.preOffer}</td>
                        <td className={`py-3 text-right text-[14px] font-semibold ${isDark ? "text-[#DFE8FF]" : "text-slate-900"}`}>{row.postOffer}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className={`rounded-xl border p-6 ${isDark ? "border-[rgba(120,140,200,0.14)] bg-[rgba(15,25,50,0.55)]" : "border-slate-200 bg-white"}`}>
              <div className="flex items-center gap-2.5 mb-5">
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
                <h3 className={`text-[18px] font-semibold leading-6 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>Share Reservation</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className={`border-b ${isDark ? "border-[rgba(120,140,200,0.14)]" : "border-slate-200"}`}>
                      <th className={`text-left text-[12px] font-semibold pb-3 ${isDark ? "text-[#9DB0D8]" : "text-gray-500"}`}>Investor Category</th>
                      <th className={`text-right text-[12px] font-semibold pb-3 ${isDark ? "text-[#9DB0D8]" : "text-gray-500"}`}>Shares Offered (%)</th>
                      <th className={`text-right text-[12px] font-semibold pb-3 ${isDark ? "text-[#9DB0D8]" : "text-gray-500"}`}>Shares Offered</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shareReservationRows.map((row) => (
                      <tr key={row.category} className={`border-b last:border-b-0 ${isDark ? "border-[rgba(120,140,200,0.08)]" : "border-slate-200"}`}>
                        <td className={`py-3 text-[13px] ${isDark ? "text-[#D9E6FF]" : "text-slate-700"}`}>{row.category}</td>
                        <td className={`py-3 text-right text-[14px] font-semibold ${isDark ? "text-[#DFE8FF]" : "text-slate-900"}`}>{row.offeredPct}</td>
                        <td className={`py-3 text-right text-[14px] font-semibold ${isDark ? "text-[#DFE8FF]" : "text-slate-900"}`}>{row.offeredShares}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className={`rounded-xl border p-6 ${isDark ? "border-[rgba(120,140,200,0.14)] bg-[rgba(15,25,50,0.55)]" : "border-slate-200 bg-white"}`}>
              <div className="flex items-center gap-2.5 mb-5">
                <span className="h-2.5 w-2.5 rounded-full bg-pink-500" />
                <h3 className={`text-[18px] font-semibold leading-6 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>Application Details</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className={`border-b ${isDark ? "border-[rgba(120,140,200,0.14)]" : "border-slate-200"}`}>
                      <th className={`text-left text-[12px] font-semibold pb-3 ${isDark ? "text-[#9DB0D8]" : "text-gray-500"}`}>Investor Category</th>
                      <th className={`text-right text-[12px] font-semibold pb-3 ${isDark ? "text-[#9DB0D8]" : "text-gray-500"}`}>Application</th>
                      <th className={`text-right text-[12px] font-semibold pb-3 ${isDark ? "text-[#9DB0D8]" : "text-gray-500"}`}>Lots</th>
                      <th className={`text-right text-[12px] font-semibold pb-3 ${isDark ? "text-[#9DB0D8]" : "text-gray-500"}`}>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {applicationRows.map((row) => (
                      <tr key={row.category} className={`border-b last:border-b-0 ${isDark ? "border-[rgba(120,140,200,0.08)]" : "border-slate-200"}`}>
                        <td className={`py-3 text-[13px] ${isDark ? "text-[#D9E6FF]" : "text-slate-700"}`}>{row.category}</td>
                        <td className={`py-3 text-right text-[14px] font-semibold ${isDark ? "text-[#DFE8FF]" : "text-slate-900"}`}>{row.application}</td>
                        <td className={`py-3 text-right text-[14px] font-semibold ${isDark ? "text-[#DFE8FF]" : "text-slate-900"}`}>{row.lots}</td>
                        <td className={`py-3 text-right text-[14px] font-semibold ${isDark ? "text-[#DFE8FF]" : "text-slate-900"}`}>{row.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            </div>

            <div className="col-span-12 xl:col-span-3">
              <div
                className={`rounded-[13px] border p-5 ${
                  isDark ? "border-[rgba(120,140,200,0.14)] bg-[rgba(15,25,50,0.55)]" : "border-blue-200 bg-(--info-bg)"
                }`}
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <span
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg"
                    style={{ background: "rgba(33,101,255,0.12)", color: "var(--blue-600)" }}
                  >
                    <BadgeIndianRupee size={18} />
                  </span>
                  <h3 className={`text-[18px] font-semibold leading-6 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>Investment Calculator</h3>
                </div>

                <div className="mb-4">
                  <label className={`block text-[13px] font-medium mb-2 ${isDark ? "text-[#C4D5F5]" : "text-slate-600"}`} htmlFor="lot-count">
                    Number of Lots
                  </label>
                  <input
                    id="lot-count"
                    inputMode="numeric"
                    value={lotsInput}
                    onChange={(event) => {
                      const digits = event.target.value.replace(/[^\d]/g, "");
                      setLotsInput(digits);
                    }}
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-[20px] font-semibold outline-none ${
                      isDark
                        ? "border-[rgba(120,140,200,0.2)] bg-[rgba(255,255,255,0.04)] text-[#EDF2FF]"
                        : "border-slate-200 bg-white text-slate-900"
                    }`}
                  />
                </div>

                <div className={`border-t border-b py-4 space-y-2.5 ${isDark ? "border-[rgba(120,140,200,0.2)]" : "border-blue-200"}`}>
                  <div className="flex items-center justify-between">
                    <p className={`text-[13px] ${isDark ? "text-[#A5B4D6]" : "text-slate-600"}`}>Shares</p>
                    <p className={`text-[13px] font-semibold ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>{shares.toLocaleString("en-IN")}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className={`text-[13px] ${isDark ? "text-[#A5B4D6]" : "text-slate-600"}`}>Price per Share</p>
                    <p className={`text-[13px] font-semibold ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>{formatRupees(pricePerShare)}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className={`text-[13px] ${isDark ? "text-[#A5B4D6]" : "text-slate-600"}`}>Lot Size</p>
                    <p className={`text-[13px] font-semibold ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>{lotSizeValue.toLocaleString("en-IN")}</p>
                  </div>
                </div>

                <div className="pt-4">
                  <div className="flex items-end justify-between gap-4">
                    <p className={`text-[14px] font-semibold ${isDark ? "text-[#C4D5F5]" : "text-slate-700"}`}>Total Investment</p>
                    <p className="text-[24px] font-bold leading-none" style={{ color: "var(--blue-600)" }}>
                      {formatRupees(totalInvestment)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
