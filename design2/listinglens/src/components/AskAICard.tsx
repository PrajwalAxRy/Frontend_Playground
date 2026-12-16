"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { ArrowRight, BrainCircuit, Sparkles, Zap, Search } from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

const suggestedQuestions = [
  { icon: <Search size={13} />, text: "Analyze industry level risk for Orion Tech" },
  { icon: <Zap size={13} />, text: "Who are the major investors in Aquila Ventures?" },
  { icon: <Sparkles size={13} />, text: "What are the last 3 years profit for AIS Ltd?" },
];

const capabilities = [
  { label: "RHP/DRHP Citation", color: "blue" },
  { label: "IPO Context", color: "violet" },
  { label: "Live News Update", color: "cyan" },
];

export default function AskAICard() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const cardRef = useRef<HTMLDivElement>(null);
  const [inputValue, setInputValue] = useState("");
  const [hoveredQuestion, setHoveredQuestion] = useState<number | null>(null);

  // 3D tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [2, -2]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-2, 2]), {
    stiffness: 300,
    damping: 30,
  });

  function handleMouseMove(e: React.MouseEvent) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <section className="mb-8">
      <motion.div
        ref={cardRef}
        className="ask-ai-card-wrapper"
        style={{ rotateX, rotateY, perspective: 1200 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div
          className={`ask-ai-card relative overflow-hidden rounded-2xl ${
            isDark ? "ask-ai-card--dark" : "ask-ai-card--light"
          }`}
        >
          {/* ── Animated background orbs ── */}
          <div className="ask-ai-orbs pointer-events-none" aria-hidden>
            <div className="ask-ai-orb ask-ai-orb--blue" />
            <div className="ask-ai-orb ask-ai-orb--violet" />
            <div className="ask-ai-orb ask-ai-orb--cyan" />
          </div>

          {/* ── Grid pattern overlay ── */}
          <div
            className={`absolute inset-0 pointer-events-none ${
              isDark ? "opacity-[0.03]" : "opacity-[0.04]"
            }`}
            style={{
              backgroundImage: `linear-gradient(${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"} 1px, transparent 1px), linear-gradient(90deg, ${isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)"} 1px, transparent 1px)`,
              backgroundSize: "32px 32px",
            }}
            aria-hidden
          />

          {/* ── Top edge highlight (dark mode) ── */}
          {isDark && (
            <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-[rgba(108,159,255,0.35)] to-transparent pointer-events-none z-10" />
          )}

          {/* ── Content ── */}
          <div className="relative z-10 flex flex-col items-center gap-7 px-8 py-10 max-lg:px-5 max-lg:py-7">

            {/* Title */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2
                className={`m-0 text-center font-bold leading-tight max-lg:text-2xl ${
                  isDark
                    ? "ask-ai-title--dark text-4xl"
                    : "text-slate-900 text-[34px]"
                }`}
              >
                Ask AI{" "}
                <span className={isDark ? "" : "text-blue-600"}>
                  – Your Personal IPO Analyst
                </span>
              </h2>
              <p
                className={`mt-3 text-[15px] leading-relaxed max-w-lg mx-auto ${
                  isDark ? "text-[#7A8FBA]" : "text-slate-500"
                }`}
              >
                Get instant insights from RHP/DRHP filings, market data, and
                expert analysis — all in one conversation.
              </p>
            </motion.div>

            {/* ── Suggested questions ── */}
            <motion.div
              className="flex w-full flex-wrap justify-center gap-2.5"
              role="list"
              aria-label="Suggested AI questions"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              {suggestedQuestions.map((q, i) => (
                <motion.button
                  key={q.text}
                  type="button"
                  role="listitem"
                  className={`ask-ai-suggestion inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-[12px] leading-[1.4] font-medium transition-all duration-200 ${
                    isDark
                      ? "border-[rgba(108,159,255,0.2)] bg-[rgba(108,159,255,0.06)] text-[#A8C7FF] hover:bg-[rgba(108,159,255,0.12)] hover:border-[rgba(108,159,255,0.35)] hover:text-[#C4DBFF]"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 shadow-sm"
                  }`}
                  onMouseEnter={() => setHoveredQuestion(i)}
                  onMouseLeave={() => setHoveredQuestion(null)}
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setInputValue(q.text)}
                >
                  <span
                    className={`shrink-0 ${
                      isDark ? "text-[#6C9FFF]" : "text-blue-400"
                    }`}
                  >
                    {q.icon}
                  </span>
                  {q.text}
                </motion.button>
              ))}
            </motion.div>

            {/* ── Input area ── */}
            <motion.div
              className={`ask-ai-input-wrap relative flex w-[min(85%,680px)] items-center gap-3 rounded-2xl border p-2 transition-all duration-300 max-lg:w-full max-lg:flex-col max-lg:items-stretch ${
                isDark
                  ? "border-[rgba(120,140,200,0.2)] bg-[rgba(10,14,34,0.7)] backdrop-blur-xl focus-within:border-[rgba(108,159,255,0.5)] focus-within:shadow-[0_0_0_3px_rgba(108,159,255,0.1),0_0_40px_rgba(108,159,255,0.08)]"
                  : "border-slate-200 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] focus-within:border-blue-500 focus-within:shadow-[0_0_0_3px_rgba(15,98,254,0.08),0_2px_20px_rgba(15,98,254,0.06)]"
              }`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
            >
              <div className="relative flex flex-1 items-center gap-3 px-4 py-3">
                <BrainCircuit
                  className={`shrink-0 ${
                    isDark ? "text-[#6C9FFF]" : "text-blue-500"
                  }`}
                  size={22}
                />
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className={`min-w-0 flex-1 border-none bg-transparent text-[15px] leading-6 font-normal focus:outline-none ${
                    isDark
                      ? "text-[#E1EAFF] placeholder:text-[#546080]"
                      : "text-slate-900 placeholder:text-slate-400"
                  }`}
                  placeholder="Compare IPOs, analyze growth, or ask anything..."
                  aria-label="Ask AI prompt"
                />
              </div>

              <Link
                href="/ai-chat"
                className={`ask-ai-submit-btn inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-[15px] font-semibold no-underline transition-all duration-300 max-lg:w-full ${
                  isDark
                    ? "ask-ai-submit-btn--dark"
                    : "btn-primary"
                }`}
                aria-label="Open AI Chat"
              >
                <span>Ask AI</span>
                <ArrowRight size={18} />
              </Link>
            </motion.div>

            {/* ── Capabilities ── */}
            <motion.div
              className="flex flex-wrap justify-center gap-3"
              aria-label="AI capabilities"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              {capabilities.map((cap) => (
                <span
                  key={cap.label}
                  className={`ask-ai-cap inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] leading-[1.3] font-semibold tracking-wide transition-all duration-200 ${
                    isDark
                      ? cap.color === "blue"
                        ? "bg-[rgba(108,159,255,0.08)] text-[#8BB4FF] border border-[rgba(108,159,255,0.15)]"
                        : cap.color === "violet"
                          ? "bg-[rgba(167,139,250,0.08)] text-[#C4B5FD] border border-[rgba(167,139,250,0.15)]"
                          : "bg-[rgba(34,211,238,0.08)] text-[#67E8F9] border border-[rgba(34,211,238,0.15)]"
                      : "bg-slate-50 text-slate-500 border border-slate-200"
                  }`}
                >
                  <span
                    className={`inline-block w-1.5 h-1.5 rounded-full ${
                      isDark
                        ? cap.color === "blue"
                          ? "bg-[#6C9FFF]"
                          : cap.color === "violet"
                            ? "bg-[#A78BFA]"
                            : "bg-[#22D3EE]"
                        : "bg-green-500"
                    }`}
                  />
                  {cap.label}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
