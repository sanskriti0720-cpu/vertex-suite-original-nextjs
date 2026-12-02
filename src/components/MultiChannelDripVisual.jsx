"use client";

import { useState, useEffect, useRef } from "react";
import {
  FaWhatsapp,
  FaInstagram,
  FaEnvelope,
  FaFacebookMessenger,
} from "react-icons/fa";
import { SiGooglemessages } from "react-icons/si";
import { MdVerified } from "react-icons/md";
import {
  Check,
  CheckCircle2,
  CheckCheck,
  Sparkles,
  Zap,
  BarChart3,
  Users,
  TrendingUp,
  Settings,
  Clock,
  ArrowDown,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Award,
  Send,
  ExternalLink,
  Download,
  MessageSquare,
  PhoneCall,
  Reply,
  Globe,
  Play,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  4-Stage Drip Sequence Steps Data (Light & Modern 2D Spec)         */
/* ------------------------------------------------------------------ */
const DRIP_STAGES = [
  {
    stepNumber: 1,
    id: "value",
    stageTitle: "Value",
    stageSubtitle: "Build Awareness",
    leadCount: "1,240",
    retention: "100%",
    dayBadge: "Day 1",
    dayBadgeBg: "#EFF6FF",
    dayBadgeColor: "#2563EB",
    dayBadgeBorder: "#BFDBFE",
    channelName: "WhatsApp",
    channelType: "whatsapp",
    ChannelIcon: FaWhatsapp,
    channelColor: "#25D366",
    channelBg: "#DCFCE7",
    channelBorder: "#86EFAC",
    channelBadge: "Official Business API",
    tierBg: "linear-gradient(135deg, #F0F7FF 0%, #FFFFFF 50%, #EFF6FF 100%)",
    tierBorderColor: "#BFDBFE",
    tierActiveBorder: "#3B82F6",
    tierGlowColor: "rgba(59, 130, 246, 0.25)",
    leadPillBg: "bg-blue-600 text-white",
    tagline: "Free guides, tips & quick wins",
    metricLabel: "Open",
    metricValue: "92%",
    metricBg: "#F0FDF4",
    metricColor: "#16A34A",
    metricBorder: "#BBF7D0",
  },
  {
    stepNumber: 2,
    id: "logic",
    stageTitle: "Logic",
    stageSubtitle: "Build Trust",
    leadCount: "860",
    retention: "69%",
    dayBadge: "Day 3",
    dayBadgeBg: "#ECFDF5",
    dayBadgeColor: "#059669",
    dayBadgeBorder: "#A7F3D0",
    channelName: "RCS Messaging",
    channelType: "rcs",
    ChannelIcon: SiGooglemessages,
    channelColor: "#1A73E8",
    channelBg: "#E8F0FE",
    channelBorder: "#AECBFA",
    channelBadge: "Google Verified RBM",
    tierBg: "linear-gradient(135deg, #F0FDF4 0%, #FFFFFF 50%, #ECFDF5 100%)",
    tierBorderColor: "#A7F3D0",
    tierActiveBorder: "#10B981",
    tierGlowColor: "rgba(16, 185, 129, 0.25)",
    leadPillBg: "bg-emerald-600 text-white",
    tagline: "Case studies, reviews & proof",
    metricLabel: "Click",
    metricValue: "38%",
    metricBg: "#F0FDF4",
    metricColor: "#059669",
    metricBorder: "#A7F3D0",
  },
  {
    stepNumber: 3,
    id: "emotion",
    stageTitle: "Emotion",
    stageSubtitle: "Create Urgency",
    leadCount: "490",
    retention: "40%",
    dayBadge: "Day 5",
    dayBadgeBg: "#FFFBEB",
    dayBadgeColor: "#D97706",
    dayBadgeBorder: "#FDE68A",
    channelName: "Email Automation",
    channelType: "email",
    ChannelIcon: FaEnvelope,
    channelColor: "#E11D48",
    channelBg: "#FFE4E6",
    channelBorder: "#FDA4AF",
    channelBadge: "Smart HTML Automation",
    tierBg: "linear-gradient(135deg, #FFFDF5 0%, #FFFFFF 50%, #FFFBEB 100%)",
    tierBorderColor: "#FDE68A",
    tierActiveBorder: "#F59E0B",
    tierGlowColor: "rgba(245, 158, 11, 0.25)",
    leadPillBg: "bg-amber-600 text-white",
    tagline: "Before vs. after, cost of inaction",
    metricLabel: "Open",
    metricValue: "45%",
    metricBg: "#FFFBEB",
    metricColor: "#D97706",
    metricBorder: "#FDE68A",
  },
  {
    stepNumber: 4,
    id: "scarcity",
    stageTitle: "Scarcity",
    stageSubtitle: "Drive Action",
    leadCount: "245",
    retention: "20%",
    dayBadge: "Day 7",
    dayBadgeBg: "#FFF1F2",
    dayBadgeColor: "#E11D48",
    dayBadgeBorder: "#FECDD3",
    channelName: "Instagram Direct",
    channelType: "instagram",
    ChannelIcon: FaInstagram,
    channelColor: "#E1306C",
    channelBg: "#FCE7F3",
    channelBorder: "#F472B6",
    channelBadge: "Meta Graph API",
    tierBg: "linear-gradient(135deg, #FFF5F7 0%, #FFFFFF 50%, #FFF1F2 100%)",
    tierBorderColor: "#FECDD3",
    tierActiveBorder: "#F43F5E",
    tierGlowColor: "rgba(244, 63, 94, 0.25)",
    leadPillBg: "bg-rose-600 text-white",
    tagline: "Countdowns & exclusive offers",
    metricLabel: "Convert",
    metricValue: "12%",
    metricBg: "#FFF1F2",
    metricColor: "#E11D48",
    metricBorder: "#FECDD3",
  },
];

/* ------------------------------------------------------------------ */
/*  Leads Entering & Converted "Coin" Token Avatars with Initials     */
/* ------------------------------------------------------------------ */
const ENTERING_COINS = [
  { id: "c1", initials: "RP", name: "Rahul Patel", avatarBg: "bg-emerald-100 text-emerald-800", channelColor: "#25D366", delay: "0s", channel: FaWhatsapp },
  { id: "c2", initials: "PS", name: "Priya Sharma", avatarBg: "bg-pink-100 text-pink-800", channelColor: "#E1306C", delay: "0.15s", channel: FaInstagram },
  { id: "c3", initials: "DK", name: "Deepak Kumar", avatarBg: "bg-blue-100 text-blue-800", channelColor: "#0084FF", delay: "0.3s", channel: FaFacebookMessenger },
  { id: "c4", initials: "SR", name: "Sneha Rao", avatarBg: "bg-purple-100 text-purple-800", channelColor: "#6366F1", delay: "0.45s", channel: Globe },
  { id: "c5", initials: "AV", name: "Amit Verma", avatarBg: "bg-rose-100 text-rose-800", channelColor: "#E11D48", delay: "0.6s", channel: FaEnvelope },
  { id: "c6", initials: "RL", name: "Rohan Lal", avatarBg: "bg-indigo-100 text-indigo-800", channelColor: "#1A73E8", delay: "0.75s", channel: SiGooglemessages },
];

const CONVERTED_COINS = [
  { id: "cv1", initials: "RP", name: "Rahul Patel", avatarBg: "bg-emerald-100 text-emerald-800", channelColor: "#25D366", channel: FaWhatsapp },
  { id: "cv2", initials: "PS", name: "Priya Sharma", avatarBg: "bg-pink-100 text-pink-800", channelColor: "#E1306C", channel: FaInstagram },
  { id: "cv3", initials: "DK", name: "Deepak Kumar", avatarBg: "bg-blue-100 text-blue-800", channelColor: "#0084FF", channel: FaFacebookMessenger },
];

/* ------------------------------------------------------------------ */
/*  Bottom 4 Value Feature Cards (Center Aligned)                     */
/* ------------------------------------------------------------------ */
const BOTTOM_FEATURES = [
  {
    Icon: Settings,
    title: "Automated Drips",
    desc: "Runs 24/7 background",
    color: "#2563EB",
    bg: "#EFF6FF",
  },
  {
    Icon: BarChart3,
    title: "Behavior Triggers",
    desc: "Adapts to lead actions",
    color: "#0284C7",
    bg: "#F0F9FF",
  },
  {
    Icon: Users,
    title: "Omnichannel Sync",
    desc: "Right channel & time",
    color: "#0D9488",
    bg: "#F0FDFA",
  },
  {
    Icon: TrendingUp,
    title: "High Conversion",
    desc: "Zero lead leakage",
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
];

export const MultiChannelDripVisual = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const cardRefs = useRef([]);
  const rightCardRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [wiresCoords, setWiresCoords] = useState([]);

  // Active Drip Step Sequence: 0 (Day 1: WhatsApp) -> 1 (Day 3: RCS) -> 2 (Day 5: Email) -> 3 (Day 7: Instagram) -> 4 (Converted!)
  const [activeStep, setActiveStep] = useState(0);
  const [isConverted, setIsConverted] = useState(false);
  const isPausedRef = useRef(false);

  // Responsive scale observer (matching other visuals with base width 717px)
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

  const currentStepIdx = activeStep;
  const showConverted = isConverted;

  // Dynamically compute exact pixel-perfect vertical center coordinates outside boxes for all connector wires
  useEffect(() => {
    const updateCoords = () => {
      if (!canvasRef.current || !rightCardRef.current) return;
      const canvasRect = canvasRef.current.getBoundingClientRect();
      const rightCard = rightCardRef.current;
      const rightRect = rightCard.getBoundingClientRect();
      const currentScale = scale > 0 ? scale : 1;

      // Sits cleanly outside the left border of the right showcase card
      const cardX = (rightRect.left - canvasRect.left) / currentScale - 4.5;
      const cardY = (rightRect.top + rightRect.height / 2 - canvasRect.top) / currentScale;

      const newCoords = DRIP_STAGES.map((_, idx) => {
        const leftCard = cardRefs.current[idx];
        if (!leftCard) {
          const fallback = [
            { tierX: 341, tierY: 102 },
            { tierX: 324, tierY: 165 },
            { tierX: 307, tierY: 228 },
            { tierX: 290, tierY: 291 },
          ][idx];
          return { tierX: fallback.tierX, tierY: fallback.tierY, cardX, cardY };
        }
        const leftRect = leftCard.getBoundingClientRect();
        // Sits cleanly outside the right border of the left channel card
        const tierX = (leftRect.right - canvasRect.left) / currentScale + 4.5;
        const tierY = (leftRect.top + leftRect.height / 2 - canvasRect.top) / currentScale;
        return { tierX, tierY, cardX, cardY };
      });

      setWiresCoords(newCoords);
    };

    updateCoords();
    const timer = setTimeout(updateCoords, 50);
    window.addEventListener("resize", updateCoords);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateCoords);
    };
  }, [currentStepIdx, scale]);

  // Automatic timed drip sequence transitioning every few seconds smoothly
  // Pauses automatically if the user hovers or touches the right showcase card on any device
  useEffect(() => {
    let timeoutId = null;

    const scheduleNext = (delay, nextPhase) => {
      timeoutId = setTimeout(() => {
        if (isPausedRef.current) {
          // If paused by hover/touch, poll every 300ms without advancing phase
          scheduleNext(300, nextPhase);
          return;
        }
        runPhase(nextPhase);
      }, delay);
    };

    const runPhase = (phase) => {
      if (phase === 0) {
        // Stage 0: WhatsApp (3000ms)
        setActiveStep(0);
        setIsConverted(false);
        scheduleNext(3000, 1);
      } else if (phase === 1) {
        // Stage 1: RCS (3000ms)
        setActiveStep(1);
        setIsConverted(false);
        scheduleNext(3000, 2);
      } else if (phase === 2) {
        // Stage 2: Email (3000ms)
        setActiveStep(2);
        setIsConverted(false);
        scheduleNext(3000, 3);
      } else if (phase === 3) {
        // Stage 3: Instagram Direct (3000ms)
        setActiveStep(3);
        setIsConverted(false);
        scheduleNext(3000, 4);
      } else if (phase === 4) {
        // Stage 4: Converted Customers Outcome (3000ms)
        setActiveStep(3);
        setIsConverted(true);
        scheduleNext(3000, 5);
      } else if (phase === 5) {
        // Stage 5: Hide Converted briefly before restarting loop (600ms)
        setActiveStep(3);
        setIsConverted(false);
        scheduleNext(600, 0);
      }
    };

    runPhase(0);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="h-full flex flex-col justify-start rounded-[16px] border border-slate-200/80 bg-gradient-to-br from-[#FAFCFF] via-[#F8FAFC] to-[#F1F5F9]/60 pt-4 sm:pt-7 lg:pt-8 px-2 sm:px-5 lg:px-6 pb-2.5 sm:pb-5 lg:pb-6 shadow-xs relative overflow-hidden font-sans">
      {/* Top Header Row: Title & Subtitle (100% matched with Omnichannel Lead Capture) */}
      <div className="w-full max-w-[717px] mx-auto text-center mt-0">
        <h3 className="mt-0! mb-0! text-[16px]! sm:text-[21px]! lg:text-[23px]! font-extrabold! tracking-tight! text-[#071B4D]! leading-tight! text-center!">
          Multi-Channel Drip & Nurture
        </h3>
        <p className="mt-1.5! sm:mt-2! mb-0! text-[12.5px]! sm:text-[14.5px]! lg:text-[15.5px]! text-slate-500! font-normal! leading-relaxed! text-center! max-w-[550px]! mx-auto!">
          The right message, on the right channel, at the right time — turning leads into loyal customers.
        </p>
      </div>

      {/* ========================================================================= */}
      {/* RESPONSIVE SCALED CANVAS CONTAINER (717px Canvas Width)                   */}
      {/* ========================================================================= */}
      <div
        ref={containerRef}
        className="mt-[21px] sm:mt-[29.5px] lg:mt-[31.5px] mb-1 sm:mb-0 w-full flex justify-center relative overflow-hidden"
        style={{ height: scale < 1 ? `${Math.round(530 * scale)}px` : "auto" }}
      >
        <div
          ref={canvasRef}
          style={{
            transform: scale < 1 ? `scale(${scale})` : "none",
            transformOrigin: "top center",
            width: "717px",
          }}
          className="flex flex-col justify-between shrink-0 select-none relative h-[530px] pb-0.5"
        >
          {/* ========================================================================= */}
          {/* SVG CONNECTOR WIRES: Clean Inactive & Active Solid Anchor Dots & Wires     */}
          {/* Sits cleanly outside the boxes, connecting exact vertical centers          */}
          {/* ========================================================================= */}
          <svg
            className="absolute top-0 left-0 w-[717px] h-[530px] pointer-events-none z-20"
            viewBox="0 0 717 530"
            fill="none"
          >
            {DRIP_STAGES.map((stage, idx) => {
              const isActive = currentStepIdx === idx;
              const fallback = [
                { tierX: 341, tierY: 102 },
                { tierX: 324, tierY: 165 },
                { tierX: 307, tierY: 228 },
                { tierX: 290, tierY: 291 },
              ][idx];
              const coords = wiresCoords[idx] || fallback;
              const tierX = Number.isFinite(coords?.tierX) ? coords.tierX : fallback.tierX;
              const tierY = Number.isFinite(coords?.tierY) ? coords.tierY : fallback.tierY;
              const cardX = Number.isFinite(coords?.cardX) ? coords.cardX : 367.5;
              const cardY = Number.isFinite(coords?.cardY) ? coords.cardY : 250;

              const pathD = `M ${tierX} ${tierY} C ${tierX + 24} ${tierY}, ${cardX - 24} ${cardY}, ${cardX} ${cardY}`;

              return (
                <g key={`wire-stage-${stage.id}`}>
                  {/* Left Solid Anchor Dot: Cleanly outside right edge of channel card */}
                  <circle
                    cx={tierX}
                    cy={tierY}
                    r="3"
                    fill={isActive ? stage.channelColor : "#CBD5E1"}
                    className="transition-colors duration-300"
                  />

                  {/* Right Solid Anchor Dot: Cleanly outside left edge of showcase card */}
                  <circle
                    cx={cardX}
                    cy={cardY}
                    r="3"
                    fill={isActive ? stage.channelColor : "#CBD5E1"}
                    className="transition-colors duration-300"
                  />

                  {/* Curved Dashed Connector Line */}
                  <path
                    d={pathD}
                    stroke={isActive ? stage.channelColor : "#CBD5E1"}
                    strokeWidth={isActive ? 2.2 : 1.4}
                    strokeDasharray="4 4"
                    className="transition-all duration-300"
                  />

                  {/* Clean Solid Moving Dot along the active wire */}
                  {isActive && (
                    <circle r="3.5" fill={stage.channelColor}>
                      <animateMotion
                        path={pathD}
                        dur="1.2s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* ========================================================================= */}
          {/* MAIN INTERACTIVE SPLIT: Left 2D Funnel & Right Message Showcase Card      */}
          {/* Edge-to-edge flush across 717px canvas matching Omnichannel Card 1        */}
          {/* ========================================================================= */}
          <div className="w-full flex items-center justify-between px-0 z-10 mt-1 mb-1">
            {/* ----------------------------------------------------------------------- */}
            {/* LEFT COLUMN: Funnel Intake + Tapered 4-Tier Funnel Stack + Spout        */}
            {/* ----------------------------------------------------------------------- */}
            <div className="w-[340px] flex flex-col items-center shrink-0">
              {/* Top Intake Header: Full Width Rectangle Card matching first card */}
              <div className="w-[332px] h-[34px] bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl shadow-2xs flex items-center justify-center gap-2 mb-4">
                <div className="w-5 h-5 rounded-md bg-white border border-blue-200/80 flex items-center justify-center text-blue-600 shadow-2xs">
                  <Users size={11} />
                </div>
                <span className="text-[11.5px] font-black text-[#1D4ED8] tracking-tight leading-tight">
                  New Leads
                </span>
              </div>

              {/* 4 Tapered Geometric Drip Funnel Tier Cards with Bouncing Avatars touching top VALUE tier */}
              <div className="w-full flex flex-col items-center gap-2 relative">
                {/* 6 Animated Lead Avatars (WhatsApp, Instagram, Messenger, Website, Email, RCS) Bouncing with matching dot */}
                <div className="w-[332px] flex items-end justify-between px-1.5 -mb-2 z-30 relative pointer-events-none">
                  {ENTERING_COINS.map((coin) => {
                    const ChannelIcon = coin.channel;
                    return (
                      <div
                        key={coin.id}
                        style={{ animationDelay: coin.delay }}
                        className="flex flex-col items-center animate-bounce duration-1000 relative pointer-events-auto group cursor-pointer"
                      >
                        <div className="relative shrink-0 transition-transform duration-200 group-hover:scale-110">
                          {/* Larger Avatar Circle with pastel bg & initials */}
                          <span
                            className={`w-9.5 h-9.5 rounded-full flex items-center justify-center font-extrabold text-[12.5px] shrink-0 shadow-xs border-2 border-white ring-1 ring-slate-200/90 ${coin.avatarBg}`}
                          >
                            {coin.initials}
                          </span>
                          {/* Prominent corner micro channel badge */}
                          <span
                            className="absolute -bottom-0.5 -right-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-xs flex items-center justify-center border border-slate-100"
                            style={{ color: coin.channelColor }}
                          >
                            <ChannelIcon size={9.5} />
                          </span>
                        </div>

                        {/* Dark dot below avatar in matching channel color, directly touching first card */}
                        <div
                          className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 shadow-2xs"
                          style={{ backgroundColor: coin.channelColor }}
                        />
                      </div>
                    );
                  })}
                </div>
                {DRIP_STAGES.map((stage, idx) => {
                  const isActive = currentStepIdx === idx;
                  const ChannelIcon = stage.ChannelIcon;

                  // Geometric Funnel Tapering Widths (332px -> 298px -> 264px -> 230px)
                  const widths = ["w-[332px]", "w-[298px]", "w-[264px]", "w-[230px]"];
                  const tierWidth = widths[idx];

                  return (
                    <div
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      key={stage.id}
                      onClick={() => setActiveStep(idx)}
                      style={
                        isActive
                          ? {
                              borderColor: stage.channelColor,
                              backgroundColor: stage.channelBg,
                              boxShadow: `0 4px 18px ${stage.channelColor}35`,
                            }
                          : {}
                      }
                      className={`${tierWidth} h-[55px] rounded-xl px-2.5 sm:px-3 flex items-center justify-between transition-all duration-300 cursor-pointer relative ${
                        isActive
                          ? "border-2 scale-[1.02] z-20"
                          : "bg-white border border-slate-100/90 shadow-2xs"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {/* Light Background + Original Icon */}
                        <div
                          className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 shadow-2xs"
                          style={{
                            backgroundColor: stage.channelBg,
                            color: stage.channelColor,
                          }}
                        >
                          <ChannelIcon size={14} />
                        </div>
                        <div className="min-w-0 text-left">
                          <div className="text-[11.5px] font-bold text-slate-900 leading-tight truncate">
                            {stage.channelName}
                          </div>
                          <div
                            className={`text-[9px] leading-tight truncate mt-0.5 font-medium ${
                              isActive ? "text-slate-600" : "text-slate-400"
                            }`}
                          >
                            {stage.stageSubtitle}
                          </div>
                        </div>
                      </div>

                      {/* Right Badge: Days Tag (e.g. Day 1, Day 3, Day 5, Day 7) */}
                      <div className="flex items-center shrink-0">
                        <span
                          style={{
                            backgroundColor: stage.dayBadgeBg,
                            color: stage.dayBadgeColor,
                            borderColor: stage.dayBadgeBorder,
                          }}
                          className="text-[9px] font-extrabold px-2 py-0.5 rounded-full border shadow-2xs flex items-center gap-1"
                        >
                          <Clock size={8.5} />
                          {stage.dayBadge}
                        </span>
                      </div>
                    </div>
                  );
                })}

                {/* Funnel Spout Nozzle: 3 Converted Customer Avatars (Always visible) + Converted Customers Rectangle Card (Appears on last step) */}
                <div className="flex flex-col items-center justify-center mt-1.5 z-10 relative min-h-[64px]">
                  {/* 3 Customer Initial Avatars directly below 4th channel card (Always visible, matching top avatar size, bounces only during conversion step) */}
                  <div className="flex items-center gap-2 mb-1 z-10 relative">
                    {CONVERTED_COINS.map((coin, i) => (
                      <div
                        key={coin.id}
                        style={{
                          animationDelay: `${i * 150}ms`,
                        }}
                        className={`relative shrink-0 transition-all duration-300 ${
                          showConverted ? "animate-bounce" : ""
                        }`}
                      >
                        <span
                          className={`w-9.5 h-9.5 rounded-full flex items-center justify-center font-extrabold text-[12.5px] shrink-0 shadow-xs border-2 border-white ring-1 ring-slate-200/90 ${coin.avatarBg}`}
                        >
                          {coin.initials}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Converted Customers Rectangle Card matching the last channel card width (230px) */}
                  {/* Appears ONLY during the conversion phase after completing the last channel card, and smoothly disappears when restarting at WhatsApp */}
                  <div
                    style={{ transitionDelay: showConverted ? "150ms" : "0ms" }}
                    className={`w-[230px] mt-1.5 transition-all duration-400 ${
                      showConverted
                        ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                        : "opacity-0 -translate-y-2 scale-90 pointer-events-none"
                    }`}
                  >
                    <div className="w-full h-[34px] bg-emerald-50/90 border border-emerald-200/90 rounded-xl shadow-2xs flex items-center justify-center gap-2">
                      <div className="w-4.5 h-4.5 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-2xs">
                        <Check size={11} className="stroke-[3]" />
                      </div>
                      <span className="text-[11.5px] font-black text-emerald-800 tracking-tight leading-tight">
                        Converted Customers
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ----------------------------------------------------------------------- */}
            {/* RIGHT COLUMN: Single Compact Active Stage Showcase Card                 */}
            {/* ----------------------------------------------------------------------- */}
            <div className="w-[345px] flex flex-col items-center shrink-0 relative">
              {(() => {
                const activeStage = DRIP_STAGES[currentStepIdx] || DRIP_STAGES[0];
                const ActiveIcon = activeStage.ChannelIcon;

                return (
                  <div className="w-full flex flex-col items-center relative z-10">
                    {/* Active Stage Detail Card (Matching Omnichannel Lead Capture card structure) */}
                    <div
                      ref={rightCardRef}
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
                      onTouchCancel={() => {
                        isPausedRef.current = false;
                      }}
                      className="w-full h-[440px] bg-white rounded-[16px] border border-slate-200/80 p-3.5 shadow-sm transition-all duration-300 relative flex flex-col justify-between z-10"
                    >
                      {/* Card Top: Channel Identity (Clean header matching Omnichannel card header) */}
                      <div className="flex items-center justify-between pb-2 border-b border-slate-100 h-[34px] shrink-0">
                        <div className="flex items-center gap-2 min-w-0">
                          <div
                            className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 shadow-2xs"
                            style={{
                              backgroundColor: activeStage.channelBg,
                              color: activeStage.channelColor,
                            }}
                          >
                            <ActiveIcon size={13} />
                          </div>
                          <span className="text-[13.5px] font-extrabold text-[#071B4D] tracking-tight truncate">
                            {activeStage.channelName}
                          </span>
                        </div>
                      </div>

                      {/* Metrics Strip (Prominent 3-Column Stats placed above the message content) */}
                      <div className="grid grid-cols-3 gap-2 py-2 border-b border-slate-100 shrink-0 h-[60px]">
                        {/* Metric 1 */}
                        <div
                          style={{
                            backgroundColor: activeStage.metricBg,
                            borderColor: activeStage.metricBorder,
                          }}
                          className="rounded-lg p-1.5 border flex flex-col items-center justify-center text-center shadow-2xs h-full"
                        >
                          <span className="text-[8px] font-semibold text-slate-500 capitalize">
                            {activeStage.metricLabel.toLowerCase()} rate
                          </span>
                          <span
                            style={{ color: activeStage.metricColor }}
                            className="text-[13px] font-black leading-tight mt-0.5"
                          >
                            {activeStage.metricValue}
                          </span>
                        </div>

                        {/* Metric 2: Estimated Retention / Leads */}
                        <div className="bg-slate-50 rounded-lg p-1.5 border border-slate-200/70 flex flex-col items-center justify-center text-center shadow-2xs h-full">
                          <span className="text-[8px] font-semibold text-slate-500">
                            Leads
                          </span>
                          <span className="text-[13px] font-black text-[#071B4D] leading-tight mt-0.5">
                            {activeStage.leadCount}
                          </span>
                        </div>

                        {/* Metric 3: Response Speed */}
                        <div className="bg-slate-50 rounded-lg p-1.5 border border-slate-200/70 flex flex-col items-center justify-center text-center shadow-2xs h-full">
                          <span className="text-[8px] font-semibold text-slate-500">
                            Delivery
                          </span>
                          <span className="text-[13px] font-black text-emerald-600 leading-tight mt-0.5">
                            Instant
                          </span>
                        </div>
                      </div>

                      {/* Authentic WhatsApp Interactive Message Template (100% matched with actual WhatsApp Cloud API format) */}
                      {activeStage.channelType === "whatsapp" && (
                        <div className="bg-[#EFEAE2] rounded-xl p-2 sm:p-2.5 border border-[#E0D8CE] text-left flex-1 mt-1 flex flex-col justify-end relative overflow-hidden shadow-2xs">
                          {/* Chat Thread Container with Avatar aligned on Left */}
                          <div className="flex items-end gap-2 w-full">
                            {/* Named Avatar with Micro WhatsApp Badge (100% Matching Funnel Named Avatars) */}
                            <div className="relative shrink-0 mb-0.5">
                              <span className="w-7 h-7 rounded-full flex items-center justify-center font-extrabold text-[10px] shrink-0 shadow-xs border-2 border-white ring-1 ring-slate-200/90 bg-emerald-100 text-emerald-800">
                                VS
                              </span>
                              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-white shadow-2xs flex items-center justify-center border border-slate-100 text-[#25D366]">
                                <FaWhatsapp size={8} />
                              </span>
                            </div>

                            {/* Message Stack */}
                            <div className="flex flex-col gap-1.5 flex-1 max-w-[224px]">
                              {/* WhatsApp Chat Message Bubble */}
                              <div className="bg-white rounded-2xl rounded-tl-xs shadow-xs border border-[#E9EDEF] text-slate-800 text-[9px] overflow-hidden">
                                {/* WhatsApp Media Header Image with Workshop / Playbook Visual */}
                                <div className="w-full h-[105px] relative overflow-hidden shrink-0 bg-slate-900">
                                  <img
                                    src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=600&q=80"
                                    alt="AI Sales Playbook & Live Workshop"
                                    className="w-full h-full object-cover"
                                  />
                                  {/* Workshop Overlay Pill */}
                                  <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-xs text-white text-[7.5px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    <span>AI Sales Workshop</span>
                                  </div>
                                </div>

                                {/* Message Body Content */}
                                <div className="p-2.5">
                                  <p
                                    style={{ fontSize: "9px", lineHeight: "1.25" }}
                                    className="mt-0! mb-0! font-normal text-[#111B21] leading-snug! text-[9px]!"
                                  >
                                  Hi Rahul! 👋 Your <strong>AI Sales Playbook & Workshop</strong> is scheduled for{" "}
                                    <span className="underline font-semibold text-[#111B21]">
                                      10am tomorrow
                                    </span>.
                                    <br />
                                    <br />
                                    Get ready to discover practical ways to automate sales, engage leads faster, and improve conversions using AI.
                                    <br />
                                    <br />
                                    Tap below to <strong>test our live demo</strong>. Thank you!
                                  </p>

                                  {/* Footer: Tagline + Timestamp (Tight spacing matching RCS) */}
                                  <div className="flex items-end justify-between mt-1 text-[8px] text-[#667781] leading-tight">
                                    <span className="text-[#667781] text-[8px]">Vertex Suite: Your gateway to AI sales!™</span>
                                    <span className="text-[8px] text-[#8696A0] ml-2 shrink-0">2:25 PM</span>
                                  </div>
                                </div>

                                {/* WhatsApp Stacked Full-Width Action Buttons (Font size matching Instagram Direct) */}
                                <div className="border-t border-[#E9EDEF] divide-y divide-[#E9EDEF]">
                                  <button
                                    type="button"
                                    style={{ fontSize: "8.5px", lineHeight: "1.2" }}
                                    className="w-full py-1.5 px-3 hover:bg-[#F5F6F6] text-[#00A884] font-bold text-[8.5px]! flex items-center justify-center gap-1.5 cursor-pointer transition-colors leading-snug"
                                  >
                                    <ExternalLink size={11} className="text-[#00A884]" />
                                    <span>Test Live Demo</span>
                                  </button>
                                  <button
                                    type="button"
                                    style={{ fontSize: "8.5px", lineHeight: "1.2" }}
                                    className="w-full py-1.5 px-3 hover:bg-[#F5F6F6] text-[#00A884] font-bold text-[8.5px]! flex items-center justify-center gap-1.5 cursor-pointer transition-colors leading-snug"
                                  >
                                    <Reply size={11} className="text-[#00A884]" />
                                    <span>Talk to Specialist</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeStage.channelType === "rcs" && (
                        <div className="bg-[#F8FAFC] rounded-xl p-2 sm:p-2.5 border border-slate-200/70 text-left flex-1 mt-1 flex flex-col justify-end relative overflow-hidden shadow-2xs">
                          {/* Chat Thread Container with Avatar aligned on Left */}
                          <div className="flex items-end gap-2 w-full">
                            {/* Named Avatar with Micro RCS/Messages Badge (100% Matching Funnel Named Avatars) */}
                            <div className="relative shrink-0 mb-0.5">
                              <span className="w-7 h-7 rounded-full flex items-center justify-center font-extrabold text-[10px] shrink-0 shadow-xs border-2 border-white ring-1 ring-slate-200/90 bg-sky-100 text-sky-800">
                                VS
                              </span>
                              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-white shadow-2xs flex items-center justify-center border border-slate-100 text-[#1A73E8]">
                                <SiGooglemessages size={8} />
                              </span>
                            </div>

                            {/* Message Stack (Matching Instagram Direct Width & Layout) */}
                            <div className="flex flex-col gap-1.5 flex-1 max-w-[224px]">
                              {/* RCS Standalone Rich Card */}
                              <div className="bg-white rounded-xl overflow-hidden border border-slate-200/80 shadow-xs flex flex-col justify-between">
                                {/* Rich Card Top Video Header with Centered Play Button (Enlarged Height) */}
                                <div className="w-full h-[110px] relative overflow-hidden shrink-0 bg-slate-900 group cursor-pointer">
                                  <img
                                    src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=600&q=80"
                                    alt="Grow your revenue"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  />
                                  {/* Video Play Button Overlay at Center */}
                                  <div className="absolute inset-0 flex items-center justify-center bg-black/25 backdrop-blur-[0.5px]">
                                    <div className="w-9 h-9 rounded-full bg-white/95 text-slate-950 shadow-md flex items-center justify-center pl-0.5 group-hover:scale-110 transition-transform">
                                      <Play size={14} className="fill-slate-950 stroke-[2.5]" />
                                    </div>
                                  </div>
                                </div>

                                {/* Card Content Body (Font size matching Instagram Direct) */}
                                <div className="p-2.5">
                                  <h4
                                    style={{ fontSize: "9px", lineHeight: "1.25" }}
                                    className="text-[9px]! font-bold! text-slate-950! leading-snug! mb-1!"
                                  >
                                    Grow your revenue faster!
                                  </h4>
                                  <p
                                    style={{ fontSize: "9px", lineHeight: "1.25" }}
                                    className="mt-0! mb-0! text-[9px]! text-slate-600! font-medium! leading-snug!"
                                  >
                                    Hey Rahul, discover how{" "}
                                    <span className="font-semibold text-[#111B21]">
                                      200+ high-growth brands
                                    </span>{" "}
                                    use Vertex Suite to automate up to{" "}
                                    <span className="font-semibold text-[#111B21]">
                                      80% of sales workflows
                                    </span>
                                    .
                                    <br />
                                    <br />
                                    Engage leads instantly, automate follow-ups, and{" "}
                                    <span className="font-semibold text-[#111B21]">
                                      double conversions
                                    </span>{" "}
                                    across WhatsApp and multiple channels.
                                  </p>
                                </div>

                                {/* Stacked Full-Width Action Buttons (Font size matching Instagram Direct) */}
                                <div className="border-t border-slate-200/80 divide-y divide-slate-200/80">
                                  <button
                                    type="button"
                                    style={{ fontSize: "8.5px", lineHeight: "1.2" }}
                                    className="w-full py-1.5 px-3 text-center text-[8.5px]! font-bold! text-[#E65100] hover:bg-slate-50 cursor-pointer transition-colors leading-snug"
                                  >
                                    View Case Studies
                                  </button>
                                  <button
                                    type="button"
                                    style={{ fontSize: "8.5px", lineHeight: "1.2" }}
                                    className="w-full py-1.5 px-3 text-center text-[8.5px]! font-bold! text-[#E65100] hover:bg-slate-50 cursor-pointer transition-colors leading-snug"
                                  >
                                    Compare Plans
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {activeStage.channelType === "email" && (
                        <div className="bg-slate-50/95 rounded-xl p-2.5 border border-slate-200/90 text-left flex-1 mt-2 flex flex-col justify-between relative shadow-2xs">
                          {/* Header info (From & Subject) outside the white box */}
                          <div className="mb-2 px-1 space-y-0.5">
                            <div className="text-[9.5px] text-slate-600 leading-snug">
                              <span className="font-semibold text-slate-400">From: </span>
                              <span className="font-bold text-[#071B4D]">growth@vertexsuite.com</span>
                            </div>
                            <div className="text-[9.5px] text-slate-600 leading-snug">
                              <span className="font-semibold text-slate-400">Subject: </span>
                              <span className="font-bold text-[#071B4D]">⚡ Are you losing 60% of leads before follow-up?</span>
                            </div>
                          </div>

                          {/* Email Body Card */}
                          <div className="bg-white rounded-lg p-3 border border-slate-200/80 shadow-xs flex-1 flex flex-col justify-between">
  <div>
    <p
      style={{
        fontSize: "10px",
        lineHeight: "1.35",
        marginBottom: "0",
      }}
      className="mt-0! mb-0! text-[10px]! sm:text-[10.5px]! text-slate-700! font-medium!"
    >
      Hey Rahul,{" "}
      <span className="font-bold text-slate-950">
        speed to lead determines 78% of conversions.
      </span>
      <br />
      <br />
      Vertex Suite helps your team engage leads instantly, automate
      follow-ups, and keep every opportunity moving.
      <br />
      <br />
      Imagine closing{" "}
      <span className="font-bold text-slate-950">
        2x more deals
      </span>{" "}
      without adding more sales reps.
    </p>
  </div>

  {/* Primary Email CTA Button */}
  <div className="mt-[7px]">
    <div className="w-full py-1.5 px-3 rounded-lg bg-gradient-to-r from-rose-600 to-amber-600 text-white text-[10px] font-bold flex items-center justify-center gap-1.5 shadow-xs hover:brightness-105 cursor-pointer transition-all">
      <span>Calculate Revenue ROI</span>
      <ArrowRight size={11} />
    </div>
  </div>

  {/* Footer */}
  <div className="pt-[5px] mt-[5px] border-t border-slate-100 flex items-center justify-between text-[8px] text-slate-400">
    <span>10:14 AM</span>
    <span className="underline cursor-pointer hover:text-slate-600">
      Unsubscribe
    </span>
  </div>
</div>
                        </div>
                      )}

                      {activeStage.channelType === "instagram" && (
                        <div className="bg-[#F8FAFC] rounded-xl p-2 sm:p-2.5 border border-slate-200/70 text-left flex-1 mt-1 flex flex-col justify-end relative overflow-hidden shadow-2xs">
                          {/* Chat Thread Container with Avatar aligned on Left */}
                          <div className="flex items-end gap-2 w-full">
                            {/* Named Avatar with Micro Instagram Badge (100% Matching Funnel Named Avatars) */}
                            <div className="relative shrink-0 mb-0.5">
                              <span className="w-7 h-7 rounded-full flex items-center justify-center font-extrabold text-[10px] shrink-0 shadow-xs border-2 border-white ring-1 ring-slate-200/90 bg-pink-100 text-pink-800">
                                VS
                              </span>
                              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-white shadow-2xs flex items-center justify-center border border-slate-100 text-[#E1306C]">
                                <FaInstagram size={8} />
                              </span>
                            </div>

                            {/* Message Stack (Reduced Width, Compact Proportions & Clean Spacing) */}
                            <div className="flex flex-col gap-1.5 flex-1 max-w-[224px]">
                              {/* Incoming DM text pill */}
                              <div className="self-start bg-[#EFEFEF] py-1 px-2.5 rounded-2xl rounded-tl-xs shadow-2xs">
                                <p
                                  style={{ fontSize: "9px", lineHeight: "1.25" }}
                                  className="mt-0! mb-0! text-[9px]! font-bold! text-slate-900! leading-snug!"
                                >
                                  🎁 Exclusive VIP Reward Just for You!
                                </p>
                              </div>

                              {/* Offer Card Container */}
                              <div className="bg-[#F4F4F5] rounded-xl overflow-hidden border border-slate-200/80 shadow-2xs flex flex-col text-left w-full">
                                {/* Blue Header Graphic with Scalloped % Badges (Enlarged to 88px to fill upper space) */}
                                <div className="bg-[#E2EFFD] h-[88px] relative overflow-hidden flex items-center justify-center shrink-0">
                                  <svg
                                    viewBox="0 0 200 88"
                                    className="w-full h-full object-cover"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    {/* Left Soft Circle & Scalloped Badge */}
                                    <circle cx="44" cy="44" r="32" fill="#CBE4FC" />
                                    <g transform="translate(18, 18) scale(0.8)">
                                      <polygon
                                        points="32,6 37.7,10.8 45,9.5 48.6,15.7 54.5,17.5 55.4,24.7 58,32 55.4,39.3 54.5,46.5 48.6,48.3 45,54.5 37.7,53.2 32,58 26.3,53.2 19,54.5 15.4,48.3 9.5,46.5 8.6,39.3 6,32 8.6,24.7 9.5,17.5 15.4,15.7 19,9.5 26.3,10.8"
                                        fill="#0084FF"
                                      />
                                      <text
                                        x="32"
                                        y="34"
                                        fill="white"
                                        fontSize="22"
                                        fontWeight="800"
                                        fontFamily="sans-serif"
                                        textAnchor="middle"
                                        dominantBaseline="central"
                                      >
                                        %
                                      </text>
                                    </g>

                                    {/* Top Right Soft Circle & Scalloped Badge */}
                                    <circle cx="156" cy="22" r="18" fill="#CBE4FC" />
                                    <g transform="translate(141, 7) scale(0.48)">
                                      <polygon
                                        points="32,6 37.7,10.8 45,9.5 48.6,15.7 54.5,17.5 55.4,24.7 58,32 55.4,39.3 54.5,46.5 48.6,48.3 45,54.5 37.7,53.2 32,58 26.3,53.2 19,54.5 15.4,48.3 9.5,46.5 8.6,39.3 6,32 8.6,24.7 9.5,17.5 15.4,15.7 19,9.5 26.3,10.8"
                                        fill="#0084FF"
                                      />
                                      <text
                                        x="32"
                                        y="34"
                                        fill="white"
                                        fontSize="22"
                                        fontWeight="800"
                                        fontFamily="sans-serif"
                                        textAnchor="middle"
                                        dominantBaseline="central"
                                      >
                                        %
                                      </text>
                                    </g>

                                    {/* Bottom Right Peeking Soft Circle & Scalloped Badge */}
                                    <circle cx="148" cy="74" r="30" fill="#CBE4FC" />
                                    <g transform="translate(124, 50) scale(0.72)">
                                      <polygon
                                        points="32,6 37.7,10.8 45,9.5 48.6,15.7 54.5,17.5 55.4,24.7 58,32 55.4,39.3 54.5,46.5 48.6,48.3 45,54.5 37.7,53.2 32,58 26.3,53.2 19,54.5 15.4,48.3 9.5,46.5 8.6,39.3 6,32 8.6,24.7 9.5,17.5 15.4,15.7 19,9.5 26.3,10.8"
                                        fill="#0084FF"
                                      />
                                      <text
                                        x="32"
                                        y="34"
                                        fill="white"
                                        fontSize="21"
                                        fontWeight="800"
                                        fontFamily="sans-serif"
                                        textAnchor="middle"
                                        dominantBaseline="central"
                                      >
                                        %
                                      </text>
                                    </g>
                                  </svg>
                                </div>

                                {/* Offer Details Area with Clean Vertical Spacing */}
                                <div className="p-2 bg-[#F4F4F5] flex flex-col justify-between">
  <div>
    {/* Headline */}
    <p
      style={{ fontSize: "9px", lineHeight: "1.25", marginBottom: "4px"}}
      className="mt-0! mb-1.5! text-[9px]! font-bold! text-slate-950! leading-snug!"
    >
      🪔 Celebrate Diwali with an exclusive festive offer on all Vertex Suite plans.
    </p>
     
    {/* Checklist */}
    <div className="space-y-1 my-1.5 text-[9px] text-slate-800 font-medium">
      <div className="flex items-center gap-1.5 leading-snug">
      
        <span>🎁</span>
        <span>Exclusive Diwali savings</span>
      </div>

      <div className="flex items-center gap-1.5 leading-snug">
        <span>✨</span>
        <span>Valid on all plans</span>
      </div>

      <div className="flex items-center gap-1.5 leading-snug">
        <span>⏳</span>
        <span>Limited-time festive offer</span>
      </div>
    </div>

    {/* CTA */}
    <p
      style={{ fontSize: "9px", lineHeight: "1.25" }}
      className="mt-1.5! mb-1! text-[9px]! font-bold! text-rose-600! leading-snug!"
    >
      Light up your growth this Diwali — claim your offer today!
    </p>
  </div>

  {/* Action Buttons */}
  <div className="mt-1.5 flex flex-col gap-1">
    <button
      type="button"
      style={{ fontSize: "8.5px", lineHeight: "1.2" }}
      className="w-full py-1 px-3 rounded-full bg-white hover:bg-slate-50 text-slate-950! font-bold! text-[8.5px]! shadow-2xs border border-slate-200/90 text-center cursor-pointer transition-colors leading-snug"
    >
      Reveal offer
    </button>

    <button
      type="button"
      style={{ fontSize: "8.5px", lineHeight: "1.2" }}
      className="w-full py-1 px-3 rounded-full bg-white hover:bg-slate-50 text-slate-950! font-bold! text-[8.5px]! shadow-2xs border border-slate-200/90 text-center cursor-pointer transition-colors leading-snug"
    >
      Claim Diwali Deal
    </button>
  </div>
</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* BOTTOM FEATURE CARDS BAR: 4 Automated Nurture Benefits (Center Aligned)   */}
          {/* ========================================================================= */}
          <div className="w-full grid grid-cols-4 gap-2.5 px-0 mt-auto pt-1.5 pb-0.5 z-10 border-t border-slate-200/70">
            {BOTTOM_FEATURES.map((feat) => {
              const Icon = feat.Icon;
              return (
                <div
                  key={feat.title}
                  className="bg-white rounded-xl p-2 sm:p-2.5 border border-slate-200/80 shadow-2xs flex items-center justify-center gap-2 text-center transition-all duration-200 hover:shadow-xs hover:border-slate-300"
                >
                  <div
                    style={{ color: feat.color, backgroundColor: feat.bg }}
                    className="w-6.5 h-6.5 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center shrink-0 border border-slate-100"
                  >
                    <Icon size={13} />
                  </div>
                  <div className="min-w-0 text-center">
                    <span className="block text-[11px] font-bold text-slate-900 truncate leading-tight text-center">
                      {feat.title}
                    </span>
                    <span className="block text-[8.5px] text-slate-400 font-medium truncate leading-tight mt-0.5 text-center">
                      {feat.desc}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MultiChannelDripVisual;
