"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Sparkles,
  Zap,
  Search,
  ShieldCheck,
  BadgeCheck,
  Clock3,
} from "lucide-react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

const suggestedQuestions = [
  { icon: <Search size={13} />, text: "Compare valuation and risks for Orion Tech vs DataCore AI" },
  { icon: <Zap size={13} />, text: "Who are the anchor investors in Aquila Ventures IPO?" },
  { icon: <Sparkles size={13} />, text: "Summarize AIS Ltd profit trend for the last 3 years" },
  { icon: <Clock3 size={13} />, text: "What filings and deadlines should I track this week?" },
];

const capabilities = [
  { label: "RHP/DRHP Citations", icon: <ShieldCheck size={12} /> },
  { label: "Context-Aware Analysis", icon: <BrainCircuit size={12} /> },
  { label: "Live News Signals", icon: <BadgeCheck size={12} /> },
];

const trustPoints = [
  { value: "2.4s", label: "avg response" },
  { value: "4k+", label: "documents indexed" },
  { value: "98%", label: "citation coverage" },
];

export default function AskAICard() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const cardRef = useRef<HTMLDivElement>(null);
  const [inputValue, setInputValue] = useState("");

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

  const chatHref = inputValue.trim()
    ? `/ai-chat?prompt=${encodeURIComponent(inputValue.trim())}`
    : "/ai-chat";

  return (
    <section className="mb-10">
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
          <div className="ask-ai-orbs pointer-events-none" aria-hidden>
            <div className="ask-ai-orb ask-ai-orb--blue" />
            <div className="ask-ai-orb ask-ai-orb--violet" />
            <div className="ask-ai-orb ask-ai-orb--cyan" />
          </div>

          <div
            className={`absolute inset-0 pointer-events-none ${
              isDark ? "opacity-[0.06]" : "opacity-[0.05]"
            }`}
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, ${
                isDark ? "rgba(255,255,255,0.4)" : "rgba(15,23,42,0.3)"
              } 1px, transparent 0)`,
              backgroundSize: "28px 28px",
            }}
            aria-hidden
          />

          <div className="relative z-10 px-8 py-8 max-lg:px-5 max-lg:py-6">
            <motion.div
              className="ask-ai-hero"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
            >
              <div className="ask-ai-top-row">
                <span className={`ask-ai-kicker ${isDark ? "ask-ai-kicker--dark" : "ask-ai-kicker--light"}`}>
                  <Sparkles size={12} />
                  AI Copilot for IPO Research
                </span>

                <div className={`ask-ai-trust ${isDark ? "ask-ai-trust--dark" : "ask-ai-trust--light"}`}>
                  {trustPoints.map((point) => (
                    <div key={point.label} className="ask-ai-trust-point">
                      <strong>{point.value}</strong>
                      <span>{point.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="ask-ai-headline-wrap">
                <h2 className={`m-0 font-bold leading-tight max-lg:text-[30px] ${isDark ? "ask-ai-title--dark text-[42px]" : "ask-ai-title--light text-[42px]"}`}>
                  Ask AI. Decode IPOs Faster.
                </h2>
                <p className={`mt-4 max-w-2xl text-[15px] leading-relaxed ${isDark ? "text-[#8DA6D3]" : "text-slate-600"}`}>
                  Ask one question and get explainable answers grounded in filings,
                  market sentiment, and sector benchmarks—without jumping between tabs.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="ask-ai-question-grid"
              role="list"
              aria-label="Suggested AI questions"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24 }}
            >
              {suggestedQuestions.map((q) => (
                <motion.button
                  key={q.text}
                  type="button"
                  role="listitem"
                  className={`ask-ai-suggestion ask-ai-suggestion--modern ${
                    isDark
                      ? "ask-ai-suggestion--dark"
                      : "ask-ai-suggestion--light"
                  }`}
                  whileHover={{ scale: 1.015, y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => setInputValue(q.text)}
                >
                  <span className={`ask-ai-suggestion-icon ${isDark ? "text-[#8CB6FF]" : "text-blue-600"}`}>
                    {q.icon}
                  </span>
                  <span className="ask-ai-suggestion-text">{q.text}</span>
                </motion.button>
              ))}
            </motion.div>

            <motion.div
              className={`ask-ai-input-wrap ask-ai-input-wrap--modern ${
                isDark
                  ? "ask-ai-input-wrap--dark"
                  : "ask-ai-input-wrap--light"
              }`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34 }}
            >
              <div className="relative flex flex-1 items-center gap-3 px-4 py-3 max-lg:px-3">
                <div className={`ask-ai-brain-chip ${isDark ? "ask-ai-brain-chip--dark" : "ask-ai-brain-chip--light"}`}>
                  <BrainCircuit className={isDark ? "text-[#A9C8FF]" : "text-blue-700"} size={18} />
                </div>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className={`min-w-0 flex-1 border-none bg-transparent text-[15px] leading-6 font-medium focus:outline-none ${
                    isDark
                      ? "text-[#E7EEFF] placeholder:text-[#62739B]"
                      : "text-slate-900 placeholder:text-slate-400"
                  }`}
                  placeholder="Ask about GMP, fundamentals, valuation, or filing red flags..."
                  aria-label="Ask AI prompt"
                />
              </div>

              <Link
                href={chatHref}
                className={`ask-ai-submit-btn ask-ai-submit-btn--modern inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-[15px] font-semibold no-underline transition-all duration-300 max-lg:w-full ${
                  isDark
                    ? "ask-ai-submit-btn--dark"
                    : "ask-ai-submit-btn--light"
                }`}
                aria-label="Open AI Chat"
              >
                <span>Start Analysis</span>
                <ArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div
              className="ask-ai-capabilities"
              aria-label="AI capabilities"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.46 }}
            >
              {capabilities.map((cap) => (
                <span
                  key={cap.label}
                  className={`ask-ai-cap ask-ai-cap--modern ${
                    isDark
                      ? "ask-ai-cap--dark"
                      : "ask-ai-cap--light"
                  }`}
                >
                  <span className="ask-ai-cap-icon">{cap.icon}</span>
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
