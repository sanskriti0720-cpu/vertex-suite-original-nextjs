"use client";

import React from "react";
import AppLink from "./AppLink";
import { Headphones, Calendar } from "lucide-react";

export default function MobileBottomNav() {
  return (
    <nav
      aria-label="Quick Actions"
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden w-full max-w-[100vw] overflow-x-hidden bg-white/95 backdrop-blur-xl border-t border-slate-200/80 px-3 min-[360px]:px-4 pt-2 pb-[calc(8px+env(safe-area-inset-bottom,0px))] box-border"
      style={{
        boxShadow: "0 -8px 24px -4px rgba(11, 95, 198, 0.08), 0 -1px 3px rgba(0, 0, 0, 0.03)",
      }}
    >
      {/* Subtle top ambient glow line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#0B5FC6]/30 to-transparent"
      />

      <div className="flex items-center gap-2.5 max-w-[440px] mx-auto w-full box-border">
        {/* 1. Talk to an Expert: Left side icon-only button */}
        <AppLink
          href="/contact"
          aria-label="Talk to an Expert"
          title="Talk to an Expert"
          className="h-[46px] w-[46px] min-w-[46px] shrink-0 inline-flex items-center justify-center rounded-[12px] border-[1.5px] border-[#0B5FC6]/40 bg-white/95 text-[#0B5FC6] !text-[#0B5FC6] no-underline shadow-[0_2px_8px_rgba(11,95,198,0.06)] transition-all hover:bg-sky-50/60 active:scale-[0.95] active:border-[#0B5FC6] box-border"
          style={{ color: "#0B5FC6", borderColor: "rgba(11, 95, 198, 0.4)" }}
        >
          <Headphones
            size={20}
            strokeWidth={2.2}
            className="text-[#0B5FC6]"
            style={{ color: "#0B5FC6" }}
          />
        </AppLink>

        {/* 2. Schedule a Demo button (takes remaining width, calendar icon on the left) */}
        <AppLink
          href="/book-demo"
          className="flex-1 min-w-0 inline-flex items-center justify-center gap-2 h-[46px] rounded-[12px] bg-gradient-to-r from-[#0B5FC6] via-[#0952AC] to-[#084897] px-3.5 text-[13.5px] min-[380px]:text-[14px] font-bold text-white !text-white no-underline shadow-[0_4px_14px_rgba(11,95,198,0.32),inset_0_1px_0_rgba(255,255,255,0.22)] transition-all hover:brightness-105 active:scale-[0.98] box-border"
        >
          <Calendar
            size={18}
            strokeWidth={2.2}
            className="shrink-0 text-white"
          />
          <span className="truncate whitespace-nowrap font-bold">Schedule a Demo</span>
        </AppLink>
      </div>
    </nav>
  );
}
