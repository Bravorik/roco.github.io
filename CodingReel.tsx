"use client";

import { useEffect, useState } from "react";
import { Language } from "@/data/content";

type CodingReelProps = {
  lang: Language;
};

const REEL_DATA = [
  {
    titleEn: "Frontend Build Log",
    titleHi: "Frontend Build Log",
    accent: "#5bb8ff",
    lines: [
      "✓ Compiled routes in 847ms",
      "✓ Tailwind purge: 12.4 kB",
      "→ Bundling page chunks...",
      "✓ /app/page.tsx  [2.1kB]",
      "✓ /app/join/page [3.4kB]",
      "→ Optimizing images...",
      "✓ Build complete",
      "✓ Ready in 1.23s",
    ],
  },
  {
    titleEn: "AI Agent Workflow",
    titleHi: "AI Agent Workflow",
    accent: "#b8a0ff",
    lines: [
      "◆ Task received: analyze repo",
      "→ Fetching context...",
      "◆ Running planner agent",
      "→ Sub-task 1: parse files",
      "→ Sub-task 2: audit deps",
      "◆ Calling tools [3/5]",
      "→ Synthesizing output...",
      "✓ Report generated",
    ],
  },
  {
    titleEn: "Backend API Sprint",
    titleHi: "Backend API Sprint",
    accent: "#4ade80",
    lines: [
      "POST /api/join  200 42ms",
      "GET  /api/health 200 8ms",
      "→ Connecting MongoDB...",
      "✓ Pool: 5 connections",
      "POST /api/join  200 38ms",
      "→ Validating schema...",
      "✓ Document inserted",
      "GET  /api/health 200 6ms",
    ],
  },
];

function TerminalWindow({
  titleEn,
  titleHi,
  accent,
  lines,
  lang,
  index,
}: (typeof REEL_DATA)[0] & { lang: Language; index: number }) {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    setVisibleLines(0);
    const interval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= lines.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 340);
    return () => clearInterval(interval);
  }, [lines.length]);

  const title = lang === "hi" ? titleHi : titleEn;

  return (
    <article
      className="glass-scroll-panel ring-glow overflow-hidden"
      style={{
        animationDelay: `${index * 120}ms`,
      }}
    >
      {/* Window chrome */}
      <div
        className="flex items-center gap-3 px-4 py-3"
        style={{
          background: "rgba(0,0,0,0.25)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Traffic light dots */}
        <div className="flex gap-[6px]">
          <div className="h-3 w-3 rounded-full" style={{ background: "#ff5f57" }} />
          <div className="h-3 w-3 rounded-full" style={{ background: "#ffbd2e" }} />
          <div className="h-3 w-3 rounded-full" style={{ background: "#27c93f" }} />
        </div>
        <p
          className="font-brand text-xs tracking-widest"
          style={{ color: "rgba(255,255,255,0.5)" }}
        >
          {title}
        </p>
        {/* Live badge */}
        <div className="ml-auto flex items-center gap-1.5">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{
              background: accent,
              boxShadow: `0 0 6px ${accent}`,
              animation: "blink 1.4s ease-in-out infinite",
            }}
          />
          <span
            className="font-brand text-[10px] uppercase tracking-widest"
            style={{ color: accent }}
          >
            Live
          </span>
        </div>
      </div>

      {/* Terminal body */}
      <div
        className="scanlines relative overflow-hidden p-4"
        style={{
          height: "210px",
          background: "rgba(2,6,15,0.75)",
          fontFamily: '"Fira Code", "Cascadia Code", "Consolas", monospace',
        }}
      >
        <div className="space-y-[7px]">
          {lines.slice(0, visibleLines).map((line, li) => (
            <div
              key={li}
              className="flex items-center gap-2 text-[12px] leading-none"
              style={{
                animation: "reveal 300ms ease both",
                animationDelay: `${li * 30}ms`,
              }}
            >
              <span style={{ color: "rgba(255,255,255,0.18)" }}>›</span>
              <span
                style={{
                  color:
                    line.startsWith("✓")
                      ? accent
                      : line.startsWith("◆")
                      ? "#b8a0ff"
                      : "rgba(200,215,240,0.80)",
                }}
              >
                {line}
              </span>
            </div>
          ))}
          {/* Blinking cursor */}
          {visibleLines < lines.length && (
            <div className="flex items-center gap-2">
              <span style={{ color: "rgba(255,255,255,0.18)" }}>›</span>
              <span
                className="inline-block h-[13px] w-[7px] rounded-sm"
                style={{
                  background: accent,
                  animation: "blink 0.9s step-end infinite",
                }}
              />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function CodingReel({ lang }: CodingReelProps) {
  const copy =
    lang === "hi"
      ? {
          title: "कोडिंग मोशन रील",
          subtitle:
            "एक विजुअल सेक्शन जो कोड स्ट्रीम, लाइव बिल्ड और टेक एनर्जी दिखाता है।",
        }
      : {
          title: "Coding Motion Reel",
          subtitle:
            "Real-time code streams, live build logs, and backend API sprints.",
        };

  return (
    <section className="space-y-4">
      <header className="glass-scroll-panel ring-glow p-5 sm:p-7">
        <p className="font-brand text-3xl text-white sm:text-4xl">{copy.title}</p>
        <p
          className="mt-2 max-w-2xl text-sm sm:text-base"
          style={{ color: "rgba(255,239,214,0.80)" }}
        >
          {copy.subtitle}
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-3">
        {REEL_DATA.map((reel, i) => (
          <TerminalWindow key={reel.titleEn} {...reel} lang={lang} index={i} />
        ))}
      </div>
    </section>
  );
}
