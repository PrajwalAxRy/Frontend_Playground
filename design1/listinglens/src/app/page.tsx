"use client";

import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import StatCard from "@/components/StatCard";
import { type IPOCardData } from "@/components/IPOCard";
import IPOTabs from "@/components/IPOTabs";
import AskAICard from "@/components/AskAICard";
import Link from "next/link";
import { ArrowRight, TrendingUp, Clock, Star, Bell, Sparkles, BrainCircuit } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

/* ── Sample IPO data matching reference ── */
const sampleIPOs: IPOCardData[] = [
  {
    id: "orion-tech",
    companyName: "ORION TECH",
    fullName: "Orion Technologies Pvt Ltd",
    openDate: "Apr 10, 2026",
    closeDate: "Apr 14, 2026",
    listingDate: "Apr 20, 2026",
    priceBand: "₹510 - ₹530",
    issueSize: "₹3,000 Cr",
    gmp: "+30%",
    subscription: "12.0x",
    status: "active",
  },
  {
    id: "datacore-ai",
    companyName: "DATACORE AI",
    fullName: "DataCore Artificial Intelligence Ltd",
    openDate: "Apr 15, 2026",
    closeDate: "Apr 18, 2026",
    listingDate: "Apr 25, 2026",
    priceBand: "₹380 - ₹440",
    issueSize: "₹1,200 Cr",
    gmp: "+22%",
    subscription: "8.5x",
    status: "upcoming",
  },
  {
    id: "novabio-health",
    companyName: "NOVABIO HEALTH",
    fullName: "NovaBio Health Sciences Pvt Ltd",
    openDate: "Apr 2, 2026",
    closeDate: "Apr 5, 2026",
    listingDate: "Apr 12, 2026",
    priceBand: "₹220 - ₹260",
    issueSize: "₹4,500 Cr",
    gmp: "+15%",
    subscription: "5.2x",
    status: "active",
  },
  {
    id: "cloudreach",
    companyName: "CLOUDREACH",
    fullName: "CloudReach Infrastructure Ltd",
    openDate: "Apr 22, 2026",
    closeDate: "Apr 25, 2026",
    listingDate: "May 2, 2026",
    priceBand: "₹300 - ₹350",
    issueSize: "₹8,200 Cr",
    gmp: "+8%",
    subscription: "3.1x",
    status: "upcoming",
  },
  {
    id: "greensolar",
    companyName: "GREEN SOLAR",
    fullName: "GreenSolar Energy Inc",
    openDate: "Mar 30, 2026",
    closeDate: "Apr 2, 2026",
    listingDate: "Apr 9, 2026",
    priceBand: "₹180 - ₹220",
    issueSize: "₹3,100 Cr",
    gmp: "+45%",
    subscription: "18.7x",
    status: "active",
  },
  {
    id: "quantumpay",
    companyName: "QUANTUMPAY",
    fullName: "QuantumPay Financial Services Ltd",
    openDate: "May 10, 2026",
    closeDate: "May 14, 2026",
    listingDate: "May 21, 2026",
    priceBand: "₹420 - ₹480",
    issueSize: "₹15,000 Cr",
    gmp: "-5%",
    subscription: "1.2x",
    status: "pending",
  },
];

/* ── Recent activity data ── */
const recentActivity = [
  {
    id: 1,
    text: "Stripe Labs S-1 filing updated with new financials",
    time: "2 hours ago",
    type: "FILING",
    typeColor: "pill-info",
  },
  {
    id: 2,
    text: "DataCore AI announced pricing range adjustment",
    time: "5 hours ago",
    type: "UPDATE",
    typeColor: "pill-success",
  },
  {
    id: 3,
    text: "NovaBio Health IPO date moved to April 2026",
    time: "1 day ago",
    type: "ALERT",
    typeColor: "pill-alert",
  },
  {
    id: 4,
    text: "CloudReach added to your watchlist",
    time: "3 days ago",
    type: "WATCHLIST",
    typeColor: "pill-neutral",
  },
];

export default function DashboardPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <Header />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className={`flex-1 overflow-y-auto px-8 py-6 ${isDark ? "bg-transparent" : "bg-slate-50"}`}>
          {/* ── AI Chat Portal Card ── */}
          <AskAICard />

          {/* ── Hero / Welcome Section ── */}
          <section className="mb-8">
            <div className="flex items-start justify-between mb-1">
              <div>
                <h1 className={`text-[32px] font-bold leading-10 ${
                  isDark ? "text-[#EDF2FF]" : "text-slate-900"
                }`}>
                  Welcome back, John
                </h1>
                <p className={`text-sm leading-[21px] mt-1 ${
                  isDark ? "text-[#6B7FA0]" : "text-slate-500"
                }`}>
                  Track upcoming IPOs, analyze filings, and discover investment opportunities.
                </p>
              </div>
              <button className="btn-primary shrink-0">+ Add to Watchlist</button>
            </div>
          </section>

          {/* ── Stat Cards ── */}
          <section className="grid grid-cols-4 gap-5 mb-8">
            <StatCard
              label="Total IPOs"
              value="247"
              change="+12% from last month"
              changeType="up"
              icon={<TrendingUp size={22} />}
            />
            <StatCard
              label="Upcoming"
              value="18"
              change="Next 30 days"
              changeType="neutral"
              icon={<Clock size={22} />}
            />
            <StatCard
              label="Watchlist"
              value="34"
              change="Companies tracked"
              changeType="neutral"
              icon={<Star size={22} />}
            />
            <StatCard
              label="Alerts"
              value="7"
              change="3 urgent"
              changeType="up"
              icon={<Bell size={22} />}
            />
          </section>

          {/* ── IPO Cards with Tabs ── */}
          <section className="mb-8">
            <IPOTabs data={sampleIPOs} />
          </section>

          {/* ── Recent Activity ── */}
          <section>
            <div className="flex items-center justify-between mb-5">
              <h2 className={`text-[22px] font-bold leading-7 ${isDark ? "text-[#EDF2FF]" : "text-slate-900"}`}>
                Recent Activity
              </h2>
              <Link href="/activity" className={`text-[13px] font-semibold ${isDark ? "text-[#6C9FFF] hover:text-[#8BB4FF]" : "text-blue-600"}`}>
                See All
              </Link>
            </div>

            <div className={`rounded-[13px] border divide-y overflow-hidden ${
              isDark
                ? "border-[rgba(120,140,200,0.12)] divide-[rgba(120,140,200,0.08)] bg-gradient-to-br from-[rgba(22,30,60,0.7)] to-[rgba(12,16,36,0.65)] backdrop-blur-2xl shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset,0_4px_24px_rgba(0,0,0,0.25)]"
                : "border-slate-200 divide-slate-200 bg-white"
            }`}
            style={isDark ? { position: 'relative' } : undefined}
            >
              {isDark && (
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(167,139,250,0.15)] to-transparent pointer-events-none" />
              )}
              {recentActivity.map((item) => (
                <div key={item.id} className="flex items-center gap-4 px-5 py-4">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                    isDark ? "bg-[rgba(108,159,255,0.08)] border border-[rgba(108,159,255,0.1)]" : "bg-slate-100"
                  }`}>
                    <div className={`w-3 h-3 rounded-full ${isDark ? "bg-[#6C9FFF]" : "bg-slate-400"}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium leading-5 ${isDark ? "text-[#C4D5F5]" : "text-slate-900"}`}>
                      {item.text}
                    </p>
                    <p className={`text-xs mt-0.5 ${isDark ? "text-[#546080]" : "text-slate-400"}`}>
                      {item.time}
                    </p>
                  </div>
                  <span
                    className={`pill ${item.typeColor}`}
                  >
                    {item.type}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
