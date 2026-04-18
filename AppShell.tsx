"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Sidebar } from "@/components/Sidebar";
import { useLanguage } from "@/components/LanguageProvider";
import { Language, languageOptions } from "@/data/content";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { lang, setLang } = useLanguage();

  useEffect(() => {
    // Staggered mount for reveal animations
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative min-h-screen px-3 pb-10 pt-3 sm:px-4 lg:px-5">

      {/* ── Ambient background orbs ── */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        {/* Primary blue orb — top left */}
        <div
          className="animate-float absolute"
          style={{
            left: "-80px",
            top: "120px",
            width: "420px",
            height: "420px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(19,86,232,0.22) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        {/* Orange orb — top right */}
        <div
          className="animate-pulseGlow absolute"
          style={{
            right: "5%",
            top: "8%",
            width: "340px",
            height: "340px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,122,24,0.18) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
        {/* Cyan orb — bottom center */}
        <div
          className="animate-float absolute"
          style={{
            bottom: "8%",
            left: "38%",
            width: "280px",
            height: "280px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(91,184,255,0.14) 0%, transparent 70%)",
            filter: "blur(36px)",
            animationDelay: "2.4s",
          }}
        />
        {/* Small violet accent — bottom left */}
        <div
          className="animate-pulseGlow absolute"
          style={{
            bottom: "22%",
            left: "10%",
            width: "180px",
            height: "180px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(130,80,255,0.12) 0%, transparent 70%)",
            filter: "blur(28px)",
            animationDelay: "1.2s",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1520px] gap-5">

        {/* ── Mobile hamburger ── */}
        <div className="lg:hidden">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="glass-pill ring-glow fixed right-4 top-4 z-50 flex h-11 w-11 items-center justify-center text-white"
            aria-label="Open side panel"
            style={{ borderRadius: "14px" }}
          >
            <span
              style={{
                transition: "transform 0.22s cubic-bezier(0.34,1.56,0.64,1), opacity 0.15s",
                transform: open ? "rotate(90deg) scale(1)" : "rotate(0deg) scale(1)",
              }}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </span>
          </button>

          {/* Backdrop */}
          <div
            className={`fixed inset-0 z-40 transition-all duration-300 ${
              open
                ? "pointer-events-auto bg-black/50 backdrop-blur-md"
                : "pointer-events-none opacity-0"
            }`}
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          {/* Slide-in panel */}
          <div
            className={`fixed left-0 top-0 z-50 h-full w-[82%] max-w-[300px] p-3 transition-transform duration-300`}
            style={{
              transform: open ? "translateX(0)" : "translateX(-105%)",
              transitionTimingFunction: "cubic-bezier(0.2,0.8,0.2,1)",
            }}
          >
            <Sidebar onNavigate={() => setOpen(false)} />
          </div>
        </div>

        {/* ── Language toggle ── */}
        <div className="fixed right-4 top-[68px] z-40 lg:right-6 lg:top-4">
          <label className="sr-only" htmlFor="language-select">Language</label>
          <select
            id="language-select"
            value={lang}
            onChange={(e) => setLang(e.target.value as Language)}
            className="glass-pill ring-glow cursor-pointer px-3 py-2 text-xs font-semibold tracking-wide text-white outline-none"
            aria-label="Switch language"
          >
            {languageOptions.map((option) => (
              <option
                key={option.code}
                value={option.code}
                className="bg-[#101830] text-white"
              >
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* ── Sidebar (desktop) ── */}
        <div className="sticky top-3 hidden h-[calc(100vh-1.5rem)] w-[272px] shrink-0 lg:block">
          <div
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateX(0)" : "translateX(-16px)",
              transition: "opacity 0.5s ease, transform 0.5s cubic-bezier(0.2,0.8,0.2,1)",
            }}
            className="h-full"
          >
            <Sidebar />
          </div>
        </div>

        {/* ── Main content ── */}
        <main
          className="mt-14 min-w-0 flex-1 lg:mt-0"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.55s ease 0.08s, transform 0.55s cubic-bezier(0.2,0.8,0.2,1) 0.08s",
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
