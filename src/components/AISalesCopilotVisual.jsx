"use client";

import { useState, useEffect, useRef } from "react";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookMessenger,
  FaEnvelope,
} from "react-icons/fa";
import {
  Zap,
  TrendingUp,
  Sparkles,
  MessageSquare,
  Globe,
  ChevronRight,
  Shield,
  BarChart3,
  FileText,
  MessageSquareText,
  Target,
  Send,
  Box,
  Calendar,
  Users,
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  Network,
  Bot,
  Layers,
  Sparkle,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Tier 1: 6 Horizontal Incoming Channels                            */
/* ------------------------------------------------------------------ */
const TOP_CHANNELS = [
  {
    id: "wa",
    name: "WhatsApp",
    subtext: "DMs & chats",
    Icon: FaWhatsapp,
    color: "#25D366",
    dotColor: "#25D366",
    iconBg: "bg-[#25D366] text-white",
    activeBg: "bg-emerald-50 border-emerald-300",
  },
  {
    id: "ig",
    name: "Instagram",
    subtext: "DMs & stories",
    Icon: FaInstagram,
    color: "#E1306C",
    dotColor: "#E1306C",
    iconBg: "bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white",
    activeBg: "bg-pink-50 border-pink-300",
  },
  {
    id: "fb",
    name: "Messenger",
    subtext: "FB inquiries",
    Icon: FaFacebookMessenger,
    color: "#0084FF",
    dotColor: "#0084FF",
    iconBg: "bg-[#0084FF] text-white",
    activeBg: "bg-blue-50 border-blue-300",
  },
  {
    id: "sms",
    name: "SMS",
    subtext: "Text leads",
    Icon: MessageSquare,
    color: "#9333EA",
    dotColor: "#9333EA",
    iconBg: "bg-[#9333EA] text-white",
    activeBg: "bg-purple-50 border-purple-300",
  },
  {
    id: "em",
    name: "Email",
    subtext: "Inbound mail",
    Icon: FaEnvelope,
    color: "#EA580C",
    dotColor: "#EA580C",
    iconBg: "bg-[#EA580C] text-white",
    activeBg: "bg-orange-50 border-orange-300",
  },
  {
    id: "web",
    name: "Web Chat",
    subtext: "Live widget",
    Icon: Globe,
    color: "#475569",
    dotColor: "#475569",
    iconBg: "bg-[#475569] text-white",
    activeBg: "bg-slate-100 border-slate-300",
  },
];

/* ------------------------------------------------------------------ */
/*  Tier 2: 6 AI Sales Copilot Capabilities (Middle Grid)             */
/* ------------------------------------------------------------------ */
const COPILOT_CAPABILITIES = [
  {
    id: "suggested_reply",
    step: "01",
    name: "Suggested Reply",
    desc: "Context-aware, on-brand replies",
    Icon: MessageSquareText,
    color: "#10B981",
    dotColor: "#10B981",
    iconBg: "bg-emerald-100 text-emerald-600",
    pillBg: "bg-emerald-50 text-emerald-700 border border-emerald-200/60",
    promptSample: "Generated response for WhatsApp inquiry: 15% annual offer crafted.",
  },
  {
    id: "handle_objection",
    step: "02",
    name: "Handle Objection",
    desc: "Real-time objection handling",
    Icon: Shield,
    color: "#3B82F6",
    dotColor: "#3B82F6",
    iconBg: "bg-blue-100 text-blue-600",
    pillBg: "bg-blue-50 text-blue-700 border border-blue-200/60",
    promptSample: "Resolved budget objection: highlighted 2.8x ROI case study.",
  },
  {
    id: "intent_detection",
    step: "03",
    name: "Intent Detection",
    desc: "Identify buyer intent & urgency",
    Icon: Target,
    color: "#8B5CF6",
    dotColor: "#8B5CF6",
    iconBg: "bg-purple-100 text-purple-600",
    pillBg: "bg-purple-50 text-purple-700 border border-purple-200/60",
    promptSample: "High intent detected (Score 94): ready for enterprise pilot.",
  },
  {
    id: "margin_check",
    step: "04",
    name: "Margin Check",
    desc: "Check pricing & product rules",
    Icon: BarChart3,
    color: "#F43F5E",
    dotColor: "#F43F5E",
    iconBg: "bg-rose-100 text-rose-600",
    pillBg: "bg-rose-50 text-rose-700 border border-rose-200/60",
    promptSample: "Gross margin validated at 46%: max safe discount cap is 10%.",
  },
  {
    id: "quote_builder",
    step: "05",
    name: "Quote Builder",
    desc: "Create accurate quotes in seconds",
    Icon: FileText,
    color: "#F59E0B",
    dotColor: "#F59E0B",
    iconBg: "bg-amber-100 text-amber-600",
    pillBg: "bg-amber-50 text-amber-700 border border-amber-200/60",
    promptSample: "1-Tap Quote generated: 50 seats · $1,200/mo (Annual billing).",
  },
  {
    id: "next_action",
    step: "06",
    name: "Next Best Action",
    desc: "Recommend the right next step",
    Icon: Zap,
    color: "#0284C7",
    dotColor: "#0284C7",
    iconBg: "bg-sky-100 text-sky-600",
    pillBg: "bg-sky-50 text-sky-700 border border-sky-200/60",
    promptSample: "Recommended action: schedule live executive walkthrough.",
  },
];

/* ------------------------------------------------------------------ */
/*  Tier 3: 6 Rep Actions & Conversion Outcomes (Bottom Grid)         */
/* ------------------------------------------------------------------ */
const REP_OUTCOMES = [
  {
    id: "personalized_reply",
    name: "Personalized Reply",
    desc: "1-click on-brand reply",
    Icon: Send,
    ArrowIcon: ArrowUpRight,
    color: "#10B981",
    dotColor: "#10B981",
    iconBg: "bg-emerald-100 text-emerald-600",
    arrowBg: "bg-emerald-50 text-emerald-700",
  },
  {
    id: "share_proposal",
    name: "Share Proposal",
    desc: "Deck & product links",
    Icon: Box,
    ArrowIcon: ArrowUpRight,
    color: "#8B5CF6",
    dotColor: "#8B5CF6",
    iconBg: "bg-purple-100 text-purple-600",
    arrowBg: "bg-purple-50 text-purple-700",
  },
  {
    id: "send_quote",
    name: "1-Tap Quote",
    desc: "Instant pricing quote",
    Icon: FileText,
    ArrowIcon: ArrowRight,
    color: "#F59E0B",
    dotColor: "#F59E0B",
    iconBg: "bg-amber-100 text-amber-600",
    arrowBg: "bg-amber-50 text-amber-700",
  },
  {
    id: "schedule_demo",
    name: "Schedule Demo",
    desc: "Book calendar slot",
    Icon: Calendar,
    ArrowIcon: ArrowRight,
    color: "#3B82F6",
    dotColor: "#3B82F6",
    iconBg: "bg-blue-100 text-blue-600",
    arrowBg: "bg-blue-50 text-blue-700",
  },
  {
    id: "escalate_sales",
    name: "Escalate to AE",
    desc: "Handoff complex lead",
    Icon: Users,
    ArrowIcon: ArrowRight,
    color: "#F43F5E",
    dotColor: "#F43F5E",
    iconBg: "bg-rose-100 text-rose-600",
    arrowBg: "bg-rose-50 text-rose-700",
  },
  {
    id: "close_deal",
    name: "Close Deal",
    desc: "Move lead to revenue",
    Icon: CheckCircle2,
    ArrowIcon: ArrowRight,
    color: "#10B981",
    dotColor: "#10B981",
    iconBg: "bg-emerald-100 text-emerald-600",
    arrowBg: "bg-emerald-50 text-emerald-700",
  },
];

export const AISalesCopilotVisual = () => {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [activeChannelIdx, setActiveChannelIdx] = useState(0);
  const [activeCapIdx, setActiveCapIdx] = useState(0);
  const isPausedRef = useRef(false);

  // Responsive scale observer (baseWidth = 717)
  useEffect(() => {
    if (!containerRef.current) return;
    const handleResize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const baseWidth = 717;
      if (width < baseWidth && width > 0) {
        setScale(width / baseWidth);
      } else {
        setScale(1);
      }
    };

    handleResize();
    const observer = new ResizeObserver(handleResize);
    observer.observe(containerRef.current);
    window.addEventListener("resize", handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Auto cycle active channel and capability every 3.5s
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isPausedRef.current) {
        setActiveChannelIdx((prev) => (prev + 1) % TOP_CHANNELS.length);
        setActiveCapIdx((prev) => (prev + 1) % COPILOT_CAPABILITIES.length);
      }
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  const activeCap = COPILOT_CAPABILITIES[activeCapIdx] || COPILOT_CAPABILITIES[0];

  // Coordinates for 6 top channel items (X centers across 717px container)
  // 6 columns with gap, width ~110px each -> X coordinates approx [55, 175, 295, 420, 540, 660]
  const topXPositions = [55, 175, 295, 420, 540, 660];

  // Coordinates for 3 column centers of the middle capability grid
  const midXPositions = [120, 360, 600];

  return (
    <div className="h-full flex flex-col justify-start rounded-[16px] border border-slate-200/80 bg-gradient-to-br from-[#FAFCFF] via-[#F8FAFC] to-[#F1F5F9]/60 pt-4 sm:pt-7 lg:pt-8 px-2 sm:px-5 lg:px-6 pb-2.5 sm:pb-5 lg:pb-6 shadow-xs relative overflow-hidden font-sans">
      {/* Top Header Row: Title & Subtitle */}
      <div className="w-full max-w-[717px] mx-auto text-center mt-0">
        <h3 className="mt-0! mb-0! text-[16px]! sm:text-[21px]! lg:text-[23px]! font-extrabold! tracking-tight! text-[#071B4D]! leading-tight! text-center!">
          AI Sales Copilot in One Inbox
        </h3>
        <p className="mt-1.5! sm:mt-2! mb-0! text-[12.5px]! sm:text-[14.5px]! lg:text-[15.5px]! text-slate-500! font-normal! leading-relaxed! text-center! max-w-[550px]! mx-auto!">
          Reps answer every channel from one screen with live objection handling, margin checks and 1-tap quotes.
        </p>
      </div>

      {/* Scaled Canvas Container (717px Base Width) */}
      <div
        ref={containerRef}
        className="mt-3.5 sm:mt-5 mb-1 sm:mb-0 w-full flex justify-center relative overflow-hidden"
        style={{ height: scale < 1 ? `${Math.round(520 * scale)}px` : "auto" }}
      >
        <div
          style={{
            transform: scale < 1 ? `scale(${scale})` : "none",
            transformOrigin: "top center",
            width: "717px",
          }}
          className="flex flex-col justify-between shrink-0 select-none relative h-[520px]"
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
          }}
          onTouchStart={() => {
            isPausedRef.current = true;
          }}
          onTouchEnd={() => {
            isPausedRef.current = false;
          }}
        >
          {/* ========================================================================= */}
          {/* TIER 1 (TOP HORIZONTAL): 6 Incoming Channels                              */}
          {/* ========================================================================= */}
          <div className="w-full bg-white rounded-2xl border border-slate-200/90 p-2 sm:p-2.5 shadow-2xs z-10">
            <div className="flex items-center justify-between pb-1.5 border-b border-slate-100 px-1 mb-2">
              <div className="flex items-center gap-1.5">
                <Network size={13} className="text-blue-600" />
                <span className="text-[11px] font-extrabold tracking-tight text-slate-900">
                  INCOMING CHANNELS
                </span>
              </div>
              <span className="bg-blue-50 text-blue-600 border border-blue-200/70 text-[9px] font-bold px-2 py-0.2 rounded-full">
                6 Inflow Sources
              </span>
            </div>

            {/* 6 Horizontal Channel Cards */}
            <div className="grid grid-cols-6 gap-2">
              {TOP_CHANNELS.map((ch, idx) => {
                const isSelected = activeChannelIdx === idx;
                const Icon = ch.Icon;
                return (
                  <div
                    key={ch.id}
                    onClick={() => {
                      setActiveChannelIdx(idx);
                      setActiveCapIdx(idx % COPILOT_CAPABILITIES.length);
                    }}
                    className={`rounded-xl p-1.5 sm:p-2 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 border relative ${
                      isSelected
                        ? `${ch.activeBg} shadow-xs scale-[1.02]`
                        : "bg-[#F8FAFC] hover:bg-slate-50 border-slate-200/70"
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-2xs mb-1 ${ch.iconBg}`}
                    >
                      <Icon size={13} />
                    </div>
                    <span className="text-[11px] font-bold text-slate-900 truncate leading-tight">
                      {ch.name}
                    </span>
                    <span className="text-[8.5px] text-slate-400 font-medium truncate mt-0.5">
                      {ch.subtext}
                    </span>

                    {/* Bottom Pin Dot */}
                    <span
                      className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full transition-transform duration-200 ${
                        isSelected ? "scale-125 ring-2 ring-blue-100" : ""
                      }`}
                      style={{ backgroundColor: ch.dotColor }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* SVG CONNECTOR 1: Flow Curves from Top Channels into Middle Copilot Grid   */}
          {/* ========================================================================= */}
          <div className="w-full h-[28px] relative overflow-visible pointer-events-none -my-0.5">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 717 28">
              {TOP_CHANNELS.map((ch, idx) => {
                const startX = topXPositions[idx];
                // map to 3 middle columns
                const targetMidX = midXPositions[idx % 3];
                const isSelected = activeChannelIdx === idx;
                const d = `M ${startX} 0 C ${startX} 14, ${targetMidX} 14, ${targetMidX} 28`;

                return (
                  <g key={idx}>
                    <path
                      d={d}
                      fill="none"
                      stroke={ch.dotColor}
                      strokeWidth={isSelected ? 2.5 : 1}
                      strokeOpacity={isSelected ? 0.95 : 0.25}
                      strokeLinecap="round"
                      className="transition-all duration-300"
                    />
                    {isSelected && (
                      <circle r="3" fill={ch.dotColor}>
                        <animateMotion
                          path={d}
                          dur="1.2s"
                          repeatCount="indefinite"
                          rotate="auto"
                        />
                      </circle>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* ========================================================================= */}
          {/* TIER 2 (MIDDLE HORIZONTAL): AI Sales Copilot Engine (6 Capabilities Grid) */}
          {/* ========================================================================= */}
          <div className="w-full bg-white rounded-2xl border border-slate-200/90 p-2.5 sm:p-3 shadow-2xs z-10">
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 px-1 mb-2">
              <div className="flex items-center gap-1.5">
                <Sparkles size={14} className="text-indigo-600" />
                <span className="text-[12px] font-black tracking-tight text-indigo-900">
                  AI SALES COPILOT ENGINE
                </span>
              </div>
              <span className="bg-indigo-50 text-indigo-600 border border-indigo-200/70 text-[9px] font-bold px-2 py-0.2 rounded-full">
                6 Real-Time Capabilities
              </span>
            </div>

            {/* 6 Capabilities in a 3x2 Grid */}
            <div className="grid grid-cols-3 gap-2">
              {COPILOT_CAPABILITIES.map((cap, idx) => {
                const isSelected = activeCapIdx === idx;
                const Icon = cap.Icon;
                return (
                  <div
                    key={cap.id}
                    onClick={() => setActiveCapIdx(idx)}
                    className={`rounded-xl p-2 flex items-center justify-between transition-all duration-200 cursor-pointer border relative ${
                      isSelected
                        ? "bg-indigo-50/70 border-indigo-300 shadow-2xs scale-[1.01]"
                        : "bg-[#F8FAFC] hover:bg-slate-50 border-slate-200/70"
                    }`}
                  >
                    {/* Top Pin Dot */}
                    <span
                      className={`absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full ${
                        isSelected ? "scale-125 ring-2 ring-indigo-200" : ""
                      }`}
                      style={{ backgroundColor: cap.dotColor }}
                    />

                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-2xs ${cap.iconBg}`}
                      >
                        <Icon size={13} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h5 className="text-[11px] font-bold text-slate-900 truncate leading-tight">
                          {cap.name}
                        </h5>
                        <span className="text-[8.5px] text-slate-400 font-medium block truncate mt-0.5">
                          {cap.desc}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`text-[8.5px] font-extrabold px-1.2 py-0.2 rounded-md shrink-0 ml-1.5 ${cap.pillBg}`}
                    >
                      {cap.step}
                    </span>

                    {/* Bottom Pin Dot */}
                    <span
                      className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full ${
                        isSelected ? "scale-125 ring-2 ring-indigo-200" : ""
                      }`}
                      style={{ backgroundColor: cap.dotColor }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Live Prompt Action Sample Preview Bar */}
            <div className="mt-2 py-1.5 px-3 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between text-[9px]">
              <div className="flex items-center gap-1.5 text-slate-500 min-w-0">
                <span className="font-bold text-indigo-700 shrink-0">Live AI Output:</span>
                <span className="truncate text-slate-700 font-medium">"{activeCap.promptSample}"</span>
              </div>
              <span className="text-[8.5px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded-md border border-emerald-200/60 shrink-0 ml-2">
                1-Click Ready ✓
              </span>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* SVG CONNECTOR 2: Flow Curves from Copilot Grid into Bottom Outcomes       */}
          {/* ========================================================================= */}
          <div className="w-full h-[28px] relative overflow-visible pointer-events-none -my-0.5">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 717 28">
              {REP_OUTCOMES.map((out, idx) => {
                const startMidX = midXPositions[idx % 3];
                const targetOutX = topXPositions[idx];
                const isSelected = activeCapIdx === idx;
                const d = `M ${startMidX} 0 C ${startMidX} 14, ${targetOutX} 14, ${targetOutX} 28`;

                return (
                  <g key={idx}>
                    <path
                      d={d}
                      fill="none"
                      stroke={out.dotColor}
                      strokeWidth={isSelected ? 2.5 : 1}
                      strokeOpacity={isSelected ? 0.95 : 0.25}
                      strokeLinecap="round"
                      className="transition-all duration-300"
                    />
                    {isSelected && (
                      <circle r="3" fill={out.dotColor}>
                        <animateMotion
                          path={d}
                          dur="1.2s"
                          repeatCount="indefinite"
                          rotate="auto"
                        />
                      </circle>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* ========================================================================= */}
          {/* TIER 3 (BOTTOM HORIZONTAL): 6 Rep Actions & Conversion Outcomes           */}
          {/* ========================================================================= */}
          <div className="w-full bg-white rounded-2xl border border-slate-200/90 p-2 sm:p-2.5 shadow-2xs z-10">
            <div className="flex items-center justify-between pb-1.5 border-b border-slate-100 px-1 mb-2">
              <div className="flex items-center gap-1.5">
                <BarChart3 size={13} className="text-blue-600" />
                <span className="text-[11px] font-extrabold tracking-tight text-slate-900">
                  REP ACTIONS & CONVERSION OUTCOMES
                </span>
              </div>
              <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/70 text-[9px] font-bold px-2 py-0.2 rounded-full">
                6 Outcomes
              </span>
            </div>

            {/* 6 Horizontal Outcome Cards */}
            <div className="grid grid-cols-6 gap-2">
              {REP_OUTCOMES.map((out, idx) => {
                const isSelected = activeCapIdx === idx;
                const Icon = out.Icon;
                const ArrowIcon = out.ArrowIcon;
                return (
                  <div
                    key={out.id}
                    onClick={() => setActiveCapIdx(idx)}
                    className={`rounded-xl p-1.5 sm:p-2 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 border relative ${
                      isSelected
                        ? "bg-emerald-50/70 border-emerald-300 shadow-xs scale-[1.02]"
                        : "bg-[#F8FAFC] hover:bg-slate-50 border-slate-200/70"
                    }`}
                  >
                    {/* Top Pin Dot */}
                    <span
                      className={`absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full ${
                        isSelected ? "scale-125 ring-2 ring-emerald-200" : ""
                      }`}
                      style={{ backgroundColor: out.dotColor }}
                    />

                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 shadow-2xs mb-1 ${out.iconBg}`}
                    >
                      <Icon size={12} />
                    </div>
                    <span className="text-[10.5px] font-bold text-slate-900 truncate leading-tight">
                      {out.name}
                    </span>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className="text-[8px] text-slate-400 font-medium truncate">
                        {out.desc}
                      </span>
                      <ArrowIcon size={9} className="text-slate-500 shrink-0" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AISalesCopilotVisual;
