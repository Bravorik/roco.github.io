"use client";

import { useMemo, useState } from "react";
import { Language } from "@/data/content";

type EarningsCalculatorProps = {
  lang: Language;
};

function Slider({
  label,
  min,
  max,
  step,
  value,
  onChange,
  accent,
  display,
}: {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  accent: string;
  display: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="block">
      <div className="mb-2 flex items-center justify-between">
        <p
          className="font-brand text-[11px] uppercase tracking-[0.18em]"
          style={{ color: "rgba(255,210,160,0.75)" }}
        >
          {label}
        </p>
        <p
          className="font-brand text-sm"
          style={{ color: accent }}
        >
          {display}
        </p>
      </div>
      <div className="relative h-2 w-full overflow-visible">
        {/* Track background */}
        <div
          className="absolute top-1/2 h-[3px] w-full -translate-y-1/2 rounded-full"
          style={{ background: "rgba(255,255,255,0.10)" }}
        />
        {/* Filled portion */}
        <div
          className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full transition-all duration-100"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${accent}99, ${accent})`,
            boxShadow: `0 0 8px ${accent}55`,
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          style={{ zIndex: 2 }}
        />
        {/* Thumb */}
        <div
          className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-100"
          style={{
            left: `${pct}%`,
            background: accent,
            boxShadow: `0 0 0 3px rgba(0,0,0,0.5), 0 0 12px ${accent}70`,
            zIndex: 1,
          }}
        />
      </div>
    </label>
  );
}

function StatCard({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div
      className="rounded-2xl p-4 text-center transition-all duration-200 hover:-translate-y-1"
      style={{
        background: "rgba(0,0,0,0.22)",
        border: "1px solid rgba(255,255,255,0.09)",
      }}
    >
      <p
        className="font-brand text-[11px] uppercase tracking-[0.14em]"
        style={{ color: "rgba(255,210,160,0.65)" }}
      >
        {label}
      </p>
      <p
        className="font-brand mt-2 text-3xl"
        style={{
          color: accent,
          textShadow: `0 0 20px ${accent}55`,
        }}
      >
        {value}
      </p>
    </div>
  );
}

export function EarningsCalculator({ lang }: EarningsCalculatorProps) {
  const [target, setTarget] = useState(100000);
  const [avgDeal, setAvgDeal] = useState(10000);
  const [hoursPerWeek, setHoursPerWeek] = useState(24);

  const values = useMemo(() => {
    const clientsNeeded = Math.max(1, Math.ceil(target / avgDeal));
    const dailyHours = Math.max(1, Math.round((hoursPerWeek / 6) * 10) / 10);
    const monthlyProjects = Math.max(2, Math.ceil(clientsNeeded * 1.4));
    const progress = Math.min(100, Math.round((target / 250000) * 100));
    return { clientsNeeded, dailyHours, monthlyProjects, progress };
  }, [target, avgDeal, hoursPerWeek]);

  const copy =
    lang === "hi"
      ? {
          title: "इनकम कैलकुलेटर",
          subtitle: "मंथली इनकम गोल सेट करें और देखें कितने क्लाइंट्स/प्रोजेक्ट्स चाहिए।",
          monthlyGoal: "मासिक कमाई लक्ष्य (INR)",
          avgDeal: "औसत डील वैल्यू (INR)",
          hours: "सप्ताह में समय (घंटे)",
          clients: "क्लाइंट्स/माह",
          projects: "प्रोजेक्ट्स/माह",
          daily: "घंटे/दिन",
          tip: "टिप: रोज 1 डीप-वर्क ब्लॉक रखें और हफ्ते में 2 कंटेंट पोस्ट करें।",
        }
      : {
          title: "Earnings Calculator",
          subtitle: "Set a monthly income goal and estimate the clients and projects needed.",
          monthlyGoal: "Monthly Earning Goal (INR)",
          avgDeal: "Average Deal Value (INR)",
          hours: "Time Available Per Week (hrs)",
          clients: "Clients / Month",
          projects: "Projects / Month",
          daily: "Hours / Day",
          tip: "Tip: One deep-work block daily + 2 content posts weekly compounds fast.",
        };

  return (
    <section className="glass-scroll-panel ring-glow relative overflow-hidden p-5 sm:p-7">

      {/* Coin stream */}
      <div className="coin-stream" aria-hidden="true">
        {Array.from({ length: 16 }).map((_, i) => (
          <span
            key={i}
            className="coin"
            style={{
              left: `${(i * 6.4) % 100}%`,
              animationDelay: `${i * 0.42}s`,
              animationDuration: `${5.5 + (i % 5) * 0.7}s`,
              width: `${6 + (i % 3) * 2}px`,
              height: `${6 + (i % 3) * 2}px`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Orange corner glow */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-48 w-48 rounded-full opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(255,122,24,0.4) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
      />

      <p className="font-brand text-3xl text-white sm:text-4xl">{copy.title}</p>
      <p
        className="mt-2 max-w-2xl text-sm sm:text-base"
        style={{ color: "rgba(255,239,214,0.75)" }}
      >
        {copy.subtitle}
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">

        {/* ── Sliders ── */}
        <div className="space-y-7">
          <Slider
            label={copy.monthlyGoal}
            min={25000}
            max={500000}
            step={5000}
            value={target}
            onChange={setTarget}
            accent="#ff9940"
            display={`₹${target.toLocaleString("en-IN")}`}
          />
          <Slider
            label={copy.avgDeal}
            min={2000}
            max={50000}
            step={500}
            value={avgDeal}
            onChange={setAvgDeal}
            accent="#5bb8ff"
            display={`₹${avgDeal.toLocaleString("en-IN")}`}
          />
          <Slider
            label={copy.hours}
            min={6}
            max={60}
            step={1}
            value={hoursPerWeek}
            onChange={setHoursPerWeek}
            accent="#b8a0ff"
            display={`${hoursPerWeek} hrs`}
          />
        </div>

        {/* ── Results panel ── */}
        <aside
          className="flex flex-col justify-between rounded-2xl p-5"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.09)",
          }}
        >
          <div className="grid grid-cols-3 gap-3">
            <StatCard label={copy.clients}  value={String(values.clientsNeeded)}  accent="#ff9940" />
            <StatCard label={copy.projects} value={String(values.monthlyProjects)} accent="#5bb8ff" />
            <StatCard label={copy.daily}    value={String(values.dailyHours)}      accent="#b8a0ff" />
          </div>

          {/* Progress bar */}
          <div className="mt-5">
            <div className="mb-1 flex items-center justify-between">
              <p
                className="font-brand text-[10px] uppercase tracking-widest"
                style={{ color: "rgba(255,210,160,0.50)" }}
              >
                Progress toward ₹2.5L
              </p>
              <p
                className="font-brand text-xs"
                style={{ color: "rgba(255,210,160,0.70)" }}
              >
                {values.progress}%
              </p>
            </div>
            <div
              className="h-[5px] overflow-hidden rounded-full"
              style={{ background: "rgba(255,255,255,0.10)" }}
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${values.progress}%`,
                  background:
                    "linear-gradient(90deg, #ff7a18 0%, #ffae42 50%, #5bb8ff 100%)",
                  boxShadow:
                    values.progress > 20
                      ? "0 0 10px rgba(255,174,66,0.5)"
                      : "none",
                }}
              />
            </div>

            <p
              className="mt-3 text-xs leading-relaxed"
              style={{ color: "rgba(255,239,214,0.55)" }}
            >
              {copy.tip}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
