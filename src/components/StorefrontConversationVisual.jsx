"use client";

import { sitePath } from "../utils/sitePath.js";
import { useState, useEffect, useRef } from "react";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookMessenger,
  FaTelegramPlane,
  FaEnvelope,
} from "react-icons/fa";
import { MdMessage } from "react-icons/md";
import {
  MessageSquare,
  Globe,
  Check,
  CheckCircle2,
  Store,
  CreditCard,
  Search,
  MoreVertical,
  Plus,
  Send,
  ShoppingBag,
  Reply,
  Forward,
  Star,
  Paperclip,
  ChevronRight,
  Wifi,
  Battery,
  Signal,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  ALL 7 CHANNELS DISPLAYED ON THE LEFT TABS COLUMN                  */
/* ------------------------------------------------------------------ */
const ALL_CHANNELS = [
  {
    id: "ch_wa",
    name: "WhatsApp",
    fullName: "WhatsApp Commerce",
    subText: "Commerce & Catalog",
    Icon: FaWhatsapp,
    color: "#25D366",
    darkColor: "#059669",
    bgLight: "#ECFDF5",
    borderColor: "#A7F3D0",
    badgeText: "Native WhatsApp Catalog",
    buyerName: "Alex Carter",
    buyerInitials: "AC",
    buyerAvatarBg: "bg-emerald-100 text-emerald-800",
    buyerInquiry: "Can I view your summer grocery & organics catalog?",
    time: "10:14 AM",
    storeName: "Green Valley Grocers",
    verified: true,
  },
  {
    id: "ch_ig",
    name: "Instagram",
    fullName: "Instagram Shop",
    subText: "Lookbook & DMs",
    Icon: FaInstagram,
    color: "#E1306C",
    darkColor: "#BE185D",
    bgLight: "#FDF2F8",
    borderColor: "#FBCFE8",
    badgeText: "Instagram DM Lookbook & Shop",
    buyerName: "Priya Sharma",
    buyerInitials: "PS",
    buyerAvatarBg: "bg-pink-100 text-pink-800",
    buyerInquiry: "Loved the summer collection on your story! Catalog in size 9?",
    time: "10:16 AM",
    storeName: "Vertex Luxe Apparel",
    verified: true,
  },
  {
    id: "ch_fb",
    name: "Messenger",
    fullName: "Messenger Storefront",
    subText: "Product Cards & Order",
    Icon: FaFacebookMessenger,
    color: "#0084FF",
    darkColor: "#1D4ED8",
    bgLight: "#EFF6FF",
    borderColor: "#BFDBFE",
    badgeText: "Messenger Product Cards",
    buyerName: "Daniel Kim",
    buyerInitials: "DK",
    buyerAvatarBg: "bg-blue-100 text-blue-800",
    buyerInquiry: "Looking for your pro hardware bundle and pricing catalog.",
    time: "10:17 AM",
    storeName: "Vertex Tech Store",
    verified: true,
  },
  {
    id: "ch_tg",
    name: "Telegram",
    fullName: "Telegram Mini-App",
    subText: "Web Storefront Bot",
    Icon: FaTelegramPlane,
    color: "#0088CC",
    darkColor: "#0369A1",
    bgLight: "#F0F9FF",
    borderColor: "#BAE6FD",
    badgeText: "Telegram WebApp Storefront",
    buyerName: "Michael Ross",
    buyerInitials: "MR",
    buyerAvatarBg: "bg-sky-100 text-sky-800",
    buyerInquiry: "/catalog - View current available inventory & discounts",
    time: "10:19 AM",
    storeName: "Vertex Official Bot",
    verified: true,
  },
  {
    id: "ch_rcs",
    name: "RCS",
    fullName: "RCS Business Messaging",
    subText: "Rich Cards & Carousels",
    Icon: MdMessage,
    color: "#1A73E8",
    darkColor: "#1557B0",
    bgLight: "#EBF3FE",
    borderColor: "#BFDBFE",
    badgeText: "RCS Interactive Rich Cards",
    buyerName: "Sarah Jenkins",
    buyerInitials: "SJ",
    buyerAvatarBg: "bg-blue-100 text-blue-800",
    buyerInquiry: "Can you send me the product catalog with member discounts?",
    time: "10:21 AM",
    storeName: "Vertex Official RCS",
    verified: true,
  },
  {
    id: "ch_web",
    name: "Web Chat",
    fullName: "Live Web Storefront",
    subText: "In-Widget Drawer",
    Icon: Globe,
    color: "#8B5CF6",
    darkColor: "#6D28D9",
    bgLight: "#F5F3FF",
    borderColor: "#DDD6FE",
    badgeText: "In-Widget Live Storefront",
    buyerName: "David Miller",
    buyerInitials: "DM",
    buyerAvatarBg: "bg-purple-100 text-purple-800",
    buyerInquiry: "I have a question about bulk pricing on your cloud tier.",
    time: "10:23 AM",
    storeName: "Vertex Assistant",
    verified: true,
  },
  {
    id: "ch_em",
    name: "Email",
    fullName: "Product Catalog Email",
    subText: "HTML Catalog Template",
    Icon: FaEnvelope,
    color: "#EF4444",
    darkColor: "#B91C1C",
    bgLight: "#FEF2F2",
    borderColor: "#FECACA",
    badgeText: "HTML Catalog Email Template",
    buyerName: "Emma Watson",
    buyerEmail: "emma.watson@acme.org",
    buyerInitials: "EW",
    buyerAvatarBg: "bg-rose-100 text-rose-800",
    subject: "✨ Q3 Product Catalog & Special Wholesale Pricing",
    time: "Wednesday, 10:25 AM",
    storeName: "Vertex Sales Desk",
    senderEmail: "sales@vertexsuite.com",
    verified: true,
  },
];

export const StorefrontConversationVisual = () => {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [activeIdx, setActiveIdx] = useState(0);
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

  // Auto-cycle through ALL channels one by one ("ek ek kar ke") every 4.2 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isPausedRef.current) {
        setActiveIdx((prev) => (prev + 1) % ALL_CHANNELS.length);
      }
    }, 4200);

    return () => clearInterval(timer);
  }, []);

  const activeChannel = ALL_CHANNELS[activeIdx] || ALL_CHANNELS[0];
  const ActiveIcon = activeChannel.Icon;
  const isEmail = activeChannel.id === "ch_em";

  return (
    <div className="h-full flex flex-col justify-start rounded-[16px] border border-slate-200/80 bg-gradient-to-br from-[#FAFCFF] via-[#F8FAFC] to-[#F1F5F9]/60 pt-4 sm:pt-7 lg:pt-8 px-2 sm:px-5 lg:px-6 pb-2.5 sm:pb-5 lg:pb-6 shadow-xs relative overflow-hidden font-sans">
      {/* Top Header Row: Standardized Title & Subtitle */}
      <div className="w-full max-w-[717px] mx-auto text-center mt-0">
        <h3 className="mt-0! mb-0! text-[16px]! sm:text-[21px]! lg:text-[23px]! font-extrabold! tracking-tight! text-[#071B4D]! leading-tight! text-center!">
          Storefront Inside Every Conversation
        </h3>
        <p className="mt-2! sm:mt-3! mb-0! text-[12.5px]! sm:text-[14.5px]! lg:text-[15.5px]! text-slate-500! font-normal! leading-relaxed! text-center! max-w-[550px]! mx-auto!">
          Native catalogs, product cards, and smart links across every channel.
        </p>
      </div>

      {/* Responsive Scaled Showcase Wrapper (Standardized 625px Height) */}
      <div
        ref={containerRef}
        className="mt-4 sm:mt-6 lg:mt-7 mb-2 sm:mb-0 w-full flex justify-center relative overflow-hidden"
        style={{ height: scale < 1 ? `${Math.round(625 * scale)}px` : "auto" }}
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
        <div
          style={{
            transform: scale < 1 ? `scale(${scale})` : "none",
            transformOrigin: "top center",
            width: "717px",
          }}
          className="flex items-center justify-center gap-0 shrink-0 select-none relative h-[625px] max-w-[717px] mx-auto px-2"
        >
          {/* ========================================================================= */}
          {/* LEFT: CHANNELS CARD (Generous bottom gap below Email tab, Height 496px)   */}
          {/* ========================================================================= */}
          <div className="w-[255px] bg-white rounded-[16px] border border-slate-100/90 p-3.5 pt-4 pb-7 shadow-sm flex flex-col shrink-0 h-[496px] my-auto">
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 h-[34px] shrink-0">
              <span className="text-[14.5px] font-extrabold text-[#071B4D]">Channels</span>
              <span className="text-[11.5px] font-medium text-slate-400 flex items-center gap-0.5">
                {ALL_CHANNELS.length} connected
                <ChevronRight size={12} className="text-slate-400" />
              </span>
            </div>

            {/* 7 Channel Cards with Light Background, Original Icons and Colored Borders */}
            <div className="flex flex-col gap-2 mt-3">
              {ALL_CHANNELS.map((ch, idx) => {
                const isSelected = activeIdx === idx;
                const Icon = ch.Icon;
                return (
                  <div
                    key={ch.id}
                    onClick={() => setActiveIdx(idx)}
                    style={
                      isSelected
                        ? {
                            borderColor: ch.color,
                            backgroundColor: ch.bgLight,
                            boxShadow: `0 4px 18px ${ch.color}35`,
                          }
                        : {}
                    }
                    className={`h-[50px] shrink-0 rounded-xl pl-3 pr-3 flex items-center justify-between transition-all duration-300 cursor-pointer origin-right relative ${
                      isSelected
                        ? "border-2 scale-[1.02] z-20"
                        : "bg-white border border-slate-100 hover:border-slate-200 hover:bg-slate-50/60 shadow-2xs"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0 pr-2">
                      {/* Light Background + Original Icon */}
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 shadow-2xs"
                        style={{
                          backgroundColor: ch.bgLight,
                          color: ch.color,
                        }}
                      >
                        <Icon size={15} />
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
                          {ch.subText}
                        </div>
                      </div>
                    </div>

                    {/* Channel Tab Right Dot Slot (Transparent anchor: SVG draws the dot and line at exact same coordinate) */}
                    <div className="shrink-0 flex items-center justify-center relative w-4 h-4 pointer-events-none" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* CENTER: DOTTED NETWORK CONNECTOR LINES (Width 110px, Height 496px)        */}
          {/* ========================================================================= */}
          <div className="relative w-[110px] h-[496px] shrink-0 my-auto flex items-center justify-center">
            {/* SVG Mask: progressively draws line behind moving dot */}
            <svg
              key={`svg-${activeIdx}-${activeChannel.id}`}
              className="w-full h-full overflow-visible pointer-events-none z-20"
              viewBox="0 0 110 496"
              fill="none"
            >
              <defs>
                <mask id={`mask-line-${activeChannel.id}`}>
                  <path
                    d={`M -26 ${69 + activeIdx * 58} C 30 ${69 + activeIdx * 58}, 70 248, 110 248`}
                    pathLength="100"
                    stroke="#FFFFFF"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="100"
                    strokeDashoffset="100"
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      values="100; 0; 0; 0"
                      keyTimes="0; 0.38; 0.95; 1"
                      dur="4.2s"
                      fill="freeze"
                    />
                  </path>
                </mask>
              </defs>

              {/* 7 DOTTED Channel Connecting Curves starting directly from each tab's right dot */}
              {ALL_CHANNELS.map((ch, idx) => {
                const isSelected = activeIdx === idx;
                const startY = 69 + idx * 58;
                const dotX = -26; // Exact horizontal center inside channel tab's right edge
                const endX = 110;
                const endY = 248;
                const path = `M ${dotX} ${startY} C 30 ${startY}, 70 ${endY}, ${endX} ${endY}`;

                return (
                  <g key={`slot-${ch.id}`}>
                    {/* Channel Tab Right Dot: Drawn in SVG at exact center of the tab's right slot */}
                    <circle
                      cx={dotX}
                      cy={startY}
                      r="3.5"
                      fill={ch.color}
                      stroke="#FFFFFF"
                      strokeWidth="1.2"
                      className="transition-colors duration-300"
                    />
                    {isSelected && (
                      <circle
                        cx={dotX}
                        cy={startY}
                        r="6"
                        fill="none"
                        stroke={ch.color}
                        strokeWidth="1.2"
                        opacity="0.5"
                        className="animate-pulse"
                      />
                    )}

                    {/* Base Thin Dotted Line starting directly from the center of the tab's right dot */}
                    <path
                      d={path}
                      stroke={ch.color}
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                      opacity={isSelected ? 0.45 : 0.20}
                    />

                    {/* Active Bolder Dotted Line that activates progressively as dot moves */}
                    {isSelected && (
                      <>
                        <path
                          d={path}
                          stroke={activeChannel.color}
                          strokeWidth={2.8}
                          strokeDasharray="5 4"
                          strokeLinecap="round"
                          mask={`url(#mask-line-${activeChannel.id})`}
                        />

                        {/* Moving glowing pulse dot (identical size r="3.2" to channel dot) */}
                        <circle r="3.2" fill="#FFFFFF" stroke={activeChannel.color} strokeWidth="1.5" className="shadow-xs">
                          <animateMotion
                            path={path}
                            dur="4.2s"
                            keyTimes="0; 0.38; 1"
                            keyPoints="0; 1; 1"
                            calcMode="linear"
                            fill="freeze"
                          />
                          <animate
                            attributeName="opacity"
                            values="1; 1; 1; 0"
                            keyTimes="0; 0.38; 0.95; 1"
                            dur="4.2s"
                            fill="freeze"
                          />
                        </circle>
                      </>
                    )}
                  </g>
                );
              })}

              {/* Single Docking Dot on Mobile Wireframe (Matching size r="3.2") */}
              <circle
                cx={110}
                cy={248}
                r="3.2"
                fill={activeChannel.color}
                stroke="#FFFFFF"
                strokeWidth="1.5"
                className="transition-colors duration-300"
              />
              <circle
                cx={110}
                cy={248}
                r="6"
                fill="none"
                stroke={activeChannel.color}
                strokeWidth="1"
                opacity="0.4"
                className="transition-colors duration-300 animate-pulse"
              />
            </svg>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT: REAL SMARTPHONE WIREFRAME (305px x 610px, exact 19.5:9 ratio)       */}
          {/* ========================================================================= */}
          <div className="w-[305px] h-[610px] shrink-0 relative flex items-center justify-center my-auto">
            {/* Phone Hardware Side Buttons (Wireframe Realism) */}
            <span className="absolute -left-[3px] top-[115px] w-[3px] h-[32px] bg-slate-700 rounded-l-xs z-0" />
            <span className="absolute -left-[3px] top-[158px] w-[3px] h-[32px] bg-slate-700 rounded-l-xs z-0" />
            <span className="absolute -right-[3px] top-[132px] w-[3px] h-[46px] bg-slate-700 rounded-r-xs z-0" />

            {/* Mobile Wireframe Outer Frame (Clean, No Heavy Shadow) */}
            <div
              className="w-full h-full bg-[#0F172A] rounded-[46px] p-[7px] relative flex flex-col overflow-hidden border border-slate-700/80 z-10"
            >
              {/* Inner Screen Surface */}
              <div
                style={{
                  borderColor: `${activeChannel.color}35`,
                }}
                className="w-full h-full bg-white rounded-[40px] flex flex-col justify-between overflow-hidden relative border"
              >
                {/* 1. Mobile Status Bar with Dynamic Island */}
                <div className="pt-2 px-5 pb-1 flex items-center justify-between text-[10px] font-bold text-slate-800 shrink-0 z-30 select-none bg-white">
                  {/* Left: Time */}
                  <span className="text-[9.5px] font-extrabold tracking-tight">9:41</span>

                  {/* Center: Dynamic Island Capsule */}
                  <div className="w-19 h-3.5 bg-slate-950 rounded-full flex items-center justify-end pr-1.5 shadow-2xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-700 block" />
                  </div>

                  {/* Right: Signal, Wifi, Battery */}
                  <div className="flex items-center gap-1.5 text-slate-800">
                    <Signal size={9.5} className="stroke-[2.5]" />
                    <Wifi size={9.5} className="stroke-[2.5]" />
                    <Battery size={11.5} className="stroke-[2.5] fill-slate-800" />
                  </div>
                </div>

                {isEmail ? (
                  <>
                    {/* Mobile Email Client Header Bar */}
                    <div className="px-3 pt-1 pb-1.5 border-b border-slate-100 shrink-0 bg-white">
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1 min-w-0">
                          <span className="text-[10px] font-extrabold text-[#071B4D] truncate leading-tight">
                            {activeChannel.subject}
                          </span>
                          <span className="text-[7px] font-bold bg-rose-50 text-rose-700 border border-rose-200 px-1 py-0.5 rounded shrink-0">
                            Inbox
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-slate-400 shrink-0">
                          <span className="text-[8px] text-slate-400 font-semibold">10:25 AM</span>
                          <Star size={10} className="text-amber-400 fill-amber-400 cursor-pointer" />
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[8px] text-slate-500 mt-1">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="w-4 h-4 rounded-full bg-rose-100 text-rose-800 font-extrabold text-[7px] flex items-center justify-center shrink-0">
                            {activeChannel.buyerInitials}
                          </span>
                          <span className="truncate text-[8px]">
                            <strong className="text-slate-800 font-bold">{activeChannel.storeName}</strong> to me
                          </span>
                        </div>
                        <span className="text-[7.5px] text-emerald-600 font-semibold flex items-center gap-0.5 shrink-0">
                          <CheckCircle2 size={8.5} className="text-emerald-500" /> Verified
                        </span>
                      </div>
                    </div>

                    {/* Mobile Email Template Content */}
                    <div className="flex-1 px-2.5 py-1.5 flex flex-col justify-between overflow-hidden bg-slate-50/50">
                      {/* Email Letterhead */}
                      <div className="bg-white rounded-xl p-2 border border-slate-200/80 shadow-2xs">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-1 mb-1">
                          <div className="flex items-center gap-1">
                            <div className="w-3.5 h-3.5 rounded bg-rose-500 text-white flex items-center justify-center p-0.5">
                              <img src={sitePath("/assets/images/logo.png")} alt="Vertex" className="w-full h-full object-contain brightness-0 invert" />
                            </div>
                            <span className="text-[8.5px] font-extrabold text-[#071B4D] tracking-tight">VERTEX SUITE</span>
                          </div>
                          <span className="text-[7px] font-bold text-slate-400">Q3 Catalog</span>
                        </div>
                        <p className="text-[8px] text-slate-600 leading-snug">
                          Hi {activeChannel.buyerName.split(" ")[0]}, here are the featured solutions from our commercial catalog:
                        </p>
                      </div>

                      {/* Products Grid: 2 Mobile Cards */}
                      <div className="space-y-1.5 my-auto py-0.5">
                        {/* Mobile Product 1 */}
                        <div className="bg-white rounded-xl p-2 border border-slate-200/90 shadow-2xs flex items-center justify-between gap-1.5">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center shrink-0">
                              <Store size={15} className="text-[#EF4444]" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-[9px] font-bold text-slate-900 leading-tight truncate">
                                Vertex Pro Smart POS
                              </div>
                              <div className="text-[7.5px] text-emerald-600 font-bold leading-tight mt-0.5">
                                ● In Stock • $349.00
                              </div>
                            </div>
                          </div>
                          <button type="button" className="bg-[#EF4444] hover:bg-[#DC2626] text-white text-[8px] font-bold px-2 py-1 rounded-lg transition-colors cursor-pointer shrink-0 shadow-2xs">
                            Order
                          </button>
                        </div>

                        {/* Mobile Product 2 */}
                        <div className="bg-white rounded-xl p-2 border border-slate-200/90 shadow-2xs flex items-center justify-between gap-1.5">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center shrink-0">
                              <Globe size={15} className="text-indigo-600" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-[9px] font-bold text-slate-900 leading-tight truncate">
                                Omnichannel Cloud Suite
                              </div>
                              <div className="text-[7.5px] text-indigo-600 font-bold leading-tight mt-0.5">
                                ● 7 Channels • $89.00/mo
                              </div>
                            </div>
                          </div>
                          <button type="button" className="bg-[#EF4444] hover:bg-[#DC2626] text-white text-[8px] font-bold px-2 py-1 rounded-lg transition-colors cursor-pointer shrink-0 shadow-2xs">
                            Order
                          </button>
                        </div>
                      </div>

                      {/* Mobile Email Footer Note */}
                      <div className="text-[7px] text-slate-400 text-center py-0.5">
                        Questions? Simply reply to this thread to reach your dedicated manager.
                      </div>
                    </div>

                    {/* Mobile Email Action Bar */}
                    <div className="px-2.5 py-1.5 border-t border-slate-100 flex items-center justify-between bg-white shrink-0">
                      <div className="flex items-center gap-1">
                        <button type="button" className="flex items-center gap-1 px-2 py-0.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-[8.5px] font-bold text-slate-700 shadow-2xs transition-colors cursor-pointer">
                          <Reply size={9} className="text-slate-500" />
                          <span>Reply</span>
                        </button>
                        <button type="button" className="flex items-center gap-1 px-2 py-0.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-[8.5px] font-bold text-slate-700 shadow-2xs transition-colors cursor-pointer">
                          <Forward size={9} className="text-slate-500" />
                          <span>Forward</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-0.5 text-[7.5px] font-bold text-slate-600 bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded-md">
                        <Paperclip size={8} className="text-slate-400" />
                        <span>catalog.pdf</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    {/* 2. Mobile App Header Bar */}
                    <div className="px-3 py-1.5 border-b border-slate-100 flex items-center justify-between bg-white shrink-0">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <div
                          style={{ backgroundColor: activeChannel.color }}
                          className="w-6.5 h-6.5 rounded-full text-white flex items-center justify-center shrink-0 shadow-2xs"
                        >
                          <ActiveIcon size={12} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="text-[10.5px] font-extrabold text-[#071B4D] leading-tight truncate">
                              {activeChannel.storeName}
                            </span>
                            {activeChannel.verified && (
                              <CheckCircle2 size={10} className="text-emerald-500 fill-emerald-500 text-white shrink-0" />
                            )}
                          </div>
                          <span className="text-[7.5px] text-emerald-600 font-semibold leading-none block mt-0.5">
                            ● Verified Storefront
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-slate-400 shrink-0">
                        <Search size={12} className="hover:text-slate-600 cursor-pointer" />
                        <MoreVertical size={12} className="hover:text-slate-600 cursor-pointer" />
                      </div>
                    </div>

                    {/* 3. Mobile Chat Body */}
                    <div className="flex-1 px-2.5 py-2 flex flex-col justify-center gap-2 overflow-hidden bg-[#FAFBFD]">
                      {/* Buyer Message Bubble */}
                      <div className="flex items-start gap-1.5 max-w-[94%]">
                        <span
                          className={`w-5.5 h-5.5 rounded-full flex items-center justify-center font-extrabold text-[8px] shrink-0 shadow-2xs mt-0.5 ${activeChannel.buyerAvatarBg}`}
                        >
                          {activeChannel.buyerInitials}
                        </span>
                        <div className="bg-white border border-slate-200/70 rounded-2xl rounded-tl-xs px-2.5 py-1.5 text-slate-800 text-[9px] font-medium leading-relaxed shadow-2xs">
                          {activeChannel.buyerInquiry}
                          <div className="text-[7px] text-slate-400 text-right mt-0.5">
                            {activeChannel.time}
                          </div>
                        </div>
                      </div>

                      {/* Channel-Specific Native Catalog Card */}
                      {/* A. WHATSAPP NATIVE CATALOG */}
                      {activeChannel.id === "ch_wa" && (
                        <div className="flex flex-col items-end w-full">
                          <div className="w-full bg-[#E7FCE8] border border-[#A7F3D0] rounded-2xl rounded-tr-xs p-2 shadow-2xs text-left">
                            <div className="bg-white rounded-xl p-1.5 flex items-center gap-2 border border-slate-200/80 shadow-2xs">
                              <div className="w-8.5 h-8.5 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                                <Store size={16} className="text-[#059669]" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-[9.5px] font-bold text-[#111B21] leading-tight truncate">
                                  Green Valley Grocer
                                </div>
                                <div className="text-[7.5px] text-[#667781] leading-tight mt-0.5 truncate">
                                  Fresh Organics • 32 Items
                                </div>
                                <div className="text-[8px] font-bold text-emerald-700 leading-tight mt-0.5">
                                  Starts at $4.99
                                </div>
                              </div>
                            </div>

                            <div className="text-[8.5px] text-[#111B21] leading-snug mt-1 px-0.5">
                              Browse catalog products and tap to order directly in WhatsApp.
                            </div>

                            <div className="flex items-center justify-end gap-1 mt-0.5 text-[7px] text-[#059669]">
                              <span>10:15 AM</span>
                              <div className="flex -space-x-1">
                                <Check size={8} className="stroke-[3]" />
                                <Check size={8} className="stroke-[3]" />
                              </div>
                            </div>

                            <div className="mt-1.5 pt-1 border-t border-emerald-200/80">
                              <div className="w-full bg-white hover:bg-emerald-50/60 border border-emerald-300 rounded-xl py-1 text-center text-[9px] font-bold text-[#00A884] shadow-2xs transition-colors cursor-pointer">
                                View catalog
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* B. INSTAGRAM SHOP LOOKBOOK */}
                      {activeChannel.id === "ch_ig" && (
                        <div className="flex flex-col items-end w-full">
                          <div className="w-full bg-[#FDF2F8] border border-[#FBCFE8] rounded-2xl rounded-tr-xs p-2 shadow-2xs text-left">
                            <div className="bg-white rounded-xl p-1.5 flex items-center gap-2 border border-pink-100 shadow-2xs">
                              <div className="w-8.5 h-8.5 rounded-lg bg-pink-50 border border-pink-200 flex items-center justify-center shrink-0">
                                <ShoppingBag size={16} className="text-[#E1306C]" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-[9.5px] font-bold text-slate-900 leading-tight truncate">
                                  Summer Lookbook 2026
                                </div>
                                <div className="text-[7.5px] text-pink-700 font-semibold leading-tight mt-0.5 truncate">
                                  Footwear • 24 Items
                                </div>
                                <div className="text-[8px] font-bold text-slate-700 leading-tight mt-0.5">
                                  From $29.00
                                </div>
                              </div>
                              <span className="text-[7px] bg-pink-100 text-pink-800 font-bold px-1.5 py-0.5 rounded-full shrink-0">
                                Shop
                              </span>
                            </div>

                            <div className="text-[8.5px] text-slate-700 leading-snug mt-1 px-0.5">
                              Tap tagged items to inspect size options or check out in Instagram DMs.
                            </div>

                            <div className="mt-1.5 pt-1 border-t border-pink-200/80">
                              <div className="w-full bg-[#E1306C] hover:bg-[#BE185D] text-white rounded-xl py-1 text-center text-[9px] font-bold shadow-2xs transition-colors cursor-pointer">
                                Browse Lookbook & Shop
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* C. MESSENGER INTERACTIVE PRODUCT CARD */}
                      {activeChannel.id === "ch_fb" && (
                        <div className="flex flex-col items-end w-full">
                          <div className="w-full bg-[#EFF6FF] border border-[#BFDBFE] rounded-2xl rounded-tr-xs p-2 shadow-2xs text-left">
                            <div className="bg-white rounded-xl p-1.5 flex items-center gap-2 border border-blue-100 shadow-2xs">
                              <div className="w-8.5 h-8.5 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                                <CreditCard size={16} className="text-[#0084FF]" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-[9.5px] font-bold text-slate-900 leading-tight truncate">
                                  Pro Hardware Bundle
                                </div>
                                <div className="text-[7.5px] text-blue-700 font-semibold leading-tight mt-0.5 truncate">
                                  Enterprise Kit • $49.00
                                </div>
                                <div className="text-[8px] text-emerald-600 font-bold leading-tight mt-0.5">
                                  In Stock
                                </div>
                              </div>
                            </div>

                            <div className="text-[8.5px] text-slate-700 leading-snug mt-1 px-0.5">
                              Interactive in-chat catalog with seamless ordering.
                            </div>

                            <div className="mt-1.5 pt-1 border-t border-blue-200/80">
                              <div className="w-full bg-[#0084FF] hover:bg-[#1D4ED8] text-white rounded-xl py-1 text-center text-[9px] font-bold shadow-2xs transition-colors cursor-pointer">
                                View Product Details
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* D. TELEGRAM MINI-APP STOREFRONT */}
                      {activeChannel.id === "ch_tg" && (
                        <div className="flex flex-col items-end w-full">
                          <div className="w-full bg-[#F0F9FF] border border-[#BAE6FD] rounded-2xl rounded-tr-xs p-2 shadow-2xs text-left">
                            <div className="bg-white rounded-xl p-1.5 flex items-center gap-2 border border-sky-100 shadow-2xs">
                              <div className="w-8.5 h-8.5 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center shrink-0">
                                <FaTelegramPlane size={16} className="text-[#0088CC]" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-[9.5px] font-bold text-slate-900 leading-tight truncate">
                                  Vertex Digital Mini-App
                                </div>
                                <div className="text-[7.5px] text-sky-700 font-semibold leading-tight mt-0.5 truncate">
                                  18 Live Products • Fast WebApp
                                </div>
                                <div className="text-[8px] text-emerald-600 font-bold leading-tight mt-0.5">
                                  Stars Enabled
                                </div>
                              </div>
                            </div>

                            <div className="text-[8.5px] text-slate-700 leading-snug mt-1 px-0.5">
                              Launches native Telegram WebApp without leaving your chat window.
                            </div>

                            <div className="mt-1.5 pt-1 border-t border-sky-200/80">
                              <div className="w-full bg-[#0088CC] hover:bg-[#0369A1] text-white rounded-xl py-1 text-center text-[9px] font-bold shadow-2xs transition-colors cursor-pointer">
                                Open Storefront (Mini App)
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* E. RCS INTERACTIVE RICH CARD STOREFRONT */}
                      {activeChannel.id === "ch_rcs" && (
                        <div className="flex flex-col items-end w-full">
                          <div className="w-full bg-[#EBF3FE] border border-[#BFDBFE] rounded-2xl rounded-tr-xs p-2 shadow-2xs text-left">
                            <div className="bg-white rounded-xl p-1.5 flex items-center gap-2 border border-blue-100 shadow-2xs">
                              <div className="w-8.5 h-8.5 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                                <img src={sitePath("/assets/images/rcs.svg")} alt="RCS" className="w-5 h-5 object-contain" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-[9.5px] font-bold text-slate-900 leading-tight truncate">
                                  RCS Interactive Catalog
                                </div>
                                <div className="text-[7.5px] text-blue-700 font-semibold leading-tight mt-0.5 truncate">
                                  Google Verified • Instant Buy
                                </div>
                                <div className="text-[8px] text-emerald-600 font-bold leading-tight mt-0.5">
                                  Auto-Applied 20% Off
                                </div>
                              </div>
                            </div>

                            <div className="text-[8.5px] text-slate-700 leading-snug mt-1 px-0.5">
                              Google Verified RCS card with rich carousels and 1-tap checkout.
                            </div>

                            <div className="mt-1.5 pt-1 border-t border-blue-200/80">
                              <div className="w-full bg-[#1A73E8] hover:bg-[#1557B0] text-white rounded-xl py-1 text-center text-[9px] font-bold shadow-2xs transition-colors cursor-pointer">
                                Browse RCS Catalog
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* F. WEB CHAT IN-WIDGET STOREFRONT */}
                      {activeChannel.id === "ch_web" && (
                        <div className="flex flex-col items-end w-full">
                          <div className="w-full bg-[#F5F3FF] border border-[#DDD6FE] rounded-2xl rounded-tr-xs p-2 shadow-2xs text-left">
                            <div className="bg-white rounded-xl p-1.5 flex items-center gap-2 border border-purple-100 shadow-2xs">
                              <div className="w-8.5 h-8.5 rounded-lg bg-purple-50 border border-purple-200 flex items-center justify-center shrink-0">
                                <Globe size={16} className="text-[#8B5CF6]" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-[9.5px] font-bold text-slate-900 leading-tight truncate">
                                  In-Widget Live Storefront
                                </div>
                                <div className="text-[7.5px] text-purple-700 font-semibold leading-tight mt-0.5 truncate">
                                  Browse full inventory in chat
                                </div>
                                <div className="text-[8px] text-emerald-600 font-bold leading-tight mt-0.5">
                                  Instant Bag Sync
                                </div>
                              </div>
                            </div>

                            <div className="text-[8.5px] text-slate-700 leading-snug mt-1 px-0.5">
                              Interactive product picker & live inventory sync in web chat.
                            </div>

                            <div className="mt-1.5 pt-1 border-t border-purple-200/80">
                              <div className="w-full bg-[#8B5CF6] hover:bg-[#6D28D9] text-white rounded-xl py-1 text-center text-[9px] font-bold shadow-2xs transition-colors cursor-pointer">
                                Open Floating Storefront
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* 4. Mobile Chat Input Bar */}
                    <div className="px-2.5 py-1.5 border-t border-slate-100 bg-white flex items-center gap-1.5 shrink-0">
                      <div className="flex-1 bg-slate-100 rounded-full px-2.5 py-1 flex items-center justify-between">
                        <span className="text-[8.5px] text-slate-400 font-normal">
                          {activeChannel.id === "ch_rcs" ? "RCS message..." : "Type a message..."}
                        </span>
                        <Plus size={11} className="text-slate-400 hover:text-slate-600 cursor-pointer" />
                      </div>
                      <div
                        style={{ backgroundColor: activeChannel.color }}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-white shrink-0 shadow-2xs cursor-pointer"
                      >
                        <Send size={10} className="ml-0.5" />
                      </div>
                    </div>
                  </>
                )}

                {/* 5. Mobile Phone Bottom Home Indicator Bar */}
                <div className="pt-0.5 pb-1 flex justify-center shrink-0 bg-white z-30">
                  <span className="w-20 h-1 bg-slate-900/30 rounded-full block" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StorefrontConversationVisual;
