"use client";

import { sitePath } from "../utils/sitePath.js";
import { useState, useEffect, useRef } from "react";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookMessenger,
  FaLinkedinIn,
  FaEnvelope,
} from "react-icons/fa";
import {
  Zap,
  TrendingUp,
  Target,
  Brain,
  BarChart3,
  Tag,
  Users,
  Check,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  Bot,
  Building2,
  Headphones,
  Handshake,
  UserCheck,
  Split,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Top 3 Main Incoming Channels Data (WhatsApp, Instagram, Messenger)*/
/* ------------------------------------------------------------------ */
const TOP_CHANNELS = [
  {
    id: "ch_wa",
    name: "WhatsApp",
    Icon: FaWhatsapp,
    color: "#25D366",
    darkBorder: "#059669",
    bgLight: "#ECFDF5",
    borderColor: "#A7F3D0",
    nameLead: "Alex Carter",
    initials: "AC",
    avatarBg: "bg-emerald-100 text-emerald-800",
    msg: "Hi! We're a 200+ person company. Can I get a demo of your enterprise plan?",
    time: "10:14 AM",
    targetRouteIndex: 0,
    routeKey: "enterprise",
  },
  {
    id: "ch_ig",
    name: "Instagram",
    Icon: FaInstagram,
    color: "#E1306C",
    darkBorder: "#BE185D",
    bgLight: "#FDF2F8",
    borderColor: "#FBCFE8",
    nameLead: "Priya Sharma",
    initials: "PS",
    avatarBg: "bg-pink-100 text-pink-800",
    msg: "Is there a free trial? Want to test this for my small team.",
    time: "10:16 AM",
    targetRouteIndex: 1,
    routeKey: "trial",
  },
  {
    id: "ch_fb",
    name: "Messenger",
    Icon: FaFacebookMessenger,
    color: "#0084FF",
    darkBorder: "#1D4ED8",
    bgLight: "#EFF6FF",
    borderColor: "#BFDBFE",
    nameLead: "Daniel Kim",
    initials: "DK",
    avatarBg: "bg-blue-100 text-blue-800",
    msg: "I'm having trouble setting up my account. Can you help?",
    time: "10:17 AM",
    targetRouteIndex: 2,
    routeKey: "support",
  },
];

/* ------------------------------------------------------------------ */
/*  Bottom 3 Destination Outcome Cards Data                           */
/* ------------------------------------------------------------------ */
const ROUTE_DESTINATIONS = [
  {
    id: "enterprise",
    categoryTitle: "Enterprise Demo",
    categorySubtitle: "High-value opportunity",
    BadgeIcon: Building2,
    badgeColor: "#25D366",
    badgeBg: "#ECFDF5",
    badgeBorder: "#A7F3D0",
    channelIcon: FaWhatsapp,
    channelColor: "#25D366",
    leadName: "Alex Carter",
    company: "Acme Enterprises",
    initials: "AC",
    avatarBg: "bg-emerald-100 text-emerald-800",
    time: "10:14 AM",
    score: "92",
    scoreBg: "#ECFDF5",
    scoreColor: "#059669",
    scoreBorder: "#A7F3D0",
    quote: '"We\'re a 200+ person company. Can I get a demo of your enterprise plan?"',
    agentName: "Elena Vance",
    agentRole: "Senior Account Exec",
    agentTeam: "Enterprise Sales Team",
    agentInitials: "EV",
    agentAvatarBg: "bg-slate-100 text-slate-800",
  },
  {
    id: "trial",
    categoryTitle: "Trial / SMB Inquiry",
    categorySubtitle: "Product-led growth",
    BadgeIcon: Users,
    badgeColor: "#E1306C",
    badgeBg: "#FDF2F8",
    badgeBorder: "#FBCFE8",
    channelIcon: FaInstagram,
    channelColor: "#E1306C",
    leadName: "Priya Sharma",
    company: "Indie Studio",
    initials: "PS",
    avatarBg: "bg-pink-100 text-pink-800",
    time: "10:16 AM",
    score: "81",
    scoreBg: "#FDF2F8",
    scoreColor: "#E1306C",
    scoreBorder: "#FBCFE8",
    quote: '"Is there a free trial? Want to test this for my small team."',
    agentName: "Ryan Lee",
    agentRole: "Growth Sales Rep",
    agentTeam: "SMB Sales Team",
    agentInitials: "RL",
    agentAvatarBg: "bg-slate-100 text-slate-800",
  },
  {
    id: "support",
    categoryTitle: "Support / Onboarding",
    categorySubtitle: "Get customers to success",
    BadgeIcon: Headphones,
    badgeColor: "#0084FF",
    badgeBg: "#EFF6FF",
    badgeBorder: "#BFDBFE",
    channelIcon: FaFacebookMessenger,
    channelColor: "#0084FF",
    leadName: "Daniel Kim",
    company: "Product User",
    initials: "DK",
    avatarBg: "bg-blue-100 text-blue-800",
    time: "10:17 AM",
    score: "76",
    scoreBg: "#EFF6FF",
    scoreColor: "#0084FF",
    scoreBorder: "#BFDBFE",
    quote: '"I\'m having trouble setting up my account. Can you help?"',
    agentName: "Karen Patel",
    agentRole: "Customer Success",
    agentTeam: "Success Team",
    agentInitials: "KP",
    agentAvatarBg: "bg-slate-100 text-slate-800",
  },
];

/* ------------------------------------------------------------------ */
/*  AI Qualification Decision Stepper: 3 on Left, 3 on Right          */
/*  (Checklist timeline matching Broadcast and Targeting visual)      */
/* ------------------------------------------------------------------ */
const AI_CAPABILITIES_LEFT = [
  { step: 1, label: "Intent Recognition", desc: "Purchase scope & needs", Icon: Brain },
  { step: 2, label: "Budget & Authority", desc: "Team size & budget tier", Icon: BarChart3 },
  { step: 3, label: "Timeline Analysis", desc: "Urgency & rollout speed", Icon: Zap },
];

const AI_CAPABILITIES_RIGHT = [
  { step: 4, label: "Team Availability", desc: "Live reps & capacity", Icon: Users },
  { step: 5, label: "Skill-Based Match", desc: "Enterprise vs SMB rep", Icon: Target },
  { step: 6, label: "CRM Sync & Log", desc: "Instant lead enrichment", Icon: Tag },
];

export const AIQualificationBotVisual = () => {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);

  // Active cyclical flow index (0: WhatsApp -> Enterprise, 1: Instagram -> Trial, 2: LinkedIn -> Partnership)
  const [activeCycleIdx, setActiveCycleIdx] = useState(0);
  const [animationStage, setAnimationStage] = useState("channel_active"); // "channel_active" -> "hub_processing" -> "destination_routed"

  const [evalStep, setEvalStep] = useState(0); // 0=idle, 1=tier 1 logic, 2=tier 2 logic, 3=tier 3 logic, 4=all verified

  // Responsive scale observer (matching OmnichannelLeadCaptureVisual & BroadcastAndTargetingVisual)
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

  // Multi-stage automated live workflow orchestration (Sequential step-by-step verification across all 6 criteria)
  useEffect(() => {
    let t1, t2, t3, te2, te3, te4, te5, te6, te7;

    // Stage 1: Channel sends incoming message (0 - 1.6s)
    setAnimationStage("channel_active");
    setEvalStep(0);

    // Stage 2: Center AI Hub actively evaluates each of the 6 qualification rules one by one (1.6s - 5.8s)
    t1 = setTimeout(() => {
      setAnimationStage("hub_processing");
      setEvalStep(1); // Step 1: Intent Recognition (1.6s)
    }, 1600);

    te2 = setTimeout(() => {
      setEvalStep(2); // Step 2: Budget & Authority (2.2s)
    }, 2200);

    te3 = setTimeout(() => {
      setEvalStep(3); // Step 3: Timeline Analysis (2.8s)
    }, 2800);

    te4 = setTimeout(() => {
      setEvalStep(4); // Step 4: Team Availability (3.4s)
    }, 3400);

    te5 = setTimeout(() => {
      setEvalStep(5); // Step 5: Skill-Based Match (4.0s)
    }, 4000);

    te6 = setTimeout(() => {
      setEvalStep(6); // Step 6: CRM Sync & Log (4.6s)
    }, 4600);

    te7 = setTimeout(() => {
      setEvalStep(7); // All 6 criteria verified by AI Bot - Routing Decided (5.2s)
    }, 5200);

    // Stage 3: Lead routed to bottom destination card & assigned (5.8s - 9.0s)
    t2 = setTimeout(() => {
      setAnimationStage("destination_routed");
    }, 5800);

    // Next Cycle (9.0s per lead flow)
    t3 = setTimeout(() => {
      setActiveCycleIdx((prev) => (prev + 1) % 3);
    }, 9000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(te2);
      clearTimeout(te3);
      clearTimeout(te4);
      clearTimeout(te5);
      clearTimeout(te6);
      clearTimeout(te7);
    };
  }, [activeCycleIdx]);

  const safeCycleIdx = activeCycleIdx % TOP_CHANNELS.length;
  const activeChannel = TOP_CHANNELS[safeCycleIdx] || TOP_CHANNELS[0];
  const activeDestinationIdx = activeChannel?.targetRouteIndex ?? 0;

  return (
    <div className="h-full flex flex-col justify-start rounded-[16px] border border-slate-200/80 bg-gradient-to-br from-[#FAFCFF] via-[#F8FAFC] to-[#F1F5F9]/60 pt-4 sm:pt-7 lg:pt-8 px-2 sm:px-5 lg:px-6 pb-2.5 sm:pb-5 lg:pb-6 shadow-xs relative overflow-hidden">
      {/* Top Header Row: Title & Subtitle (100% matched with Omnichannel & Broadcast cards) */}
      <div className="w-full max-w-[717px] mx-auto text-center mt-0">
        <h3 className="mt-0! mb-0! text-[16px]! sm:text-[21px]! lg:text-[23px]! font-extrabold! tracking-tight! text-[#071B4D]! leading-tight! text-center!">
          AI Qualification & Smart Routing
        </h3>
        <p className="mt-2! sm:mt-3! mb-0! text-[12.5px]! sm:text-[14.5px]! lg:text-[15.5px]! text-slate-500! font-normal! leading-relaxed! text-center! max-w-[550px]! mx-auto!">
          Analyzes every incoming conversation in real time, scores purchase intent, and routes to the right team instantly.
        </p>
      </div>

      {/* Responsive Scaled Showcase Wrapper (Total height 555px) */}
      <div
        ref={containerRef}
        className="mt-4.5 sm:mt-7 lg:mt-8 mb-2 sm:mb-0 w-full flex justify-center relative overflow-hidden"
        style={{ height: scale < 1 ? `${Math.round(555 * scale)}px` : "auto" }}
      >
        <div
          style={{
            transform: scale < 1 ? `scale(${scale})` : "none",
            transformOrigin: "top center",
            width: "717px",
          }}
          className="flex flex-col items-center justify-between shrink-0 select-none relative h-[555px]"
        >
          {/* ========================================================================= */}
          {/* SECTION 1: TOP 3 MAIN INCOMING CHANNELS ROW (Compact Clean Padding)       */}
          {/* ========================================================================= */}
          <div className="w-full grid grid-cols-3 gap-3 z-10 pt-0.5 px-1">
            {TOP_CHANNELS.map((ch, idx) => {
              const ChannelIcon = ch.Icon;
              const isLeadActive = safeCycleIdx === idx;
              return (
                <div
                  key={ch.id}
                  style={{
                    backgroundColor: ch.bgLight,
                    borderColor: isLeadActive ? ch.color : ch.borderColor || `${ch.color}28`,
                    borderWidth: isLeadActive ? "2px" : "1px",
                    boxShadow: isLeadActive
                      ? `0 4px 18px ${ch.color}35`
                      : undefined,
                  }}
                  className={`group relative rounded-xl p-2 sm:px-2.5 flex flex-col justify-between transition-all duration-300 h-[114px] shadow-sm hover:shadow-md ${
                    isLeadActive
                      ? "ring-1 ring-white/60"
                      : "opacity-95 hover:opacity-100"
                  }`}
                >
                  {/* Channel Top Header: Icon + Name (Height 22px) */}
                  <div className="flex items-center justify-between gap-1 shrink-0 h-[22px]">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <div
                        style={{ color: ch.color, borderColor: `${ch.color}25` }}
                        className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 bg-white border shadow-2xs"
                      >
                        <ChannelIcon size={14} />
                      </div>
                      <span className="text-[12px] sm:text-[12.5px] font-extrabold text-[#071B4D] truncate leading-tight">
                        {ch.name}
                      </span>
                    </div>
                  </div>

                  {/* Message Bubble (Crisp white on tinted background with subtle border & shadow) */}
                  <div className="bg-white/95 rounded-lg p-1.5 sm:px-2 border border-slate-100/90 shadow-2xs flex items-center gap-2 min-w-0 h-[64px] shrink-0 overflow-hidden">
                    <span
                      className={`w-6.5 h-6.5 rounded-full flex items-center justify-center font-extrabold text-[9.5px] shrink-0 shadow-2xs ${ch.avatarBg}`}
                    >
                      {ch.initials}
                    </span>
                    <span
                      style={{ fontSize: "10px", lineHeight: "1.35" }}
                      className="text-slate-700 font-medium flex-1 min-w-0 block"
                    >
                      {ch.msg}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ========================================================================= */}
          {/* SVG CONNECTOR WIRES: Top Channels -> Center Hub, Side Logics & Hub -> Destinations */}
          {/* ========================================================================= */}
          <svg
            className="absolute top-0 left-0 w-[717px] h-[555px] pointer-events-none z-20"
            viewBox="0 0 717 555"
            fill="none"
          >
            {/* Top 3 Connecting Curves into Center Hub (Landing cleanly on top border outside AI Bot square) */}
            {TOP_CHANNELS.map((ch, idx) => {
              const startX = idx === 0 ? 119 : idx === 1 ? 358.5 : 598;
              const startY = 119; // Cleanly outside the bottom edge of top channel cards (Card bottom Y=116, Dot top Y=116)
              const endX = idx === 0 ? 338 : idx === 1 ? 358.5 : 379; // Strictly within flat top border (313.5 - 403.5)
              const endY = 189; // Touching outside top border of AI Bot square (Y=189, outside square border)
              const isCurvedActive = safeCycleIdx === idx;
              const activeWireColor = ch.color;

              return (
                <g key={`top-wire-${ch.id}`}>
                  {/* Anchor Dots at connection endpoints */}
                  <circle cx={startX} cy={startY} r="3" fill={isCurvedActive ? activeWireColor : "#CBD5E1"} opacity={isCurvedActive ? 1 : 0.6} />
                  <circle cx={endX} cy={endY} r="3" fill={isCurvedActive ? activeWireColor : "#CBD5E1"} opacity={isCurvedActive ? 1 : 0.7} />

                  <path
                    d={`M ${startX} ${startY} C ${startX} ${startY + 26}, ${endX} ${endY - 26}, ${endX} ${endY}`}
                    stroke={isCurvedActive ? activeWireColor : "#CBD5E1"}
                    strokeWidth={isCurvedActive ? 2.8 : 1.5}
                    strokeDasharray={isCurvedActive ? "5 4" : "4 4"}
                    opacity={isCurvedActive ? 1 : 0.55}
                    className="transition-all duration-300"
                  />
                  {isCurvedActive && (
                    <circle r="4" fill={activeWireColor} className="shadow-md">
                      <animateMotion
                        path={`M ${startX} ${startY} C ${startX} ${startY + 26}, ${endX} ${endY - 26}, ${endX} ${endY}`}
                        dur="1.5s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </g>
              );
            })}

            {/* Left 3 Side Logic Branches (Connecting straight to flat left vertical border Y: 244, 266, 288 - ZERO corner collision) */}
            {[
              { startX: 294.5, startY: 244, endX: 243, endY: 220, stepNum: 1 },
              { startX: 294.5, startY: 266, endX: 243, endY: 266, stepNum: 2 },
              { startX: 294.5, startY: 288, endX: 243, endY: 312, stepNum: 3 },
            ].map((br, i) => {
              const isActive = animationStage === "hub_processing" && evalStep === br.stepNum;
              const isDone = (animationStage === "hub_processing" && evalStep > br.stepNum) || animationStage === "destination_routed";
              const strokeColor = isActive ? activeChannel.color : isDone ? "#10B981" : "#E2E8F0";
              const dotColor = isActive ? activeChannel.color : isDone ? "#10B981" : "#CBD5E1";

              return (
                <g key={`left-logic-branch-${i}`}>
                  {/* Anchor Dots at connection endpoints (Sitting cleanly on the flat straight border) */}
                  <circle cx={br.startX} cy={br.startY} r="2.5" fill={dotColor} opacity={isActive ? 1 : isDone ? 0.85 : 0.6} />
                  <circle cx={br.endX} cy={br.endY} r="2.5" fill={dotColor} opacity={isActive ? 1 : isDone ? 0.85 : 0.6} />

                  <path
                    d={`M ${br.startX} ${br.startY} C ${br.startX - 18} ${br.startY}, ${br.endX + 18} ${br.endY}, ${br.endX} ${br.endY}`}
                    stroke={strokeColor}
                    strokeWidth={isActive ? 2.2 : isDone ? 1.6 : 1.2}
                    strokeDasharray={isActive ? "4 3" : "3 3"}
                    opacity={isActive ? 1 : isDone ? 0.75 : 0.45}
                    className="transition-all duration-300"
                  />
                  {isActive && (
                    <circle r="3" fill={activeChannel.color}>
                      <animateMotion
                        path={`M ${br.startX} ${br.startY} C ${br.startX - 18} ${br.startY}, ${br.endX + 18} ${br.endY}, ${br.endX} ${br.endY}`}
                        dur="0.8s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </g>
              );
            })}

            {/* Right 3 Side Logic Branches (Connecting straight to flat right vertical border Y: 244, 266, 288 - ZERO corner collision) */}
            {[
              { startX: 422.5, startY: 244, endX: 474.5, endY: 220, stepNum: 4 },
              { startX: 422.5, startY: 266, endX: 474.5, endY: 266, stepNum: 5 },
              { startX: 422.5, startY: 288, endX: 474.5, endY: 312, stepNum: 6 },
            ].map((br, i) => {
              const isActive = animationStage === "hub_processing" && evalStep === br.stepNum;
              const isDone = (animationStage === "hub_processing" && evalStep > br.stepNum) || animationStage === "destination_routed";
              const strokeColor = isActive ? activeChannel.color : isDone ? "#10B981" : "#E2E8F0";
              const dotColor = isActive ? activeChannel.color : isDone ? "#10B981" : "#CBD5E1";

              return (
                <g key={`right-logic-branch-${i}`}>
                  {/* Anchor Dots at connection endpoints (Sitting cleanly on the flat straight border) */}
                  <circle cx={br.startX} cy={br.startY} r="2.5" fill={dotColor} opacity={isActive ? 1 : isDone ? 0.85 : 0.6} />
                  <circle cx={br.endX} cy={br.endY} r="2.5" fill={dotColor} opacity={isActive ? 1 : isDone ? 0.85 : 0.6} />

                  <path
                    d={`M ${br.startX} ${br.startY} C ${br.startX + 18} ${br.startY}, ${br.endX - 18} ${br.endY}, ${br.endX} ${br.endY}`}
                    stroke={strokeColor}
                    strokeWidth={isActive ? 2.2 : isDone ? 1.6 : 1.2}
                    strokeDasharray={isActive ? "4 3" : "3 3"}
                    opacity={isActive ? 1 : isDone ? 0.75 : 0.45}
                    className="transition-all duration-300"
                  />
                  {isActive && (
                    <circle r="3" fill={activeChannel.color}>
                      <animateMotion
                        path={`M ${br.startX} ${br.startY} C ${br.startX + 18} ${br.startY}, ${br.endX - 18} ${br.endY}, ${br.endX} ${br.endY}`}
                        dur="0.8s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </g>
              );
            })}

            {/* Bottom 3 Connecting Curves from Center Hub into Destination Cards (Leaving from flat bottom border) */}
            {ROUTE_DESTINATIONS.map((dest, idx) => {
              const startX = idx === 0 ? 338 : idx === 1 ? 358.5 : 379; // Strictly within flat bottom border (313.5 - 403.5)
              const startY = 328; // Touching outside bottom border of AI Bot square (Y=328)
              const endX = idx === 0 ? 120 : idx === 1 ? 358.5 : 597;
              const endY = 402; // Sits right on top edge of notch tab so full circle is 100% visible
              const isCurvedActive = activeDestinationIdx === idx && animationStage === "destination_routed";

              return (
                <g key={`bot-wire-${dest.id}`}>
                  {/* Anchor Dots at connection endpoints (Full 360 circle visible on top) */}
                  <circle cx={startX} cy={startY} r="3" fill={isCurvedActive ? dest.badgeColor : "#CBD5E1"} opacity={isCurvedActive ? 1 : 0.7} />
                  <circle cx={endX} cy={endY} r="3" fill={isCurvedActive ? dest.badgeColor : "#CBD5E1"} opacity={isCurvedActive ? 1 : 0.7} />

                  <path
                    d={`M ${startX} ${startY} C ${startX} ${startY + 36}, ${endX} ${endY - 36}, ${endX} ${endY}`}
                    stroke={isCurvedActive ? dest.badgeColor : "#CBD5E1"}
                    strokeWidth={isCurvedActive ? 2.8 : 1.5}
                    strokeDasharray={isCurvedActive ? "5 4" : "4 4"}
                    opacity={isCurvedActive ? 1 : 0.55}
                    className="transition-all duration-300"
                  />
                  {isCurvedActive && (
                    <circle r="4" fill={dest.badgeColor} className="shadow-md">
                      <animateMotion
                        path={`M ${startX} ${startY} C ${startX} ${startY + 36}, ${endX} ${endY - 36}, ${endX} ${endY}`}
                        dur="1.4s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* ========================================================================= */}
          {/* SECTION 2: CENTER HUB (Checklist Timeline Left — Center Bot — Timeline Right) */}
          {/* Exclamation badge in light red -> Green with tick when active/verified    */}
          {/* ========================================================================= */}
          <div className="w-full max-w-[664px] z-10 relative my-auto flex items-center justify-between px-2">
            {/* Left 3 Checklist Timeline Steppers (Steps 1, 2, 3) */}
            <div className="w-[208px] h-[138px] flex flex-col justify-between shrink-0">
              {AI_CAPABILITIES_LEFT.map((st, i) => {
                const isCompleted =
                  (animationStage === "hub_processing" && evalStep > i + 1) ||
                  animationStage === "destination_routed";
                const isActive = animationStage === "hub_processing" && evalStep === i + 1;
                const isVerified = isCompleted || isActive;

                return (
                  <div key={st.label} className="h-[42px] flex items-center gap-2 relative">
                    {/* Stepper Dot & Vertical Line */}
                    <div className="relative flex flex-col items-center justify-center shrink-0 w-6 h-full">
                      {i < AI_CAPABILITIES_LEFT.length - 1 && (
                        <div
                          style={{ height: "calc(100% + 8px)" }}
                          className={`absolute top-1/2 left-1/2 -translate-x-1/2 w-0 border-l-2 z-0 transition-all duration-500 ${
                            isVerified
                              ? "border-solid border-emerald-500"
                              : "border-dotted border-slate-300"
                          }`}
                        />
                      )}

                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 relative z-10 ${
                          isVerified
                            ? "bg-emerald-500 text-white shadow-2xs scale-100 ring-2 ring-emerald-200"
                            : "bg-rose-50 border border-rose-200/90 text-rose-500 shadow-2xs"
                        }`}
                      >
                        {isVerified ? (
                          <Check size={12} className="text-white stroke-[3] animate-in zoom-in-50 duration-200" />
                        ) : (
                          <span className="font-extrabold text-[11px] leading-none text-rose-500 select-none">!</span>
                        )}
                      </div>
                    </div>

                    {/* Step Card Content */}
                    <div
                      className={`flex-1 min-w-0 h-[40px] px-2.5 rounded-xl flex flex-col justify-center transition-all duration-300 select-none ${
                        isActive
                          ? "bg-emerald-50/80 border-2 border-emerald-500 shadow-[0_4px_14px_rgba(16,185,129,0.18)] scale-[1.01]"
                          : isCompleted
                          ? "bg-emerald-50/40 border border-emerald-200/80 shadow-2xs"
                          : "bg-white border border-slate-200/90 shadow-2xs"
                      }`}
                    >
                      <span
                        className={`block text-[10.5px] sm:text-[11px] font-extrabold leading-tight truncate ${
                          isVerified ? "text-emerald-950" : "text-[#071B4D]"
                        }`}
                      >
                        {st.label}
                      </span>
                      <span className="block text-[8.5px] text-slate-400 font-medium leading-tight truncate mt-0.5">
                        {st.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Center Square AI Bot with Thick Gray Track & Channel-Colored Animated Progress */}
            <div className="relative shrink-0 flex flex-col items-center">
              {/* Outer Square Container with SVG Progress Border */}
              <div className="relative w-[128px] h-[128px] rounded-2xl p-[3px] flex items-center justify-center">
                {/* SVG Progress Border around Square */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none z-20"
                  viewBox="0 0 128 128"
                  fill="none"
                >
                  <defs>
                    <filter id="channelProgressGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor={activeChannel.color} floodOpacity="0.4" />
                    </filter>
                  </defs>

                  {/* Base Gray Track Border */}
                  <rect
                    x="2.5"
                    y="2.5"
                    width="123"
                    height="123"
                    rx="18"
                    stroke="#E2E8F0"
                    strokeWidth="3.5"
                  />

                  {/* Active Animated Channel-Colored Progress Border (Anti-Clockwise Synchronized with Qualification Steps) */}
                  <rect
                    x="2.5"
                    y="2.5"
                    width="123"
                    height="123"
                    rx="18"
                    stroke={activeChannel.color}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    pathLength="100"
                    strokeDasharray="100"
                    strokeDashoffset={
                      animationStage === "destination_routed" || evalStep >= 6
                        ? "0"
                        : evalStep > 0
                        ? `${100 - (evalStep / 6) * 100}`
                        : "100"
                    }
                    filter={animationStage === "hub_processing" ? "url(#channelProgressGlow)" : "none"}
                    style={{ transform: "scaleX(-1)", transformOrigin: "64px 64px" }}
                    className="transition-all duration-500 ease-out"
                  />
                </svg>

                {/* Inner Square Card Content */}
                <div
                  className="w-full h-full bg-white rounded-[18px] p-2 flex flex-col items-center justify-center text-center relative z-10 shadow-[0_4px_16px_rgba(7,27,77,0.06)] overflow-hidden"
                >
                  {/* Subtle Light Grey Dots Matrix Background */}
                  <div className="absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:16px_16px] opacity-45 pointer-events-none" />

                  {/* Vertex Suite Brand Logo */}
                  <div className="relative z-10 mb-1.5 flex items-center justify-center">
                    <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/90 shadow-xs flex items-center justify-center p-1.5">
                      <img
                        src={sitePath("/assets/images/logo.png")}
                        alt="Vertex Suite"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  <div className="relative z-10 text-[11px] font-extrabold text-[#071B4D] leading-tight">
                    AI Routing Engine
                  </div>

                  <div className="text-[8.5px] font-bold mt-0.5 flex items-center gap-1">
                    {animationStage === "hub_processing" ? (
                      <span style={{ color: activeChannel.color }} className="flex items-center gap-0.5 font-extrabold">
                        <Sparkles size={8.5} className="animate-spin" />
                        {evalStep >= 7 ? "Routing Decided" : `Evaluating Rule ${evalStep}/6`}
                      </span>
                    ) : animationStage === "destination_routed" ? (
                      <span className="text-emerald-600 flex items-center gap-0.5 font-extrabold">
                        <CheckCircle2 size={8.5} className="text-emerald-500" />
                        Routed & Assigned
                      </span>
                    ) : (
                      <span className="text-slate-400 flex items-center gap-0.5 font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Active
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right 3 Checklist Timeline Steppers (Steps 4, 5, 6 - Timeline on Outer Right) */}
            <div className="w-[208px] h-[138px] flex flex-col justify-between shrink-0">
              {AI_CAPABILITIES_RIGHT.map((st, i) => {
                const isCompleted =
                  (animationStage === "hub_processing" && evalStep > i + 1 + 3) ||
                  animationStage === "destination_routed";
                const isActive = animationStage === "hub_processing" && evalStep === i + 1 + 3;
                const isVerified = isCompleted || isActive;

                return (
                  <div key={st.label} className="h-[42px] flex items-center gap-2 relative">
                    {/* Step Card Content (Positioned on the Left, connected to AI Bot) */}
                    <div
                      className={`flex-1 min-w-0 h-[40px] px-2.5 rounded-xl flex flex-col justify-center transition-all duration-300 select-none ${
                        isActive
                          ? "bg-emerald-50/80 border-2 border-emerald-500 shadow-[0_4px_14px_rgba(16,185,129,0.18)] scale-[1.01]"
                          : isCompleted
                          ? "bg-emerald-50/40 border border-emerald-200/80 shadow-2xs"
                          : "bg-white border border-slate-200/90 shadow-2xs"
                      }`}
                    >
                      <span
                        className={`block text-[10.5px] sm:text-[11px] font-extrabold leading-tight truncate ${
                          isVerified ? "text-emerald-950" : "text-[#071B4D]"
                        }`}
                      >
                        {st.label}
                      </span>
                      <span className="block text-[8.5px] text-slate-400 font-medium leading-tight truncate mt-0.5">
                        {st.desc}
                      </span>
                    </div>

                    {/* Stepper Dot & Vertical Line (Positioned on the Outer Right) */}
                    <div className="relative flex flex-col items-center justify-center shrink-0 w-6 h-full">
                      {i < AI_CAPABILITIES_RIGHT.length - 1 && (
                        <div
                          style={{ height: "calc(100% + 8px)" }}
                          className={`absolute top-1/2 left-1/2 -translate-x-1/2 w-0 border-l-2 z-0 transition-all duration-500 ${
                            isVerified
                              ? "border-solid border-emerald-500"
                              : "border-dotted border-slate-300"
                          }`}
                        />
                      )}

                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 relative z-10 ${
                          isVerified
                            ? "bg-emerald-500 text-white shadow-2xs scale-100 ring-2 ring-emerald-200"
                            : "bg-rose-50 border border-rose-200/90 text-rose-500 shadow-2xs"
                        }`}
                      >
                        {isVerified ? (
                          <Check size={12} className="text-white stroke-[3] animate-in zoom-in-50 duration-200" />
                        ) : (
                          <span className="font-extrabold text-[11px] leading-none text-rose-500 select-none">!</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* SECTION 3: BOTTOM 3 DESTINATION OUTCOME CARDS (Lead + Directly Assigned)   */}
          {/* ========================================================================= */}
          <div className="w-full grid grid-cols-3 gap-3 z-10 pb-0.5">
            {ROUTE_DESTINATIONS.map((dest, idx) => {
              const BadgeIcon = dest.BadgeIcon;
              const ChannelIcon = dest.channelIcon;
              const isDestinationActive = activeDestinationIdx === idx && animationStage === "destination_routed";

              return (
                <div key={dest.id} className="flex flex-col items-center z-10 w-full relative">
                  {/* Top Notch / Tab Header (Attached directly to top of card as shown in user drawing) */}
                  <div
                    style={{
                      backgroundColor: isDestinationActive ? dest.badgeBg : "#F8FAFC",
                      borderColor: isDestinationActive ? dest.badgeColor : "#E2E8F0",
                      color: isDestinationActive ? dest.badgeColor : "#334155",
                      borderBottomWidth: 0,
                    }}
                    className="w-[66%] h-[24px] rounded-t-[10px] border-t border-x px-2 flex items-center justify-center gap-1 shadow-2xs z-20 relative select-none transition-all duration-300"
                  >
                    <BadgeIcon size={11} className="shrink-0" />
                    <span className="text-[10px] sm:text-[10.5px] font-extrabold truncate leading-tight tracking-tight">
                      {dest.categoryTitle}
                    </span>
                  </div>

                  {/* Main White Destination Card (Directly showing Lead + Assigned Agent) */}
                  <div
                    style={{
                      borderColor: isDestinationActive ? dest.badgeColor : "#E2E8F0",
                      borderWidth: isDestinationActive ? "1.5px" : "1px",
                      boxShadow: isDestinationActive
                        ? `0 10px 26px ${dest.badgeColor}22`
                        : "0 2px 8px rgba(7, 27, 77, 0.04)",
                    }}
                    className={`bg-white rounded-xl p-2.5 sm:p-3 flex flex-col justify-between transition-all duration-300 w-full relative h-[124px] z-10 -mt-[1px] ${
                      isDestinationActive ? "bg-gradient-to-b from-white to-slate-50/90 ring-1 ring-slate-200/50" : "opacity-95"
                    }`}
                  >
                    {/* Lead Info Row (Aligned identically with Assigned Agent below) */}
                    <div className="flex items-center gap-2.5 min-w-0 w-full px-1">
                      <div className="relative shrink-0 w-8 h-8 flex items-center justify-center">
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-[11.5px] border border-white shadow-2xs ${dest.avatarBg}`}
                        >
                          {dest.initials}
                        </span>
                        <div
                          style={{ color: dest.channelColor }}
                          className="absolute -bottom-0.5 -right-0.5 bg-white rounded-full p-0.5 shadow-xs border border-slate-100"
                        >
                          <ChannelIcon size={9.5} />
                        </div>
                      </div>

                      <div className="min-w-0 flex-1 text-left">
                        <div className="text-[12px] sm:text-[12.5px] font-extrabold text-[#071B4D] leading-tight truncate">
                          {dest.leadName}
                        </div>
                        <div className="text-[9.5px] text-slate-500 font-semibold leading-tight truncate">
                          {dest.company}
                        </div>
                      </div>
                    </div>

                    {/* Centered Horizontal Divider Line with "Assigned To" in the Center */}
                    <div className="relative flex items-center my-0.5 w-full">
                      <div className="flex-grow border-t border-slate-200/90" />
                      <span className="shrink-0 px-2 text-[8px] sm:text-[8.5px] font-extrabold text-slate-400 uppercase tracking-wider bg-white">
                        Assigned To
                      </span>
                      <div className="flex-grow border-t border-slate-200/90" />
                    </div>

                    {/* Assigned Agent Details (Matching exact avatar size and position) */}
                    <div className="flex items-center gap-2.5 min-w-0 w-full px-1">
                      <div className="relative shrink-0 w-8 h-8 flex items-center justify-center">
                        <span
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-[11.5px] shrink-0 border border-slate-200 shadow-2xs ${dest.agentAvatarBg}`}
                        >
                          {dest.agentInitials}
                        </span>
                      </div>
                      <div className="text-left min-w-0 flex-1">
                        <div className="text-[11.5px] sm:text-[12px] font-extrabold text-[#071B4D] truncate leading-tight">
                          {dest.agentRole}
                        </div>
                        <div className="text-[9.5px] text-slate-500 font-semibold truncate leading-tight">
                          {dest.agentTeam}
                        </div>
                      </div>
                    </div>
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

export default AIQualificationBotVisual;
