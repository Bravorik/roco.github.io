"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home } from "lucide-react";
import { sidebarLinks } from "@/data/site";
import { useLanguage } from "@/components/LanguageProvider";

type SidebarProps = {
  onNavigate?: () => void;
};

export function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const { text } = useLanguage();

  const linkBase =
    "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition-all duration-200 relative overflow-hidden";

  const linkActive =
    "bg-gradient-to-r from-orange-500/25 via-amber-400/15 to-sky-400/15 text-white border border-white/14";

  const linkIdle =
    "text-blue-100/75 hover:bg-white/08 hover:text-white border border-transparent hover:border-white/10";

  return (
    <aside className="glass-panel ring-glow flex h-full w-full flex-col overflow-hidden">

      {/* ── Logo / Brand ── */}
      <div
        className="border-b px-4 py-4"
        style={{ borderColor: "rgba(255,255,255,0.10)" }}
      >
        <Link
          href="/"
          onClick={onNavigate}
          className="group flex items-center gap-3 rounded-2xl p-2 transition-all duration-200 hover:bg-white/06"
        >
          <div className="relative">
            <Image
              src="/rocoraft-logo-clean.svg"
              alt="Rocoraft logo"
              width={68}
              height={68}
              className="logo-shimmer rounded-2xl border p-1"
              style={{
                borderColor: "rgba(255,255,255,0.22)",
                background: "rgba(255,255,255,0.06)",
              }}
            />
            {/* Subtle ring pulse */}
            <div
              className="pointer-events-none absolute inset-0 rounded-2xl"
              style={{
                boxShadow: "0 0 0 0 rgba(91,184,255,0.5)",
                animation: "ringPulse 3s ease-out infinite",
              }}
            />
          </div>
          <div>
            <p
              className="font-brand text-2xl leading-none text-white"
              style={{ letterSpacing: "0.04em" }}
            >
              ROCORAFT™
            </p>
            <p
              className="mt-1 text-[11px] tracking-wider"
              style={{ color: "rgba(160,185,230,0.70)" }}
            >
              {text.sidebar.founder}
            </p>
          </div>
        </Link>
      </div>

      {/* ── Navigation ── */}
      <nav className="soft-scrollbar flex-1 space-y-1 overflow-y-auto px-3 py-4">

        {/* Home */}
        <Link
          href="/"
          onClick={onNavigate}
          className={`${linkBase} ${pathname === "/" ? linkActive : linkIdle}`}
        >
          {pathname === "/" && (
            <span
              className="absolute left-0 top-1/4 bottom-1/4 w-[3px] rounded-r-full"
              style={{
                background: "linear-gradient(to bottom, #ff7a18, #ffae42)",
                boxShadow: "0 0 8px rgba(255,122,24,0.7)",
              }}
            />
          )}
          <Home
            size={17}
            style={{
              color: pathname === "/" ? "#ffae42" : undefined,
              filter: pathname === "/" ? "drop-shadow(0 0 4px rgba(255,174,66,0.5))" : undefined,
            }}
          />
          <span className="font-brand tracking-wider">{text.sidebar.home}</span>
        </Link>

        {/* Dynamic links */}
        {sidebarLinks.map((item, i) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`${linkBase} ${isActive ? linkActive : linkIdle}`}
              style={{
                animationDelay: `${i * 55}ms`,
              }}
            >
              {isActive && (
                <span
                  className="absolute left-0 top-1/4 bottom-1/4 w-[3px] rounded-r-full"
                  style={{
                    background: "linear-gradient(to bottom, #ff7a18, #ffae42)",
                    boxShadow: "0 0 8px rgba(255,122,24,0.7)",
                  }}
                />
              )}
              <Icon
                size={17}
                style={{
                  color: isActive ? "#ffae42" : undefined,
                  filter: isActive ? "drop-shadow(0 0 4px rgba(255,174,66,0.5))" : undefined,
                }}
              />
              <span className="font-brand tracking-wider">{text.sidebar[item.key]}</span>
            </Link>
          );
        })}
      </nav>

      {/* ── Footer ── */}
      <div
        className="px-5 py-4"
        style={{ borderTop: "1px solid rgba(255,255,255,0.09)" }}
      >
        <div
          className="rounded-xl p-3"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <p
            className="text-[11px] leading-relaxed tracking-wide"
            style={{ color: "rgba(160,185,230,0.55)" }}
          >
            {text.sidebar.madeBy}
            <br />
            {text.sidebar.thanks}
            <br />
            {text.sidebar.poweredBy}
          </p>
        </div>
      </div>

      {/* Ring pulse keyframe */}
      <style>{`
        @keyframes ringPulse {
          0%   { box-shadow: 0 0 0 0   rgba(91,184,255,0.35); }
          70%  { box-shadow: 0 0 0 10px rgba(91,184,255,0);   }
          100% { box-shadow: 0 0 0 0   rgba(91,184,255,0);    }
        }
      `}</style>
    </aside>
  );
}
