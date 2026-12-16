"use client";

import { useTheme } from "@/components/ThemeProvider";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle-btn"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {/* Track */}
      <div className="theme-toggle-track">
        {/* Glow aura for dark mode */}
        <div
          className="theme-toggle-glow"
          style={{ opacity: isDark ? 1 : 0 }}
        />

        {/* Sliding knob */}
        <div
          className="theme-toggle-knob"
          style={{
            transform: isDark ? "translateX(24px)" : "translateX(0px)",
          }}
        >
          {isDark ? (
            <Moon size={14} strokeWidth={2.5} className="text-indigo-300" />
          ) : (
            <Sun size={14} strokeWidth={2.5} className="text-amber-500" />
          )}
        </div>

        {/* Background icons for visual flair */}
        <Sun
          size={11}
          className="absolute left-[6px] top-1/2 -translate-y-1/2 transition-opacity duration-300"
          style={{ opacity: isDark ? 0.3 : 0, color: "rgba(251,191,36,0.6)" }}
          strokeWidth={2}
        />
        <Moon
          size={11}
          className="absolute right-[6px] top-1/2 -translate-y-1/2 transition-opacity duration-300"
          style={{ opacity: isDark ? 0 : 0.3, color: "rgba(129,140,248,0.6)" }}
          strokeWidth={2}
        />
      </div>
    </button>
  );
}
