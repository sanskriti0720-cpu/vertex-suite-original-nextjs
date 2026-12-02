"use client";

import { useState, useEffect, useRef } from "react";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookMessenger,
  FaEnvelope,
  FaBullhorn,
  FaLinkedinIn,
} from "react-icons/fa";
import { MdMessage } from "react-icons/md";
import {
  Search,
  SlidersHorizontal,
  MoreVertical,
  Zap,
  BarChart2,
  Users,
  ChevronRight,
  Sparkle,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Showcase Channels Data (Starts with WhatsApp, matching colors)    */
/* ------------------------------------------------------------------ */
const ALL_SHOWCASE_CHANNELS = [
  {
    id: "wa",
    name: "WhatsApp",
    subtitle: "Official Cloud API",
    Icon: FaWhatsapp,
    color: "#25D366",
    dotColor: "#25D366",
    bgTint: "#F0FDF4",
  },
  {
    id: "ig",
    name: "Instagram",
    subtitle: "DMs & story leads",
    Icon: FaInstagram,
    color: "#E1306C",
    dotColor: "#E1306C",
    bgTint: "#FDF2F8",
  },
  {
    id: "fb",
    name: "Messenger",
    subtitle: "Direct messages",
    Icon: FaFacebookMessenger,
    color: "#0084FF",
    dotColor: "#0084FF",
    bgTint: "#EFF6FF",
  },
  {
    id: "sms",
    name: "SMS",
    subtitle: "Text messages",
    Icon: MdMessage,
    color: "#EA580C",
    dotColor: "#EA580C",
    bgTint: "#FFF7ED",
  },
  {
    id: "ai",
    name: "AI",
    subtitle: "Conversational bot",
    Icon: Sparkle,
    color: "#8B5CF6",
    dotColor: "#8B5CF6",
    bgTint: "#F5F3FF",
  },
  {
    id: "em",
    name: "Email",
    subtitle: "Form submissions",
    Icon: FaEnvelope,
    color: "#EAB308",
    dotColor: "#EAB308",
    bgTint: "#FEFCE8",
  },
  {
    id: "ads",
    name: "Meta Ads",
    subtitle: "Leads from ads",
    Icon: FaBullhorn,
    color: "#EF4444",
    dotColor: "#EF4444",
    bgTint: "#FEF2F2",
  },
  {
    id: "li",
    name: "LinkedIn",
    subtitle: "Lead gen forms",
    Icon: FaLinkedinIn,
    color: "#0A66C2",
    dotColor: "#0A66C2",
    bgTint: "#EFF6FF",
  },
];

const SLOT_PATHS = [
  { slot: 0, startY: 101, path: "M -34 101 C 6 101, 23 173, 40.9 192.3", endX: 40.9, endY: 192.3 },
  { slot: 1, startY: 163, path: "M -34 163 C 2 163, 18 198, 31.8 206.2", endX: 31.8, endY: 206.2 },
  { slot: 2, startY: 225, path: "M -34 225 L 28 225", endX: 28, endY: 225 },
  { slot: 3, startY: 287, path: "M -34 287 C 2 287, 18 252, 31.8 243.8", endX: 31.8, endY: 243.8 },
  { slot: 4, startY: 349, path: "M -34 349 C 6 349, 23 277, 40.9 257.7", endX: 40.9, endY: 257.7 },
];

const CONVERSATIONS_SHOWCASE = [
  {
    id: "wa",
    channelId: "wa",
    name: "Rahul Patel",
    time: "Just now",
    msg: "Hi, need help integrating the WhatsApp Cloud API.",
    badge: "01",
    badgeType: "red",
    initials: "RP",
    avatarBg: "bg-green-100 text-green-700",
    bgTint: "#F0FDF4",
    category: "dms",
    channelType: "WhatsApp",
    channelColor: "#25D366",
    ChannelIcon: FaWhatsapp,
  },
  {
    id: "ig",
    channelId: "ig",
    name: "Sophia Chen",
    time: "Just now",
    msg: "Mentioned you in a story: 'Vertex Suite is so smooth!'",
    badge: "01",
    badgeType: "red",
    initials: "SC",
    avatarBg: "bg-pink-100 text-pink-700",
    bgTint: "#FDF2F8",
    category: "comments",
    channelType: "Instagram",
    channelColor: "#E1306C",
    ChannelIcon: FaInstagram,
  },
  {
    id: "fb",
    channelId: "fb",
    name: "Neha Kapoor",
    time: "Just now",
    msg: "Can you share pricing for the Enterprise plan?",
    badge: "01",
    badgeType: "red",
    initials: "NK",
    avatarBg: "bg-blue-100 text-blue-700",
    bgTint: "#EFF6FF",
    category: "dms",
    channelType: "Messenger",
    channelColor: "#0084FF",
    ChannelIcon: FaFacebookMessenger,
  },
  {
    id: "sms",
    channelId: "sms",
    name: "Priya Sharma",
    time: "Just now",
    msg: "I'd like to schedule an enterprise demo for our team.",
    badge: "02",
    badgeType: "red",
    initials: "PS",
    avatarBg: "bg-orange-100 text-orange-700",
    bgTint: "#FFF7ED",
    category: "dms",
    channelType: "SMS",
    channelColor: "#EA580C",
    ChannelIcon: MdMessage,
  },
  {
    id: "ai",
    channelId: "ai",
    name: "Arjun Nair",
    time: "Just now",
    msg: "Can you configure custom webhook endpoints today?",
    badge: "03",
    badgeType: "red",
    initials: "AN",
    avatarBg: "bg-purple-100 text-purple-700",
    bgTint: "#F5F3FF",
    category: "dms",
    channelType: "AI",
    channelColor: "#8B5CF6",
    ChannelIcon: Sparkle,
  },
  {
    id: "em",
    channelId: "em",
    name: "David Miller",
    time: "Just now",
    msg: "New lead from web form: Requesting enterprise demo.",
    badge: "02",
    badgeType: "red",
    initials: "DM",
    avatarBg: "bg-amber-100 text-amber-700",
    bgTint: "#FEFCE8",
    category: "dms",
    channelType: "Email",
    channelColor: "#EAB308",
    ChannelIcon: FaEnvelope,
  },
  {
    id: "ads",
    channelId: "ads",
    name: "Aman Verma",
    time: "Just now",
    msg: "Does this automate replies to reels comments?",
    badge: "01",
    badgeType: "red",
    initials: "AV",
    avatarBg: "bg-red-100 text-red-700",
    bgTint: "#FEF2F2",
    category: "comments",
    channelType: "Meta Ads",
    channelColor: "#EF4444",
    ChannelIcon: FaBullhorn,
  },
  {
    id: "li",
    channelId: "li",
    name: "Vikram Malhotra",
    time: "Just now",
    msg: "InMail inquiry: Looking to deploy for 50 agents.",
    badge: "01",
    badgeType: "red",
    initials: "VM",
    avatarBg: "bg-blue-100 text-blue-700",
    bgTint: "#EFF6FF",
    category: "dms",
    channelType: "LinkedIn",
    channelColor: "#0A66C2",
    ChannelIcon: FaLinkedinIn,
  },
];

const TABS_SHOWCASE = [
  {
    id: "all",
    label: "All",
    count: 24,
    activeBg: "bg-sky-100 border border-sky-200/80 text-slate-900 font-bold shadow-xs",
  },
  {
    id: "dms",
    label: "DMs",
    count: 14,
    activeBg: "bg-blue-100/80 border border-blue-200/80 text-slate-900 font-bold shadow-xs",
  },
  {
    id: "comments",
    label: "Comments",
    count: 10,
    activeBg: "bg-orange-100/80 border border-orange-200/80 text-slate-900 font-bold shadow-xs",
  },
];

const KPI_METRICS = [
  {
    title: "First Response Time",
    value: "2.4 mins",
    change: "↑ +52%",
    positive: true,
    Icon: Zap,
    iconColor: "#10b981",
    iconBg: "#ECFDF5",
    strokeColor: "#10b981",
    gradId: "grad-frt",
    path: "M 0 18 Q 30 26 60 14 T 120 10",
    fillPath: "M 0 18 Q 30 26 60 14 T 120 10 L 120 32 L 0 32 Z",
  },
  {
    title: "Resolution Rate",
    value: "89%",
    change: "↑ +18%",
    positive: true,
    Icon: BarChart2,
    iconColor: "#3B82F6",
    iconBg: "#EFF6FF",
    strokeColor: "#3B82F6",
    gradId: "grad-rr",
    path: "M 0 22 Q 30 12 60 20 T 120 10",
    fillPath: "M 0 22 Q 30 12 60 20 T 120 10 L 120 32 L 0 32 Z",
  },
  {
    title: "Agent Efficiency",
    value: "3.2x",
    change: "↑ +42%",
    positive: true,
    Icon: Users,
    iconColor: "#8B5CF6",
    iconBg: "#F5F3FF",
    strokeColor: "#8B5CF6",
    gradId: "grad-ae",
    path: "M 0 20 Q 30 14 60 22 T 120 12",
    fillPath: "M 0 20 Q 30 14 60 22 T 120 12 L 120 32 L 0 32 Z",
  },
];

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */
export const OmnichannelLeadCaptureVisual = () => {
  // Always starts with WhatsApp at index 0 and inbound phase
  const [animState, setAnimState] = useState({ idx: 0, phase: "inbound" });
  const { idx: activeIdx, phase: animationPhase } = animState;

  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);

  // Responsive scale observer: fits the full showcase and animation on mobile screens with zero desktop changes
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

  // Continuous loop: starts immediately as soon as page opens or refreshes
  // Sequence: inbound (0-1.1s) -> outbound (1.1-2.2s) -> messageFocus (2.2-3.8s) -> next channel in loop
  useEffect(() => {
    const t1 = setTimeout(() => {
      setAnimState((prev) => ({ ...prev, phase: "outbound" }));
    }, 1100);

    const t2 = setTimeout(() => {
      setAnimState((prev) => ({ ...prev, phase: "messageFocus" }));
    }, 2200);

    const t3 = setTimeout(() => {
      setAnimState((prev) => ({
        idx: (prev.idx + 1) % ALL_SHOWCASE_CHANNELS.length,
        phase: "inbound",
      }));
    }, 3800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [activeIdx]);

  // Batch 1 (channels 0..4: WhatsApp, Instagram, Messenger, SMS, AI)
  // Batch 2 (channels 5..7 + 0..1: Email, Meta Ads, LinkedIn, WhatsApp, Instagram)
  const isBatch1 = activeIdx < 5;
  const visibleChannels = isBatch1
    ? ALL_SHOWCASE_CHANNELS.slice(0, 5).map((ch, i) => ({ ...ch, originalIdx: i }))
    : [
        { ...ALL_SHOWCASE_CHANNELS[5], originalIdx: 5 },
        { ...ALL_SHOWCASE_CHANNELS[6], originalIdx: 6 },
        { ...ALL_SHOWCASE_CHANNELS[7], originalIdx: 7 },
        { ...ALL_SHOWCASE_CHANNELS[0], originalIdx: 0 },
        { ...ALL_SHOWCASE_CHANNELS[1], originalIdx: 1 },
      ];

  const activeSlot = isBatch1 ? activeIdx : activeIdx - 5;
  const activeChannel = ALL_SHOWCASE_CHANNELS[activeIdx] || ALL_SHOWCASE_CHANNELS[0];

  // Batch 1 (activeIdx < 4): channels 0..3 (WhatsApp, Instagram, Messenger, SMS)
  // Batch 2 (activeIdx >= 4): channels 4..7 (AI, Email, Meta Ads, LinkedIn)
  const isInboxBatch1 = activeIdx < 4;
  const currentBatchConversations = isInboxBatch1
    ? CONVERSATIONS_SHOWCASE.slice(0, 4)
    : CONVERSATIONS_SHOWCASE.slice(4, 8);

  const filteredConversations = currentBatchConversations;

  return (
    <div
      className="h-full flex flex-col justify-start rounded-[16px] border border-slate-200/80 bg-gradient-to-br from-[#FAFCFF] via-[#F8FAFC] to-[#F1F5F9]/60 pt-4 sm:pt-7 lg:pt-8 px-2 sm:px-5 lg:px-6 pb-2.5 sm:pb-5 lg:pb-6 shadow-xs relative overflow-hidden"
    >
      {/* Top Header Row: Title & Subtitle (Center aligned, matching segment card styles) */}
      <div className="w-full max-w-[717px] mx-auto text-center mt-0">
        <h3 className="mt-0! mb-0! text-[16px]! sm:text-[21px]! lg:text-[23px]! font-extrabold! tracking-tight! text-[#071B4D]! leading-tight! text-center!">
          Omnichannel Lead Capture
        </h3>
        <p className="mt-2! sm:mt-3! mb-0! text-[12.5px]! sm:text-[14.5px]! lg:text-[15.5px]! text-slate-500! font-normal! leading-relaxed! text-center! max-w-[550px]! mx-auto!">
          {/* Every ad click, DM, widget chat and email signup lands in one inbox. */}
          Every ad click, social DM, website chat, form submission and email signup
        flows into one unified inbox so your team can capture, track and respond
        </p>
      </div>

      {/* Top Section: 3 KPI Cards */}
      <div className="w-full max-w-[717px] mx-auto grid grid-cols-3 gap-2 sm:gap-3 lg:gap-3.5 mt-4.5 sm:mt-7 lg:mt-8">
        {KPI_METRICS.map((kpi) => {
          const IconComp = kpi.Icon;
          return (
            <div
              key={kpi.title}
              style={{
                backgroundColor: kpi.iconBg,
                borderColor: `${kpi.iconColor}28`,
              }}
              className="group relative rounded-xl sm:rounded-2xl border p-1.5 sm:p-3 lg:p-3.5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              {/* Top: Icon + Change Badge */}
              <div className="flex items-center justify-between gap-1">
                <div
                  className="w-6 h-6 sm:w-8 sm:h-8 rounded-[9px] sm:rounded-xl flex items-center justify-center shrink-0 shadow-2xs bg-white border"
                  style={{
                    color: kpi.iconColor,
                    borderColor: `${kpi.iconColor}25`,
                  }}
                >
                  <IconComp size={12} className="sm:hidden" />
                  <IconComp size={16} className="hidden sm:block" />
                </div>
                <span
                  className="inline-flex items-center gap-0.5 text-[8px] sm:text-[10.5px] font-bold px-1 sm:px-2 py-0.5 rounded-full border shadow-2xs shrink-0 tracking-tight bg-white/95 text-emerald-700 border-emerald-200/70"
                >
                  {kpi.change}
                </span>
              </div>

              {/* Middle: Metric Number */}
              <div className="my-0.5 sm:my-2 lg:my-2 flex items-center justify-center">
                <span className="w-full text-center text-[12px] sm:text-[19px] lg:text-[22px] font-black text-[#071B4D] tracking-tight leading-none">
                  {kpi.value}
                </span>
              </div>

              {/* Bottom: Title Label (lighter color, smaller size on mobile, no clip / truncate) */}
              <div className="text-[8px] sm:text-[12.5px] lg:text-[13.5px] font-medium text-slate-500 tracking-tight text-center leading-tight">
                {kpi.title}
              </div>
            </div>
          );
        })}
      </div>

      {/* Lower Main Showcase: Left Channels Card + Center Connectors/Hub + Right Unified Inbox Card */}
      <div
        ref={containerRef}
        className="mt-2 sm:mt-5 lg:mt-6 mb-2.5 sm:mb-0 w-full flex justify-center relative overflow-hidden"
        style={{ height: scale < 1 ? `${Math.round(445 * scale)}px` : "auto" }}
      >
        <div
          style={{
            transform: scale < 1 ? `scale(${scale})` : "none",
            transformOrigin: "top center",
            width: "717px",
          }}
          className="flex items-stretch justify-center gap-0 shrink-0"
        >
          {/* Left: Channels Card (Height h-[425px] matching right card) */}
          <div className="w-[220px] bg-white rounded-[16px] border border-slate-100/90 p-3.5 shadow-sm flex flex-col shrink-0 h-[425px]">
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 h-[34px] shrink-0">
              <span className="text-[14.5px] font-extrabold text-[#071B4D]">Channels</span>
              <span className="text-[11.5px] font-medium text-slate-400 flex items-center gap-0.5">
                8 connected
                <ChevronRight size={12} className="text-slate-400" />
              </span>
            </div>

            {/* 5 Channel Cards with Light Background, Original Icons and Dark Solid Borders */}
            <div className="flex flex-col gap-2 mt-[26px]">
              {visibleChannels.map((ch, idx) => {
                const isSelected = activeSlot === idx;
                const Icon = ch.Icon;
                return (
                  <div
                    key={`${ch.id}-${idx}`}
                    onClick={() => setAnimState({ idx: ch.originalIdx, phase: "inbound" })}
                    style={
                      isSelected
                        ? {
                            borderColor: ch.color,
                            backgroundColor: ch.bgTint,
                            boxShadow: `0 4px 18px ${ch.color}35`,
                          }
                        : {}
                    }
                    className={`h-[54px] rounded-xl px-3 flex items-center justify-between transition-all duration-300 cursor-pointer origin-right ${
                      isSelected
                        ? "border-2 scale-[1.03] z-20"
                        : "bg-white border border-slate-100 hover:border-slate-200 hover:bg-slate-50/60 shadow-2xs"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {/* Light Background + Original Icon (Reduced square icon size) */}
                      <div
                        className="w-6.5 h-6.5 sm:w-7.5 sm:h-7.5 rounded-[7px] sm:rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 shadow-2xs"
                        style={{
                          backgroundColor: ch.bgTint,
                          color: ch.color,
                        }}
                      >
                        <Icon size={13} className="sm:hidden" />
                        <Icon size={15} className="hidden sm:block" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[12.5px] font-bold text-slate-900 leading-tight truncate">
                          {ch.name}
                        </div>
                        <div
                          className={`text-[10px] leading-tight truncate mt-0.5 font-medium ${
                            isSelected ? "" : "text-slate-400"
                          }`}
                          style={isSelected ? { color: ch.color } : {}}
                        >
                          {ch.subtitle}
                        </div>
                      </div>
                    </div>
                    {/* Reserved anchor space */}
                    <div className="shrink-0 ml-1.5 w-4 h-4 flex items-center justify-center pointer-events-none" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center: Connectors & Central Hub (h-[425px], Center at Y=225) */}
          <div className="relative w-[152px] h-[425px] shrink-0 my-auto flex items-center justify-center">
            {/* SVG Connector Wires (z-20 to be clearly above everything) */}
            <svg
              key={`${activeIdx}-${activeChannel.id}`}
              className="w-full h-full overflow-visible pointer-events-none z-20"
              viewBox="0 0 152 425"
              fill="none"
            >
              {/* 5 Channel Connecting Curves into Hub */}
              {SLOT_PATHS.map((sp) => {
                const isSelected = activeSlot === sp.slot;
                const channelForSlot = visibleChannels[sp.slot];
                if (!channelForSlot) return null;

                return (
                  <g key={`slot-${sp.slot}`}>
                    {/* Base Thin Line starting exactly at (-34, sp.startY) */}
                    <path
                      d={sp.path}
                      stroke={channelForSlot.color}
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      opacity={isSelected ? 0.35 : 0.22}
                    />

                    {/* When active: progressive bolder line behind moving dot */}
                    {isSelected && (
                      <>
                        {/* Progressive bolder stroke (from 0 to 1.1s: 0 to 0.29 of 3.8s) */}
                        <path
                          d={sp.path}
                          pathLength="100"
                          stroke={activeChannel.color}
                          strokeWidth={2.8}
                          strokeLinecap="round"
                          strokeDasharray="100"
                          strokeDashoffset="100"
                        >
                          <animate
                            attributeName="stroke-dashoffset"
                            values="100; 0; 0; 0"
                            keyTimes="0; 0.29; 0.95; 1"
                            dur="3.8s"
                            fill="freeze"
                          />
                        </path>

                        {/* Moving dot along that line (reaches Hub at 1.1s, then disappears) */}
                        <circle r="3.2" fill="#FFFFFF" stroke={activeChannel.color} strokeWidth="2">
                          <animateMotion
                            path={sp.path}
                            dur="3.8s"
                            keyTimes="0; 0.29; 1"
                            keyPoints="0; 1; 1"
                            calcMode="linear"
                            fill="freeze"
                          />
                          <animate
                            attributeName="opacity"
                            values="1; 1; 0; 0"
                            keyTimes="0; 0.27; 0.30; 1"
                            dur="3.8s"
                            fill="freeze"
                          />
                        </circle>
                      </>
                    )}

                    {/* Dot on Outer Circle on the Left: constant size */}
                    <circle
                      cx={sp.endX}
                      cy={sp.endY}
                      r="3"
                      fill={isSelected ? activeChannel.color : channelForSlot.color}
                      stroke="#FFFFFF"
                      strokeWidth={isSelected ? 1.2 : 0.8}
                      opacity={isSelected ? 1 : 0.6}
                    />

                    {/* Left Channel Anchor Dot: constant size */}
                    <circle
                      cx="-34"
                      cy={sp.startY}
                      r="3.2"
                      fill={channelForSlot.dotColor}
                    />
                  </g>
                );
              })}

              {/* Vertical Dotted Axis through Hub (Center at Y=225) */}
              <g fill={activeChannel.color} opacity="0.35" className="transition-colors duration-300">
                {/* 3 Dots Above Hub */}
                <circle cx="76" cy="95" r="1.8" />
                <circle cx="76" cy="125" r="1.8" />
                <circle cx="76" cy="155" r="1.8" />
                {/* 3 Dots Below Hub */}
                <circle cx="76" cy="295" r="1.8" />
                <circle cx="76" cy="325" r="1.8" />
                <circle cx="76" cy="355" r="1.8" />
              </g>

              {/* Outbound Connector Wire: Central Hub Outer Circle -> Right Unified Inbox (Center at Y=225) */}
              <g>
                {/* Right Anchor Dot on Central Hub Outer Circle */}
                <circle cx="124" cy="225" r="3" fill={activeChannel.color} stroke="#FFFFFF" strokeWidth="1" />

                {/* Base Thin Line */}
                <path
                  d="M 124 225 L 155 225"
                  stroke={activeChannel.color}
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  opacity={0.35}
                />

                {/* Progressive Bolder Line: starts at 1.1s (0.29) and finishes at 2.2s (0.58) */}
                <path
                  d="M 124 225 L 155 225"
                  pathLength="100"
                  stroke={activeChannel.color}
                  strokeWidth={2.8}
                  strokeLinecap="round"
                  strokeDasharray="100"
                  strokeDashoffset="100"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    values="100; 100; 0; 0"
                    keyTimes="0; 0.29; 0.58; 1"
                    dur="3.8s"
                    fill="freeze"
                  />
                </path>

                {/* Moving dot: appears and moves from 1.1s (0.29) to 2.2s (0.58), then disappears */}
                <circle r="3.2" fill="#FFFFFF" stroke={activeChannel.color} strokeWidth="2">
                  <animateMotion
                    path="M 124 225 L 155 225"
                    dur="3.8s"
                    keyTimes="0; 0.29; 0.58; 1"
                    keyPoints="0; 0; 1; 1"
                    calcMode="linear"
                    fill="freeze"
                  />
                  <animate
                    attributeName="opacity"
                    values="0; 0; 1; 1; 0; 0"
                    keyTimes="0; 0.27; 0.30; 0.57; 0.59; 1"
                    dur="3.8s"
                    fill="freeze"
                  />
                </circle>

                {/* Terminal Connector Dot touching Unified Inbox card edge */}
                <circle cx="153" cy="225" r="3" fill={activeChannel.color} />
              </g>
            </svg>

            {/* Central Circular Hub Node */}
            <div
              className="absolute z-10 flex flex-col items-center justify-center transition-all duration-300 pointer-events-none"
              style={{ left: "76px", top: "225px", transform: "translate(-50%, -50%)" }}
            >
              {/* Outer Ring (Enlarged to 96px, pure white circular background) */}
              <div
                className="relative w-[96px] h-[96px] rounded-full border border-slate-200/90 bg-white shadow-xs flex items-center justify-center transition-all duration-300"
                style={{
                  borderColor: activeChannel.color + "45",
                }}
              >
                {/* Curved text "UNIFIED LEADS" centered exactly between outer and inner circles */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none select-none"
                  viewBox="0 0 96 96"
                >
                  <defs>
                    <path
                      id="hubTextCurve-comp"
                      d="M 13 48 A 35 35 0 0 1 83 48"
                      fill="none"
                    />
                  </defs>
                  <text
                    className="select-none uppercase font-black"
                    style={{
                      fontSize: "8px",
                      letterSpacing: "1.2px",
                      fill: "#071B4D",
                    }}
                  >
                    <textPath href="#hubTextCurve-comp" startOffset="50%" textAnchor="middle">
                      UNIFIED LEADS
                    </textPath>
                  </text>
                </svg>

                {/* Single Center Circle with Icon (Light bg + dark solid border) */}
                <div
                  className="w-[56px] h-[56px] rounded-full flex items-center justify-center shadow-xs transition-all duration-300 z-10"
                  style={{
                    backgroundColor: activeChannel.bgTint,
                    border: `2px solid ${activeChannel.color}`,
                    color: activeChannel.color,
                  }}
                >
                  <Users size={24} />
                </div>
              </div>
            </div>

            {/* Handwritten Note Below Hub */}
            <div className="absolute bottom-2 sm:bottom-3 left-0 right-0 select-none pointer-events-none text-center">
              <div className="dancing-script-regular text-[17px] sm:text-[20px] text-blue-600/90 font-semibold leading-tight -rotate-3">
                From every channel<br />to one inbox
              </div>
            </div>
          </div>

          {/* Right: Unified Inbox Card (Height h-[425px]) */}
          <div className="w-[345px] h-[425px] bg-white rounded-[16px] border border-slate-200/80 p-3.5 shadow-sm flex flex-col shrink-0">
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 h-[34px] shrink-0">
              <span className="text-[15px] font-bold text-[#071B4D] tracking-tight">Unified Inbox</span>
            </div>

            {/* Search Bar Row: Search + Filter + Three Dots */}
            <div className="mt-2 flex items-center gap-1.5 shrink-0">
              <div
                style={{ borderRadius: "8px" }}
                className="flex-1 h-[34px] rounded-lg border border-slate-200/90 bg-white px-3 flex items-center justify-between text-slate-400 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 shadow-2xs transition-all"
              >
                <span style={{ fontSize: "12.5px" }} className="truncate text-[12.5px] text-slate-400 font-normal">Find an interaction...</span>
                <Search size={14} className="text-slate-400 shrink-0 ml-1.5" />
              </div>
              <button
                type="button"
                aria-label="Filter"
                style={{ borderRadius: "8px" }}
                className="h-[34px] px-2.5 rounded-lg border border-slate-200/90 bg-white hover:bg-slate-50 flex items-center gap-1.5 shadow-2xs transition-colors shrink-0 cursor-pointer"
              >
                <SlidersHorizontal size={13.5} className="text-slate-700" />
                <span
                  style={{ fontSize: "12.5px" }}
                  className="text-[12.5px] font-bold text-slate-900 leading-tight"
                >
                  Filter
                </span>
              </button>
              <button
                type="button"
                aria-label="More options"
                style={{ borderRadius: "8px" }}
                className="w-[34px] h-[34px] rounded-lg border border-slate-200/90 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 flex items-center justify-center shadow-2xs transition-colors shrink-0 cursor-pointer"
              >
                <MoreVertical size={14} />
              </button>
            </div>

            {/* Filter Tabs: Segmented Control */}
            <div className="mt-2 p-1 rounded-xl bg-slate-100/80 border border-slate-200/60 flex items-center justify-between gap-1 shrink-0">
              {TABS_SHOWCASE.map((tab) => {
                const isSelected = tab.id === "all";
                return (
                  <button
                    key={tab.id}
                    type="button"
                    style={{ borderRadius: "8px" }}
                    className={`flex-1 rounded-lg py-1.5 transition-all whitespace-nowrap flex items-center justify-center gap-1.5 ${
                      isSelected
                        ? tab.activeBg
                        : "text-slate-600 font-medium cursor-default"
                    }`}
                  >
                    <span style={{ fontSize: "12px" }} className="text-[12px] leading-tight">{tab.label}</span>
                    <span
                      className={`w-[15px] h-[15px] min-w-[15px] rounded-full text-white font-bold text-[8.5px] flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-red-600 shadow-2xs"
                          : "bg-red-600/90"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 4 Conversation Cards (increased gap below tabs) */}
            <div className="mt-3.5 sm:mt-4 flex flex-col gap-2">
              {filteredConversations.map((item) => {
                const ChannelIcon = item.ChannelIcon;
                const isChannelActive = activeChannel.id === item.channelId;
                const isFocused = isChannelActive && animationPhase === "messageFocus";
                return (
                  <div
                    key={item.id}
                    style={
                      isFocused
                        ? {
                            borderColor: activeChannel.color,
                            backgroundColor: activeChannel.bgTint,
                            boxShadow: `0 4px 18px ${activeChannel.color}35`,
                          }
                        : {}
                    }
                    className={`group h-[56px] rounded-xl px-3 flex items-center justify-between transition-all duration-300 cursor-pointer ${
                      isFocused
                        ? "border-2 scale-[1.03] z-20"
                        : "bg-white border border-slate-100/90 hover:border-slate-200 hover:bg-slate-50/60 hover:shadow-2xs"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {/* Initials Avatar with Channel Micro-Badge (Shifted outward so it doesn't overlap initials) */}
                      <div className="relative shrink-0">
                        <span
                          className={`w-[38px] h-[38px] rounded-full flex items-center justify-center font-bold text-[12px] ${item.avatarBg}`}
                        >
                          {item.initials}
                        </span>
                        <span
                          className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center ring-2 ring-white shadow-2xs"
                          style={{
                            backgroundColor: item.bgTint,
                            border: `1.5px solid ${item.channelColor}`,
                            color: item.channelColor,
                          }}
                        >
                          <ChannelIcon size={9} />
                        </span>
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 leading-none">
                          <span className="text-[13px] font-bold text-[#071B4D] truncate group-hover:text-blue-600 transition-colors">
                            {item.name}
                          </span>
                          <span className="text-slate-300 text-[10px]">•</span>
                          <span className="text-[10.5px] text-slate-400 font-medium shrink-0">
                            {item.time}
                          </span>
                        </div>
                        <div className="text-[11.5px] text-slate-500 truncate mt-1 leading-tight group-hover:text-slate-700 transition-colors max-w-[185px]">
                          {item.msg}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 ml-1.5">
                      {/* Red circular badge with only number */}
                      <span
                        className={`w-5 h-5 rounded-full bg-red-600 text-white font-bold text-[10.5px] flex items-center justify-center shrink-0 shadow-2xs transition-transform duration-300 ${
                          isFocused ? "scale-115 ring-2 ring-red-300" : ""
                        }`}
                      >
                        {item.badge}
                      </span>
                      <ChevronRight
                        size={13}
                        className="text-slate-300 group-hover:text-slate-500 group-hover:translate-x-0.5 transition-all"
                      />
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

export default OmnichannelLeadCaptureVisual;

