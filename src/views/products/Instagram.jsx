"use client";

import { sitePath } from "../../utils/sitePath.js";
import React, { useState, useEffect } from "react";
import { FaInstagram } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bookmark,
  Bot,
  Calendar,
  CalendarDays,
  CheckCircle,
  Clock3,
  Clapperboard,
  Download,
  Eye,
  FileText,
  Filter,
  Folder,
  FolderOpen,
  Heart,
  HeartHandshake,
  House,
  Inbox,
  Megaphone,
  MessageCircle,
  MessageSquare,
  MousePointerClick,
  Pause,
  PieChart,
  Play,
  Plus,
  Search,
  Send,
  Smile,
  Sparkles,
  Tag,
  Target,
  TrendingUp,
  User,
  UserCheck,
  UserRound,
  Users,
  Zap,
} from "lucide-react";

const HERO_BULLETS = [
  {
    num: "01",
    title: "Reply to DMs",
    desc: "Instantly reply to DMs and never miss a customer.",
    icon: MessageCircle,
    color: "#ff3e75",
    bg: "rgba(255, 62, 117, 0.12)",
    iconGrad: "linear-gradient(135deg, #ff4f8b 0%, #ff2a5f 100%)",
  },
  {
    num: "02",
    title: "Reply to comments",
    desc: "Turn every comment into a conversation.",
    icon: Bot,
    color: "#8b5cf6",
    bg: "rgba(139, 92, 246, 0.12)",
    iconGrad: "linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)",
  },
  {
    num: "03",
    title: "Reply to leads",
    desc: "Capture leads from DMs and save them instantly.",
    icon: UserRound,
    color: "#ff3e75",
    bg: "rgba(255, 62, 117, 0.12)",
    iconGrad: "linear-gradient(135deg, #ff4f8b 0%, #ff2a5f 100%)",
  },
  {
    num: "04",
    title: "Track campaigns",
    desc: "Measure performance and grow what works.",
    icon: BarChart3,
    color: "#8b5cf6",
    bg: "rgba(139, 92, 246, 0.12)",
    iconGrad: "linear-gradient(135deg, #a78bfa 0%, #7c3aed 100%)",
  },
];

const GROWTH_FEATURES = [
  {
    title: "Campaigns",
    items: ["Instagram Ads", "Contest & Giveaway", "Trend Management"],
    icon: Send,
    iconGradient: "linear-gradient(135deg,#f047a0 0%,#d8378d 100%)",
    cardGradient:
      "linear-gradient(145deg,rgba(255,221,238,.96) 0%,rgba(255,241,247,.9) 58%,rgba(255,255,255,.96) 100%)",
    glow: "rgba(240,71,160,.25)",
  },
  {
    title: "Conversations",
    items: ["DM Automation", "Comment Automation", "AI Chat Assistant"],
    icon: MessageCircle,
    iconGradient: "linear-gradient(135deg,#8a55ee 0%,#6c46dc 100%)",
    cardGradient:
      "linear-gradient(145deg,rgba(237,225,255,.98) 0%,rgba(247,241,255,.92) 60%,rgba(255,255,255,.96) 100%)",
    glow: "rgba(138,85,238,.23)",
  },
  {
    title: "Inbox & Teams",
    items: ["Shared Inbox", "Agent Handoff", "Notes & Mentions"],
    icon: Users,
    iconGradient: "linear-gradient(135deg,#ff8c33 0%,#f36a28 100%)",
    cardGradient:
      "linear-gradient(145deg,rgba(255,227,211,.98) 0%,rgba(255,242,232,.92) 60%,rgba(255,255,255,.96) 100%)",
    glow: "rgba(255,140,51,.24)",
  },
  {
    title: "Leads & Content",
    items: ["Lead Management", "Content Library", "Media Storage"],
    icon: FolderOpen,
    iconGradient: "linear-gradient(135deg,#f14483 0%,#e3316f 100%)",
    cardGradient:
      "linear-gradient(145deg,rgba(255,218,231,.98) 0%,rgba(255,239,245,.92) 60%,rgba(255,255,255,.96) 100%)",
    glow: "rgba(241,68,131,.23)",
  },
  {
    title: "Insights",
    items: ["Analytics & Reports", "Campaign ROI", "Audience Demographics"],
    icon: BarChart3,
    iconGradient: "linear-gradient(135deg,#8656e9 0%,#6845d8 100%)",
    cardGradient:
      "linear-gradient(145deg,rgba(235,226,255,.98) 0%,rgba(246,241,255,.92) 60%,rgba(255,255,255,.96) 100%)",
    glow: "rgba(134,86,233,.23)",
  },
];


const AUTOMATION_STEPS = [
  {
    number: "01",
    title: "Create Smarter Content",
    description: "Plan and create content that attracts & converts.",
    icon: Send,
    color: "#8a4ff0",
    gradient: "linear-gradient(135deg,#8b55f4 0%,#b13fdc 100%)",
    previewImage: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=700&q=86",
  },
  {
    number: "02",
    title: "Plan the Perfect Posting Time",
    description: "Analyse best times and schedule with precision.",
    icon: Clock3,
    color: "#bd46d7",
    gradient: "linear-gradient(135deg,#a955eb 0%,#e03f9d 100%)",
    previewImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=86",
  },
  {
    number: "03",
    title: "Organize Your Content Calendar",
    description: "Visual calendar to keep content consistent and on track.",
    icon: CalendarDays,
    color: "#eb4489",
    gradient: "linear-gradient(135deg,#e93e94 0%,#ff5b70 100%)",
    previewImage: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=700&q=86",
  },
  {
    number: "04",
    title: "Manage Paid & Organic Posts",
    description: "Boost high performers and balance paid & organic.",
    icon: Megaphone,
    color: "#ff7140",
    gradient: "linear-gradient(135deg,#ff5f69 0%,#ff8734 100%)",
    previewImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=86",
  },
  {
    number: "05",
    title: "Automate Comments & DMs",
    description: "Start conversations and nurture leads instantly.",
    icon: MessageCircle,
    color: "#804ce9",
    gradient: "linear-gradient(135deg,#7650eb 0%,#a33fdc 100%)",
    previewImage: "https://images.unsplash.com/photo-1553484771-047a44eee27b?auto=format&fit=crop&w=700&q=86",
  },
  {
    number: "06",
    title: "Keep Your Social Inbox Clean",
    description: "Filter & prioritise conversations that matter.",
    icon: FolderOpen,
    color: "#cc43c6",
    gradient: "linear-gradient(135deg,#b84be3 0%,#ec3e9c 100%)",
    previewImage: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=700&q=86",
  },
  {
    number: "07",
    title: "Track Trends, Sentiment & Mentions",
    description: "Monitor brand health and audience conversations.",
    icon: Zap,
    color: "#ee477e",
    gradient: "linear-gradient(135deg,#e9418d 0%,#ff5a69 100%)",
    previewImage: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=86",
  },
  {
    number: "08",
    title: "Improve With Performance Insights",
    description: "Measure performance and optimise for growth.",
    icon: TrendingUp,
    color: "#ff7540",
    gradient: "linear-gradient(135deg,#ff5d69 0%,#ff8d31 100%)",
    previewImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=86",
  },
];



function VertexLogo() {
  return (
    <div className="ig-logo">
      <span className="ig-logo-mark">
        <i />
        <b />
      </span>
      <span>Vertex Suite</span>
    </div>
  );
}

function SmallChart({ id, color }) {
  return (
    <svg className="ig-mini-chart" viewBox="0 0 76 24" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity=".28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M1 20 C8 17 13 22 19 16 C25 10 30 18 36 12 C43 6 48 15 55 9 C62 3 67 9 74 2 L74 24 L1 24 Z"
        fill={`url(#${id})`}
      />
      <path
        d="M1 20 C8 17 13 22 19 16 C25 10 30 18 36 12 C43 6 48 15 55 9 C62 3 67 9 74 2"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Phone({ activeBullet = 0 }) {
  return (
    <div className="ig-phone">
      <div className="ig-phone-screen">
        <div className="ig-status">
          <span>9:41</span>
          <span className="ig-notch" />
          <span className="ig-status-icons">
            <i />
            <b />
          </span>
        </div>

        <AnimatePresence mode="wait">
          {activeBullet === 0 && (
            <motion.div
              key="dm-screen"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="ig-screen-wrap"
            >
              <div className="ig-app-title">
                <FaInstagram />
                <span>Instagram DM</span>
                <Send size={13} />
              </div>

              <div className="ig-chat-screen flex flex-col gap-2.5 p-3 text-left">
                <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                  <span className="ig-avatar-ring">
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80"
                      alt="User"
                    />
                  </span>
                  <div>
                    <strong className="block text-[11px] text-gray-900 font-bold leading-none">
                      wanderlust.experiences
                    </strong>
                    <span className="text-[9px] text-emerald-600 font-semibold">
                      ● AI DM Active
                    </span>
                  </div>
                </div>

                <div className="ig-chat-bubble-in">
                  <p className="m-0 text-[10.5px] text-gray-700 leading-tight">
                    Hi! Can I get the price &amp; brochure for Bali package? 🌴
                  </p>
                  <span className="text-[8px] text-gray-400 mt-0.5 block">10:14 AM</span>
                </div>

                <div className="ig-chat-bubble-out">
                  <p className="m-0 text-[10.5px] text-white leading-tight font-medium">
                    Hey Sarah! ✨ Here is your exclusive 5-Day Luxury Bali Villa voucher: <b className="text-yellow-200">$899/couple</b> (Save 25%)!
                  </p>
                  <span className="text-[8px] text-pink-200 mt-1 block">Auto-replied in 0.1s ✓</span>
                </div>

                <div className="flex flex-col gap-1.5 mt-1">
                  <button type="button" className="ig-chat-action-btn">
                    📄 View Brochure PDF
                  </button>
                  <button type="button" className="ig-chat-action-btn ig-btn-highlight">
                    📅 Book Villa ($899)
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {activeBullet === 1 && (
            <motion.div
              key="comments-screen"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="ig-screen-wrap"
            >
              <div className="ig-app-title">
                <FaInstagram />
                <span>Comment Auto-Reply</span>
                <MessageCircle size={13} />
              </div>

              <div className="p-3 text-left">
                <div className="relative rounded-lg overflow-hidden h-[105px] mb-2.5">
                  <img
                    src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=600&q=80"
                    alt="Reel"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 bg-black/60 text-white text-[8px] px-2 py-0.5 rounded-full font-bold">
                    POPULAR REEL
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="bg-pink-50/80 border border-pink-200 p-2 rounded-lg text-[10px]">
                    <strong className="text-gray-900">@jessica_m:</strong> &quot;How much for this package? 😍&quot;
                    <div className="mt-1 text-pink-600 font-semibold flex items-center gap-1">
                      <Zap size={10} /> Auto-Sent DM with pricing &amp; voucher 📩
                    </div>
                  </div>
                  <div className="bg-purple-50/80 border border-purple-200 p-2 rounded-lg text-[10px]">
                    <strong className="text-gray-900">@alex_travels:</strong> &quot;Is breakfast included?&quot;
                    <div className="mt-1 text-purple-600 font-semibold flex items-center gap-1">
                      <Zap size={10} /> Auto-Replied: &quot;Yes! Buffet included 🥐 Check DM!&quot;
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeBullet === 2 && (
            <motion.div
              key="leads-screen"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="ig-screen-wrap"
            >
              <div className="ig-app-title">
                <FaInstagram />
                <span>Instant Lead Capture</span>
                <Users size={13} />
              </div>

              <div className="p-3 text-left flex flex-col gap-2.5">
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-2.5 rounded-xl shadow-sm">
                  <strong className="block text-[11px] font-bold">VIP Travel Lead Capture</strong>
                  <span className="text-[8.5px] opacity-90">Auto-Verified Instagram User</span>
                </div>

                <div className="flex flex-col gap-2 bg-gray-50 p-2.5 rounded-xl border border-gray-200 text-[10px]">
                  <div>
                    <label className="text-[8.5px] text-gray-500 block uppercase font-bold">Lead Name</label>
                    <span className="font-semibold text-gray-900">Sarah Jenkins</span>
                  </div>
                  <div>
                    <label className="text-[8.5px] text-gray-500 block uppercase font-bold">Verified Contact</label>
                    <span className="font-semibold text-emerald-700 flex items-center gap-1">
                      +1 (555) 019-2834 ✓
                    </span>
                  </div>
                  <div>
                    <label className="text-[8.5px] text-gray-500 block uppercase font-bold">Intent Score</label>
                    <span className="bg-emerald-100 text-emerald-800 text-[8.5px] px-2 py-0.5 rounded font-bold inline-block">
                      🔥 High Intent (Ready to Buy)
                    </span>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-[9.5px] font-bold p-2 rounded-lg text-center shadow-sm">
                  ✓ Synced to CRM &amp; Automated DM Sent
                </div>
              </div>
            </motion.div>
          )}

          {activeBullet === 3 && (
            <motion.div
              key="campaign-screen"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="ig-screen-wrap"
            >
              <div className="ig-app-title">
                <FaInstagram />
                <span>Campaign Analytics</span>
                <TrendingUp size={13} />
              </div>

              <div className="p-3 text-left flex flex-col gap-2.5">
                <div className="flex items-center justify-between">
                  <div>
                    <strong className="block text-[11px] text-gray-900 font-bold">Summer Promo Ad</strong>
                    <span className="text-[8.5px] text-gray-500">Live Ad Campaign</span>
                  </div>
                  <span className="bg-emerald-100 text-emerald-700 text-[8px] font-extrabold px-2 py-0.5 rounded-full">
                    5.4x ROI
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <div className="bg-pink-50/80 p-2 rounded-lg border border-pink-100">
                    <span className="text-[8.5px] text-pink-600 block font-semibold">Total Reach</span>
                    <strong className="text-gray-900 text-[14px]">148.5K</strong>
                  </div>
                  <div className="bg-purple-50/80 p-2 rounded-lg border border-purple-100">
                    <span className="text-[8.5px] text-purple-600 block font-semibold">DMs Converted</span>
                    <strong className="text-gray-900 text-[14px]">3,240</strong>
                  </div>
                </div>

                <div className="bg-slate-900 text-white p-2.5 rounded-xl">
                  <div className="flex justify-between items-center text-[9px] mb-1.5">
                    <span>Revenue Generated</span>
                    <strong className="text-emerald-400 text-[11px]">$28,450</strong>
                  </div>
                  <div className="flex items-end gap-1.5 h-[32px] pt-1">
                    <span className="bg-pink-500 w-full h-[35%] rounded-t-sm" />
                    <span className="bg-pink-500 w-full h-[50%] rounded-t-sm" />
                    <span className="bg-purple-500 w-full h-[45%] rounded-t-sm" />
                    <span className="bg-purple-500 w-full h-[75%] rounded-t-sm" />
                    <span className="bg-emerald-400 w-full h-[100%] rounded-t-sm" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="ig-bottom-nav">
          <House size={13} fill="#111" />
          <Search size={13} />
          <Plus size={14} />
          <Clapperboard size={13} />
          <UserRound size={13} />
        </div>
      </div>
    </div>
  );
}

function DynamicFloatingCards({ activeBullet = 0 }) {
  const cardsData = [
    // Step 0: Reply to DMs
    {
      c1: {
        icon: <Zap size={15} />,
        title: "AI DM Response",
        value: "< 0.1 sec",
        sub: "99.4% Instant Reply",
        gradient: "linear-gradient(135deg,#ff7a2f,#ff3f7c)",
      },
      c2: {
        icon: <Send size={15} />,
        title: "DM Conversions",
        value: "1,240 Sales",
        sub: "+142% Revenue via DMs",
        iconColor: "#8c53f5",
        iconBg: "rgba(140,83,245,0.12)",
      },
      c3: {
        icon: <MessageCircle size={15} />,
        title: "Automation Rate",
        value: "100% 24/7",
        sub: "Zero manual effort",
        iconColor: "#ff4078",
        iconBg: "rgba(255,64,120,0.12)",
      },
    },
    // Step 1: Reply to comments
    {
      c1: {
        icon: <MessageCircle size={15} />,
        title: "Comment Guard",
        value: "1,842 Replied",
        sub: "Converted comments to DMs",
        gradient: "linear-gradient(135deg,#8c53f5,#b13fdc)",
      },
      c2: {
        icon: <TrendingUp size={15} />,
        title: "Post Engagement",
        value: "4.8x Boost",
        sub: "Zero missed comments",
        iconColor: "#ff4078",
        iconBg: "rgba(255,74,128,0.12)",
      },
      c3: {
        icon: <Zap size={15} />,
        title: "Auto DM Trigger",
        value: "Instant",
        sub: "Keyword auto-response",
        iconColor: "#10b981",
        iconBg: "rgba(16,185,129,0.12)",
      },
    },
    // Step 2: Reply to leads
    {
      c1: {
        icon: <Users size={15} />,
        title: "New Leads Today",
        value: "256 Verified",
        sub: "+28% vs yesterday",
        gradient: "linear-gradient(135deg,#ff7a2f,#ff3f7c 50%,#9d46e3)",
      },
      c2: {
        icon: <CheckCircle size={15} />,
        title: "Instant CRM Sync",
        value: "100% Captured",
        sub: "Phone & Email verified",
        iconColor: "#10b981",
        iconBg: "rgba(16,185,129,0.12)",
      },
      c3: {
        icon: <Target size={15} />,
        title: "High-Intent Leads",
        value: "84% Qualified",
        sub: "Hot buyer pipeline",
        iconColor: "#8c53f5",
        iconBg: "rgba(140,83,245,0.12)",
      },
    },
    // Step 3: Track campaigns
    {
      c1: {
        icon: <BarChart3 size={15} />,
        title: "Campaign Ad ROI",
        value: "5.4x ROAS",
        sub: "High return ad funnel",
        gradient: "linear-gradient(135deg,#6366f1,#8b5cf6)",
      },
      c2: {
        icon: <TrendingUp size={15} />,
        title: "Attributed Sales",
        value: "$28,450",
        sub: "148.5K Campaign Reach",
        iconColor: "#10b981",
        iconBg: "rgba(16,185,129,0.12)",
      },
      c3: {
        icon: <Zap size={15} />,
        title: "Conversion Rate",
        value: "34.2%",
        sub: "Ad click to DM sale",
        iconColor: "#ff7a2f",
        iconBg: "rgba(255,122,47,0.12)",
      },
    },
  ];

  const data = cardsData[activeBullet] || cardsData[0];

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`cards-${activeBullet}`}
        initial={{ opacity: 0, scale: 0.94, y: 6 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: -6 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div className="ig-stat-card ig-card-pos-1">
          <span className="ig-instagram-icon" style={{ background: data.c1.gradient }}>
            {data.c1.icon}
          </span>
          <span className="ig-stat-copy">
            <small>{data.c1.title}</small>
            <strong>{data.c1.value}</strong>
            <em>{data.c1.sub}</em>
          </span>
        </div>

        <div className="ig-stat-card ig-card-pos-2">
          <span
            className="ig-people-icon"
            style={{ color: data.c2.iconColor, background: data.c2.iconBg }}
          >
            {data.c2.icon}
          </span>
          <span className="ig-stat-copy">
            <small>{data.c2.title}</small>
            <strong>{data.c2.value}</strong>
            <em>{data.c2.sub}</em>
          </span>
        </div>

        <div className="ig-stat-card ig-card-pos-3">
          <span
            className="ig-people-icon"
            style={{ color: data.c3.iconColor, background: data.c3.iconBg }}
          >
            {data.c3.icon}
          </span>
          <span className="ig-stat-copy">
            <small>{data.c3.title}</small>
            <strong>{data.c3.value}</strong>
            <em>{data.c3.sub}</em>
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}


function Connectors() {
  return (
    <svg
      className="ig-connectors"
      viewBox="0 0 720 680"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ig-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff4c82" />
          <stop offset="55%" stopColor="#e64ca4" />
          <stop offset="100%" stopColor="#8557f4" />
        </linearGradient>
      </defs>

      <path d="M205 252 C103 230 96 139 169 104 C216 82 255 100 286 140" />
      <path d="M493 89 C548 56 610 60 655 94" />
      <path d="M552 278 C654 270 696 326 675 406 C663 451 629 479 583 492" />
      <path d="M520 472 C560 504 570 548 548 584" />

      <circle cx="205" cy="252" r="3.5" />
      <circle cx="655" cy="94" r="3.5" />
      <circle cx="675" cy="406" r="3.5" />
      <circle cx="548" cy="584" r="3.5" />
    </svg>
  );
}


function InstagramMasonryJourneyWithPhoto() {
  return (
    <section id="instagram-silktricky-portfolio">
      <div className="silk-section-header">
        <h2>Explore High-Converting Instagram Campaigns</h2>
        <p>
          Discover real-world AI automations, DM funnels, and dynamic lead-capture workflows designed to turn casual followers into loyal customers.
        </p>
      </div>

      <div className="silk-grid-wrapper">
        <div className="silk-grid">
          {/* 1. Hero Card - Spans 2 rows on the left */}
          <article className="silk-card silk-card-hero">
            <div className="silk-hero-bg">
              <img
                src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=88"
                alt="Instagram AI Automation"
              />
              <span className="silk-hero-overlay" />
            </div>

            <div className="silk-hero-top">
              <h2 className="silk-brand-title">VERTEX INSTA AI</h2>
            </div>

            <div className="silk-hero-bottom">
              <span className="silk-hero-subtitle">Why DM Automation?</span>
              <h1 className="silk-hero-headline">TURN DMs INTO REVENUE</h1>
              <a href="#demo" className="silk-btn-cyan">
                Watch Live Demo
              </a>
              <div className="silk-dots">
                <span className="dot dot-red" />
                <span className="dot dot-cyan" />
                <span className="dot dot-cyan" />
              </div>
            </div>
          </article>

          {/* 2. Top-Middle Card: INSTANT COMMENT REPLIES */}
          <article className="silk-card silk-split-card text-left">
            <div className="silk-text-side">
              <span className="silk-category">Reels &amp; Posts Automation</span>
              <h3 className="silk-title">INSTANT COMMENT REPLIES</h3>
              <p className="silk-desc">
                Automatically trigger personalized DMs whenever followers comment keywords like "INFO" or "PRICE" on your posts and reels. Convert followers on autopilot.
              </p>
              <div className="silk-notch-right" />
              <button type="button" className="silk-badge-btn">
                <span>Explore</span>
                <ArrowRight size={11} />
              </button>
            </div>
            <div className="silk-image-side">
              <img
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=700&q=86"
                alt="Instant Comment Replies"
              />
            </div>
          </article>

          {/* 3. Top-Right Card: STORY MENTION REWARDS */}
          <article className="silk-card silk-split-card text-left">
            <div className="silk-text-side">
              <span className="silk-category">Viral Growth &amp; Funnels</span>
              <h3 className="silk-title">STORY MENTION REWARDS</h3>
              <p className="silk-desc">
                Reward fans instantly when they tag your brand in their stories. Auto-send discount coupon codes, VIP lead magnets, or exclusive links effortlessly.
              </p>
              <div className="silk-notch-right" />
              <button type="button" className="silk-badge-btn">
                <span>Explore</span>
                <ArrowRight size={11} />
              </button>
            </div>
            <div className="silk-image-side">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=86"
                alt="Story Mention Rewards"
              />
              <div className="silk-img-overlay-text">
                <strong>STORY REWARD AI</strong>
                <small>VIRAL LOOP</small>
              </div>
            </div>
          </article>

          {/* 4. Middle-Left Card: SMART CLOSER AI */}
          <article className="silk-card silk-split-card text-right">
            <div className="silk-image-side">
              <img
                src="https://images.unsplash.com/photo-1556742049-0a67d55febc2?auto=format&fit=crop&w=700&q=86"
                alt="Smart Closer AI"
              />
            </div>
            <div className="silk-text-side">
              <span className="silk-category">AI Chat Assistant</span>
              <h3 className="silk-title">SMART CLOSER AI</h3>
              <p className="silk-desc">
                Deploy AI chatbots that understand buying intent, recommend the right products in DMs, answer shipping FAQs, and effortlessly close deals 24/7.
              </p>
              <div className="silk-notch-left" />
              <button type="button" className="silk-badge-btn">
                <span>Explore</span>
                <ArrowRight size={11} />
              </button>
            </div>
          </article>

          {/* 5. Middle-Right Card: CLICK-TO-DM AD BOOST */}
          <article className="silk-card silk-split-card text-right">
            <div className="silk-image-side">
              <img
                src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=700&q=86"
                alt="Click to DM Ads"
              />
            </div>
            <div className="silk-text-side">
              <span className="silk-category">Meta Ad Funnels</span>
              <h3 className="silk-title">CLICK-TO-DM AD BOOST</h3>
              <p className="silk-desc">
                Supercharge your Meta ad ROI. When shoppers tap your Instagram ads, guide them directly into automated conversation funnels that boost conversions by 4x.
              </p>
              <div className="silk-notch-left" />
              <button type="button" className="silk-badge-btn">
                <span>Explore</span>
                <ArrowRight size={11} />
              </button>
            </div>
          </article>

          {/* 6. Bottom-Left Card: VIP DM BROADCASTS */}
          <article className="silk-card silk-split-card text-left">
            <div className="silk-text-side">
              <span className="silk-category">Re-Engagement Campaigns</span>
              <h3 className="silk-title">VIP DM BROADCASTS</h3>
              <p className="silk-desc">
                Send high-open-rate interactive DM broadcasts to opted-in subscribers for flash sales, new product drops, and VIP promotions with up to 98% open rates.
              </p>
              <div className="silk-notch-right" />
              <button type="button" className="silk-badge-btn">
                <span>Explore</span>
                <ArrowRight size={11} />
              </button>
            </div>
            <div className="silk-image-side">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=86"
                alt="VIP DM Broadcasts"
              />
            </div>
          </article>

          {/* 7. Bottom-Center Banner */}
          <article className="silk-card silk-statement-banner">
            <div className="silk-banner-bg">
              <img
                src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=88"
                alt="Instagram Revenue Banner"
              />
              <span className="silk-banner-shade" />
            </div>
            <div className="silk-banner-content">
              <h2>
                WE SUPERCHARGE YOUR INSTAGRAM PRESENCE—TURNING COMMENTS, STORIES, AND DMs INTO AUTOMATED 24/7 REVENUE GENERATORS.
              </h2>
            </div>
          </article>

          {/* 8. Bottom-Right Card: INSTA-GROWTH TRACKER */}
          <article className="silk-card silk-split-card text-left">
            <div className="silk-text-side">
              <span className="silk-category">Analytics &amp; Insights</span>
              <h3 className="silk-title">INSTA-GROWTH TRACKER</h3>
              <p className="silk-desc">
                Monitor conversion rates, lead pipeline velocity, revenue attributed to every reel, and customer sentiment with real-time analytics dashboards.
              </p>
              <div className="silk-notch-right" />
              <button type="button" className="silk-badge-btn">
                <span>Explore</span>
                <ArrowRight size={11} />
              </button>
            </div>
            <div className="silk-image-side">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=86"
                alt="Insta Growth Tracker"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default function InstagramAutomationPage() {
  const [activeBullet, setActiveBullet] = useState(0);
  const [activeTab, setActiveTab] = useState("campaigns");
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBullet((prev) => (prev + 1) % 4);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const tabsOrder = ["campaigns", "conversations", "inbox", "leads", "insights"];
    const tabTimer = setInterval(() => {
      setActiveTab((currentTab) => {
        const currentIndex = tabsOrder.indexOf(currentTab);
        const nextIndex = (currentIndex + 1) % tabsOrder.length;
        return tabsOrder[nextIndex];
      });
    }, 4500);

    return () => clearInterval(tabTimer);
  }, [isAutoPlaying]);

  return (
    <>
      <section id="instagram-hero-v3">
        <span className="ig-sparkles" />

        <div className="ig-hero-main-wrapper">
          {/* LEFT SECTION: Heading + (Sub-row: Description/CTA + Bullets) */}
          <div className="ig-hero-left-section">
            <span className="ig-label">
              <FaInstagram size={24} className="mr-2 inline text-pink-500 font-bold" style={{ strokeWidth: "1.2px", stroke: "#ec4899" }} />
              <span>Instagram Ads &amp; DM Automation</span>
            </span>

            <h1 style={{ transform: "translateY(-16px)" }}>
              <span className="block whitespace-nowrap">
                Make <span className="ig-brand-text">Instagram</span> Your
              </span>
              <span className="block whitespace-nowrap" style={{ marginTop: "-0.28em" }}>
                Smartest Sales Channel
              </span>
            </h1>

            <div className="ig-hero-sub-row flex flex-col gap-6 mt-4">
              {/* Automatically Bullets Column */}
              <div className="ig-hero-bullets-box shrink-0 ml-4" style={{ paddingLeft: 0, borderLeft: "none", marginRight: 0 }}>
                <span className="ig-bullets-eyebrow">Automatically</span>

                <div className="ig-bullets">
                  <svg width="0" height="0" className="absolute">
                    <defs>
                      <linearGradient id="ig-tick-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#a12bd8" />
                        <stop offset="52%" stopColor="#ef3c80" />
                        <stop offset="100%" stopColor="#ff792f" />
                      </linearGradient>
                    </defs>
                  </svg>
                  {HERO_BULLETS.map(({ title }, idx) => {
                    const isActive = activeBullet === idx;
                    return (
                      <div
                        key={title}
                        onClick={() => setActiveBullet(idx)}
                        className={`ig-bullet-item ${isActive ? "ig-bullet-active" : "ig-bullet-muted"}`}
                        role="button"
                        tabIndex={0}
                      >
                        <span className="ig-bullet-icon">
                          <CheckCircle
                            size={20}
                            strokeWidth={isActive ? 2.4 : 1.8}
                            style={isActive ? { stroke: "url(#ig-tick-grad)" } : { stroke: "rgba(161, 43, 216, 0.55)" }}
                          />
                        </span>
                        <span className="ig-bullet-text">{title}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Let's Go Button + Join 2,000+ Brands Banner */}
              <div className="ig-actions flex flex-wrap items-center gap-24 mt-2">
                <a href={sitePath("/signup")} className="ig-primary-button shrink-0">
                  Let&apos;s Go <ArrowRight size={16} />
                </a>

                {/* Overlapping User Avatars + Brand Counter text */}
                <div className="flex items-center gap-3.5 ml-12">
                  <div className="flex -space-x-2.5 items-center py-1">
                    <img
                      className="inline-block ring-2 ring-white shadow-sm shrink-0"
                      style={{ width: "34px", height: "34px", borderRadius: "50%", objectFit: "cover" }}
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80"
                      alt="User 1"
                    />
                    <img
                      className="inline-block ring-2 ring-white shadow-sm shrink-0"
                      style={{ width: "34px", height: "34px", borderRadius: "50%", objectFit: "cover" }}
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80"
                      alt="User 2"
                    />
                    <img
                      className="inline-block ring-2 ring-white shadow-sm shrink-0"
                      style={{ width: "34px", height: "34px", borderRadius: "50%", objectFit: "cover" }}
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80"
                      alt="User 3"
                    />
                    <img
                      className="inline-block ring-2 ring-white shadow-sm shrink-0"
                      style={{ width: "34px", height: "34px", borderRadius: "50%", objectFit: "cover" }}
                      src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=80&q=80"
                      alt="User 4"
                    />
                  </div>

                  <p className="text-[12px] text-slate-600 font-medium leading-tight max-w-[210px]">
                    Join <span className="font-bold text-pink-600">2,000+</span> brands automating their Instagram conversations
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* COL 3: Center Girl Photo Space (instagirl.webp) */}
          <div className="ig-hero-girl-col">
            <div className="ig-girl-container">
              <img
                src={sitePath("/assets/images/instagirl.webp")}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "instagirl.webp";
                }}
                alt="Instagram Automation User"
                className="ig-girl-img"
                style={{ width: "100%", minWidth: "400px", maxHeight: "580px", objectFit: "cover" }}
              />
            </div>
          </div>

          {/* COL 4: Right Message Flow Cards */}
          <div className="ig-hero-cards-col">
            <div className="ig-flow-cards-stack">
              {/* Card 1: Comment Card — top, shifted left */}
              <div className={`ig-flow-card ig-card-white ig-card-pos-1 ${activeBullet === 1 ? "ig-flow-active-white" : ""}`}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
                      alt="sophiabeauty profile"
                      className="ig-profile-circle-img"
                    />
                    <span className="text-[11px] font-bold text-slate-900 leading-none">sophiabeauty</span>
                  </div>
                  <span className="text-[8.5px] font-medium text-slate-400 leading-none">2m</span>
                </div>
                <p className="text-[10px] font-medium text-slate-800 mb-1.5 leading-tight pl-6">
                  Love this post! Can you send the details? 💜
                </p>
                <div className="flex items-center justify-between text-[9px] pl-6">
                  <span className="text-slate-500 font-semibold cursor-pointer hover:underline leading-none">Reply</span>
                  <span className="ig-insta-badge">
                    <FaInstagram size={11} />
                  </span>
                </div>
              </div>

              {/* Card 2: DM Automation — shifted right */}
              <div className={`ig-flow-card ig-card-dark-violet ig-card-pos-2 ${activeBullet === 0 ? "ig-flow-active-violet" : ""}`}>
                <div className="flex items-start gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shrink-0 mt-0.5 shadow-sm">
                    <Bot size={16} />
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-0.5">
                      <strong className="text-[11px] text-white font-bold tracking-tight">DM Automation</strong>
                      <span className="text-[8.5px] font-medium text-gray-300">Now</span>
                    </div>
                    <p className="text-[10px] text-white leading-tight font-medium opacity-95">
                      Hi there! Thanks for your comment. We&apos;ve sent the product details and a quick link in DM. ✨
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 3: Offer Message — shifted slightly left */}
              <div className={`ig-flow-card ig-card-pos-3 ${activeBullet === 0 || activeBullet === 3 ? "ig-flow-active" : ""}`}>
                <div className="flex items-center justify-between mb-1">
                  <strong className="text-[10.5px] text-white font-bold">Offer Message</strong>
                  <span className="text-[8.5px] text-gray-300">Now</span>
                </div>
                <p className="text-[10px] text-white mb-2 font-medium opacity-95">Want the offer link?</p>
                <button type="button" className="w-full py-1.5 rounded-lg bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white text-[10px] font-bold shadow-md transition hover:brightness-110">
                  Send me the link
                </button>
              </div>

              {/* Card 4: Lead Captured — bottom, shifted right */}
              <div className={`ig-flow-card ig-card-lead-spacious ig-card-pos-4 ${activeBullet === 2 ? "ig-flow-active" : ""}`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white shrink-0 shadow-sm">
                      <Users size={18} />
                    </span>
                    <strong className="text-[13px] text-white font-bold tracking-tight">Lead Captured</strong>
                  </div>
                  <CheckCircle size={18} className="text-emerald-400 shrink-0" />
                </div>
                <div className="pl-[42px] flex flex-col gap-0.5">
                  <span className="ig-lead-subtext" style={{ fontSize: "15px", fontWeight: "700", color: "#ffffff" }}>New lead saved</span>
                  <span className="ig-lead-subtext" style={{ fontSize: "15px", fontWeight: "700", color: "#ffffff" }}>Follow-up scheduled</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      <style>{`

        #instagram-hero-v3,
        #instagram-hero-v3 * {
          box-sizing: border-box !important;
        }

        #instagram-hero-v3 {
          position: relative !important;
          isolation: isolate !important;
          width: 100% !important;
          min-height: calc(100vh - 78px) !important;
          min-height: calc(100svh - 78px) !important;
          overflow: hidden !important;
          font-family: "Inter", ui-sans-serif, system-ui, -apple-system,
            BlinkMacSystemFont, "Segoe UI", sans-serif !important;
          background:
            radial-gradient(circle at 96% 0%,rgba(255,112,83,.78) 0%,rgba(255,112,83,.36) 19%,rgba(255,112,83,0) 43%),
            radial-gradient(circle at 101% 48%,rgba(255,47,128,.78) 0%,rgba(255,47,128,.38) 22%,rgba(255,47,128,0) 46%),
            radial-gradient(circle at 91% 108%,rgba(128,79,245,.54) 0%,rgba(128,79,245,.27) 26%,rgba(128,79,245,0) 49%),
            linear-gradient(90deg,#fffdfc 0%,#fffaf9 52%,#fff3ee 69%,#ffd8ca 100%) !important;
        }

        #instagram-hero-v3 h1,
        #instagram-hero-v3 h2,
        #instagram-hero-v3 p,
        #instagram-hero-v3 span,
        #instagram-hero-v3 strong,
        #instagram-hero-v3 small,
        #instagram-hero-v3 em,
        #instagram-hero-v3 article {
          margin-top: 0;
          margin-bottom: 0;
        }

        #instagram-hero-v3 .ig-card-lead-spacious .ig-lead-subtext,
        #instagram-hero-v3 .ig-card-lead-spacious span.ig-lead-subtext {
          font-size: 15px !important;
          font-weight: 700 !important;
          color: #ffffff !important;
          display: block !important;
          line-height: 1.5 !important;
          opacity: 1 !important;
        }

        #instagram-hero-v3 .ig-sparkles {
          position: absolute !important;
          right: 6% !important;
          top: 7% !important;
          width: 3px !important;
          height: 3px !important;
          border-radius: 999px !important;
          background: white !important;
          pointer-events: none !important;
          box-shadow:
            58px 18px 0 rgba(255,255,255,.9),
            104px 64px 0 rgba(255,255,255,.82),
            17px 142px 0 rgba(255,255,255,.75),
            112px 207px 0 rgba(255,255,255,.75) !important;
        }

        #instagram-hero-v3 .ig-hero-main-wrapper {
          position: relative !important;
          z-index: 2 !important;
          width: min(100%, 1440px) !important;
          margin: 0 auto !important;
          padding: 60px 24px 72px !important;
          display: grid !important;
          grid-template-columns: 2.05fr 0.95fr 0.9fr !important;
          align-items: center !important;
          gap: 12px !important;
          min-height: calc(100vh - 80px) !important;
        }

        #instagram-hero-v3 .ig-hero-left-section {
          display: flex !important;
          flex-direction: column !important;
          gap: 16px !important;
          margin-left: -36px !important;
        }

        #instagram-hero-v3 .ig-hero-sub-row {
          display: flex !important;
          align-items: flex-start !important;
          gap: 24px !important;
          margin-top: 18px !important;
        }

        #instagram-hero-v3 .ig-hero-desc-box {
          display: flex !important;
          flex-direction: column !important;
          gap: 20px !important;
        }

        #instagram-hero-v3 .ig-hero-bullets-box {
          display: flex !important;
          flex-direction: column !important;
          gap: 12px !important;
          padding-left: 0 !important;
          margin-right: 0 !important;
          border-left: none !important;
          flex-shrink: 0 !important;
        }

        #instagram-hero-v3 .ig-hero-left-section h1 {
          margin-top: 0 !important;
          margin-bottom: 0 !important;
          color: #111827 !important;
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif !important;
          font-size: clamp(2.4rem, 3.7vw, 3.8rem) !important;
          line-height: 1.12 !important;
          font-weight: 500 !important;
          letter-spacing: -0.02em !important;
        }

        #instagram-hero-v3 .ig-brand-text {
          font-family: 'Billabong', 'Outfit', 'Playfair Display', cursive, sans-serif !important;
          font-size: 1.18em !important;
          line-height: 1.2 !important;
          background: linear-gradient(135deg, #833ab4 0%, #fd1d1d 50%, #fcb045 100%) !important;
          -webkit-background-clip: text !important;
          -webkit-text-fill-color: transparent !important;
          display: inline-block !important;
          font-weight: 400 !important;
          font-style: normal !important;
          padding: 0 8px 0.25em 4px !important;
          transform: translateY(4px) !important;
          vertical-align: middle !important;
          letter-spacing: -0.01em !important;
          filter: none !important;
        }

        #instagram-hero-v3 .ig-hero-subtext {
          font-size: clamp(1.1rem, 1.25vw, 1.25rem) !important;
          line-height: 1.65 !important;
          color: #334155 !important;
          margin: 0 !important;
          font-weight: 500 !important;
        }

        #instagram-hero-v3 .ig-actions {
          display: flex !important;
          flex-wrap: wrap !important;
          align-items: center !important;
          gap: 16px !important;
          margin-top: 24px !important;
        }

        #instagram-hero-v3 .ig-bullets-eyebrow {
          font-size: 28px !important;
          font-weight: 500 !important;
          color: #a12bd8 !important;
          letter-spacing: -0.01em !important;
          display: inline-block !important;
        }

        #instagram-hero-v3 .ig-hero-girl-col {
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
          position: relative !important;
        }

        #instagram-hero-v3 .ig-girl-container {
          position: relative !important;
          width: 100% !important;
          max-width: 420px !important;
          display: flex !important;
          justify-content: center !important;
          background: transparent !important;
        }

        #instagram-hero-v3 .ig-girl-img {
          width: 100% !important;
          height: auto !important;
          max-height: 580px !important;
          object-fit: cover !important;
          border-radius: 0 !important;
          box-shadow: none !important;
          background: transparent !important;
        }

        #instagram-hero-v3 .ig-hero-cards-col {
          position: relative !important;
          display: flex !important;
          flex-direction: column !important;
          justify-content: center !important;
          padding-right: 15px !important;
          margin-left: -50px !important;
        }

        #instagram-hero-v3 .ig-arc-svg {
          position: absolute !important;
          top: 50% !important;
          left: 0 !important;
          transform: translateY(-50%) !important;
          width: 450px !important;
          height: 440px !important;
          pointer-events: none !important;
          z-index: 10 !important;
          overflow: visible !important;
        }

        #instagram-hero-v3 .ig-flow-cards-stack {
          position: relative !important;
          display: flex !important;
          flex-direction: column !important;
          gap: 26px !important;
          width: 100% !important;
          max-width: 340px !important;
        }

        #instagram-hero-v3 .ig-flow-card {
          padding: 12px 14px !important;
          border-radius: 16px !important;
          background: rgba(24, 12, 42, 0.88) !important;
          border: 1.5px solid rgba(192, 100, 255, 0.52) !important;
          backdrop-filter: blur(14px) !important;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.28) !important;
          transition: all 0.35s ease !important;
          width: 100% !important;
        }

        /* ) arc shape — top & bottom center, middle cards bulge right */
        #instagram-hero-v3 .ig-card-pos-1 {
          transform: translateX(-25px) !important;
        }

        #instagram-hero-v3 .ig-card-pos-2 {
          transform: translateX(55px) !important;
        }

        #instagram-hero-v3 .ig-card-pos-3 {
          transform: translateX(55px) !important;
        }

        #instagram-hero-v3 .ig-card-pos-4 {
          transform: translateX(8px) !important;
        }

        #instagram-hero-v3 .ig-card-white {
          padding: 9px 12px !important;
          border-radius: 14px !important;
          background: rgba(255, 255, 255, 0.88) !important;
          border: 1.5px solid rgba(255, 255, 255, 0.95) !important;
          backdrop-filter: blur(14px) !important;
          box-shadow: 0 10px 28px rgba(15, 23, 42, 0.12) !important;
        }

        #instagram-hero-v3 .ig-card-dark-violet {
          padding: 10px 13px !important;
          border-radius: 14px !important;
          background: rgba(24, 12, 45, 0.9) !important;
          border: 1.5px solid rgba(192, 100, 255, 0.58) !important;
          backdrop-filter: blur(14px) !important;
          box-shadow: 0 10px 30px rgba(15, 7, 30, 0.32) !important;
          transition: all 0.35s ease !important;
        }

        #instagram-hero-v3 .ig-card-lead-spacious {
          padding: 13px 15px !important;
          border-radius: 16px !important;
        }

        #instagram-hero-v3 .ig-card-lead-spacious .ig-lead-subtext {
          font-size: 15px !important;
          font-weight: 700 !important;
          color: #ffffff !important;
          opacity: 1 !important;
          line-height: 1.4 !important;
          display: block !important;
        }

        /* Active states — preserve ) arc position, only add scale glow */
        #instagram-hero-v3 .ig-flow-active,
        #instagram-hero-v3 .ig-flow-active-violet {
          border-color: rgba(239, 60, 128, 0.95) !important;
          box-shadow: 0 0 25px rgba(239, 60, 128, 0.45), 0 14px 40px rgba(0, 0, 0, 0.4) !important;
          background: rgba(32, 16, 56, 0.96) !important;
        }

        #instagram-hero-v3 .ig-flow-active-white {
          border-color: rgba(225, 48, 108, 0.95) !important;
          box-shadow: 0 0 25px rgba(225, 48, 108, 0.35), 0 16px 40px rgba(0, 0, 0, 0.2) !important;
          background: rgba(255, 255, 255, 0.97) !important;
        }

        /* Each card active: keep its arc X + add scale — shape stays intact */
        #instagram-hero-v3 .ig-card-pos-1.ig-flow-active-white {
          transform: translateX(-25px) scale(1.03) !important;
        }
        #instagram-hero-v3 .ig-card-pos-2.ig-flow-active,
        #instagram-hero-v3 .ig-card-pos-2.ig-flow-active-violet {
          transform: translateX(55px) scale(1.03) !important;
        }
        #instagram-hero-v3 .ig-card-pos-3.ig-flow-active {
          transform: translateX(55px) scale(1.03) !important;
        }
        #instagram-hero-v3 .ig-card-pos-4.ig-flow-active {
          transform: translateX(8px) scale(1.03) !important;
        }

        #instagram-hero-v3 .ig-profile-circle-img {
          width: 22px !important;
          height: 22px !important;
          min-width: 22px !important;
          min-height: 22px !important;
          max-width: 22px !important;
          max-height: 22px !important;
          aspect-ratio: 1 / 1 !important;
          border-radius: 50% !important;
          object-fit: cover !important;
          flex-shrink: 0 !important;
          display: block !important;
        }

        #instagram-hero-v3 .ig-insta-badge {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          width: 18px !important;
          height: 18px !important;
          border-radius: 50% !important;
          background: linear-gradient(135deg, #833ab4 0%, #e1306c 50%, #fd1d1d 70%, #f56040 100%) !important;
          color: white !important;
          box-shadow: 0 2px 6px rgba(225, 48, 108, 0.3) !important;
        }

        @media (max-width: 1180px) {
          #instagram-hero-v3 .ig-hero-main-wrapper {
            grid-template-columns: 1fr 1fr !important;
            gap: 32px !important;
          }
        }

        @media (max-width: 768px) {
          #instagram-hero-v3 .ig-hero-main-wrapper {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
            padding: 32px 16px 40px !important;
          }

          #instagram-hero-v3 .ig-hero-bullets-col {
            padding-left: 0 !important;
            border-left: none !important;
          }
        }

        #instagram-hero-v3 .ig-logo {
          display: flex !important;
          align-items: center !important;
          gap: 7px !important;
          height: 18px !important;
          color: #0d1437 !important;
          font-size: 15px !important;
          line-height: 18px !important;
          font-weight: 800 !important;
          letter-spacing: -.04em !important;
        }

        #instagram-hero-v3 .ig-logo-mark {
          position: relative !important;
          display: block !important;
          width: 22px !important;
          height: 18px !important;
          flex: 0 0 22px !important;
        }

        #instagram-hero-v3 .ig-logo-mark i,
        #instagram-hero-v3 .ig-logo-mark b {
          position: absolute !important;
          top: 1px !important;
          display: block !important;
          width: 12px !important;
          height: 14px !important;
        }

        #instagram-hero-v3 .ig-logo-mark i {
          left: 0 !important;
          transform: rotate(7deg) !important;
          border-radius: 4px 5px 9px 4px !important;
          background: linear-gradient(145deg,#8c3cf4,#5b55f6) !important;
        }

        #instagram-hero-v3 .ig-logo-mark b {
          right: 0 !important;
          transform: rotate(-7deg) !important;
          border-radius: 5px 4px 4px 9px !important;
          background: linear-gradient(145deg,#ff4d7d,#ff8d2f) !important;
        }

        #instagram-hero-v3 .ig-label {
          display: inline-flex !important;
          align-items: center !important;
          gap: 7px !important;
          width: fit-content !important;
          min-height: 0 !important;
          margin-top: 0 !important;
          margin-left: 0 !important;
          margin-bottom: 40px !important;
          transform: translateY(-68px) !important;
          padding: 9px 16px !important;
          border-radius: 10px !important;
          border: 1px solid rgba(0, 0, 0, 0.08) !important;
          color: #ec4899 !important;
          font-size: 0.88rem !important;
          line-height: 1 !important;
          font-weight: 800 !important;
          background: #ffffff !important;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06) !important;
          backdrop-filter: blur(8px) !important;
        }

        #instagram-hero-v3 .ig-left h1 {
          margin-top: 0 !important;
          color: #111827 !important;
          font-family: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
          font-style: normal !important;
          font-size: clamp(2.25rem, 3.8vw, 3.25rem) !important;
          line-height: 1.15 !important;
          font-weight: 700 !important;
          letter-spacing: -0.03em !important;
        }

        #instagram-hero-v3 .ig-brand-text {
          background: linear-gradient(135deg, #833ab4 0%, #e1306c 45%, #fd1d1d 70%, #f56040 100%) !important;
          -webkit-background-clip: text !important;
          -webkit-text-fill-color: transparent !important;
          background-clip: text !important;
          display: inline-block !important;
        }

        #instagram-hero-v3 .ig-bullets {
          display: flex !important;
          flex-direction: column !important;
          gap: 15px !important;
          margin-top: 4px !important;
        }

        #instagram-hero-v3 .ig-bullet-item {
          display: flex !important;
          align-items: center !important;
          gap: 14px !important;
          width: fit-content !important;
          padding: 2px 0 !important;
          border-radius: 0 !important;
          cursor: pointer !important;
          transition: all 0.25s ease !important;
          user-select: none !important;
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          transform: none !important;
        }

        #instagram-hero-v3 .ig-bullet-active {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          transform: none !important;
        }

        #instagram-hero-v3 .ig-bullet-muted {
          background: transparent !important;
          border: none !important;
          opacity: 0.75 !important;
        }

        #instagram-hero-v3 .ig-bullet-muted:hover {
          opacity: 1 !important;
          background: transparent !important;
        }

        #instagram-hero-v3 .ig-screen-wrap {
          width: 100% !important;
          height: 100% !important;
        }

        #instagram-hero-v3 .ig-chat-bubble-in {
          background: #f1f5f9 !important;
          padding: 8px 10px !important;
          border-radius: 12px 12px 12px 2px !important;
          align-self: flex-start !important;
          max-width: 90% !important;
        }

        #instagram-hero-v3 .ig-chat-bubble-out {
          background: linear-gradient(135deg, #833ab4 0%, #e1306c 60%, #fd1d1d 100%) !important;
          padding: 8px 10px !important;
          border-radius: 12px 12px 2px 12px !important;
          align-self: flex-end !important;
          max-width: 92% !important;
          box-shadow: 0 4px 14px rgba(225, 48, 108, 0.25) !important;
        }

        #instagram-hero-v3 .ig-chat-action-btn {
          width: 100% !important;
          padding: 6px 10px !important;
          border-radius: 8px !important;
          border: 1px solid #e2e8f0 !important;
          background: white !important;
          color: #334155 !important;
          font-size: 9.5px !important;
          font-weight: 700 !important;
          text-align: center !important;
          cursor: pointer !important;
          transition: all 0.2s ease !important;
        }

        #instagram-hero-v3 .ig-btn-highlight {
          background: linear-gradient(90deg, #e1306c, #f56040) !important;
          border: none !important;
          color: white !important;
          box-shadow: 0 4px 12px rgba(225, 48, 108, 0.3) !important;
        }

        #instagram-hero-v3 .ig-card-highlight {
          border-color: rgba(225, 48, 108, 0.6) !important;
          box-shadow: 0 20px 48px rgba(225, 48, 108, 0.28) !important;
          transform: scale(1.04) !important;
          transition: all 0.4s ease !important;
        }

        #instagram-hero-v3 .ig-bullet-icon {
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          flex-shrink: 0 !important;
        }

        #instagram-hero-v3 .ig-bullet-text {
          font-size: clamp(1.05rem, 1.25vw, 1.25rem) !important;
          line-height: 1.3 !important;
          letter-spacing: -0.01em !important;
        }

        #instagram-hero-v3 .ig-bullet-active .ig-bullet-text {
          color: #111827 !important;
          font-weight: 800 !important;
        }

        #instagram-hero-v3 .ig-bullet-muted .ig-bullet-text {
          color: #64748B !important;
          font-weight: 600 !important;
          opacity: 0.85 !important;
        }

        #instagram-hero-v3 .ig-actions {
          display: flex !important;
          flex-wrap: wrap !important;
          align-items: center !important;
          gap: 16px !important;
          margin-top: 18px !important;
        }

        #instagram-hero-v3 .ig-primary-button {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 9px !important;
          min-width: 184px !important;
          width: fit-content !important;
          height: 50px !important;
          padding: 0 38px !important;
          border-radius: 10px !important;
          font-size: 1rem !important;
          line-height: 1 !important;
          font-weight: 600 !important;
          text-decoration: none !important;
          transition: all 0.3s !important;
          color: white !important;
          border: 0 !important;
          background: linear-gradient(90deg,#a12bd8 0%,#ef3c80 52%,#ff792f 100%) !important;
          box-shadow: none !important;
        }

        #instagram-hero-v3 .ig-right {
          position: relative !important;
          display: block !important;
          width: 720px !important;
          height: 680px !important;
          margin: 0 auto !important;
        }

        #instagram-hero-v3 .ig-connectors {
          position: absolute !important;
          inset: 0 !important;
          z-index: 1 !important;
          width: 720px !important;
          height: 680px !important;
          overflow: visible !important;
          pointer-events: none !important;
        }

        #instagram-hero-v3 .ig-connectors path {
          fill: none !important;
          stroke: url(#ig-line) !important;
          stroke-width: 2 !important;
          stroke-dasharray: 2 7 !important;
          stroke-linecap: round !important;
        }

        #instagram-hero-v3 .ig-connectors circle {
          fill: #f34b91 !important;
        }

        #instagram-hero-v3 .ig-phone-position {
          position: absolute !important;
          left: 220px !important;
          top: 40px !important;
          z-index: 4 !important;
        }

        #instagram-hero-v3 .ig-phone {
          position: relative !important;
          width: 310px !important;
          height: 615px !important;
          min-height: 0 !important;
          padding: 4px !important;
          overflow: hidden !important;
          border: 6px solid #191a1e !important;
          border-radius: 40px !important;
          background: #111216 !important;
          box-shadow: 0 26px 55px rgba(30,19,48,.30) !important;
        }

        #instagram-hero-v3 .ig-phone-screen {
          position: relative !important;
          width: 100% !important;
          height: 100% !important;
          min-height: 0 !important;
          overflow: hidden !important;
          border-radius: 32px !important;
          background: white !important;
        }

        #instagram-hero-v3 .ig-status {
          position: relative !important;
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          width: 100% !important;
          height: 27px !important;
          min-height: 27px !important;
          padding: 0 13px !important;
          color: black !important;
          font-size: 7px !important;
          line-height: 1 !important;
          font-weight: 800 !important;
        }

        #instagram-hero-v3 .ig-notch {
          position: absolute !important;
          left: 50% !important;
          top: 4px !important;
          width: 65px !important;
          height: 17px !important;
          min-height: 17px !important;
          transform: translateX(-50%) !important;
          border-radius: 999px !important;
          background: black !important;
        }

        #instagram-hero-v3 .ig-status-icons {
          display: flex !important;
          align-items: center !important;
          gap: 3px !important;
        }

        #instagram-hero-v3 .ig-status-icons i {
          width: 8px !important;
          height: 5px !important;
          min-height: 5px !important;
          border-radius: 1px !important;
          background: black !important;
        }

        #instagram-hero-v3 .ig-status-icons b {
          width: 10px !important;
          height: 6px !important;
          min-height: 6px !important;
          border: 1px solid black !important;
          border-radius: 2px !important;
        }

        #instagram-hero-v3 .ig-app-title {
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          width: 100% !important;
          height: 34px !important;
          min-height: 34px !important;
          padding: 0 12px !important;
          border-bottom: 1px solid #eef0f4 !important;
          color: #111 !important;
        }

        #instagram-hero-v3 .ig-app-title span {
          font-family: "Inter", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
          font-size: 13px !important;
          line-height: 1 !important;
          font-weight: 700 !important;
          font-style: normal !important;
          letter-spacing: -0.01em !important;
          color: #111827 !important;
        }

        #instagram-hero-v3 .ig-profile-row {
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          width: 100% !important;
          height: 43px !important;
          min-height: 43px !important;
          padding: 0 11px !important;
        }

        #instagram-hero-v3 .ig-profile-info {
          display: flex !important;
          align-items: center !important;
          gap: 7px !important;
          min-width: 0 !important;
        }

        #instagram-hero-v3 .ig-avatar-ring {
          display: block !important;
          flex: 0 0 29px !important;
          width: 29px !important;
          height: 29px !important;
          min-height: 29px !important;
          padding: 2px !important;
          border-radius: 50% !important;
          background: linear-gradient(45deg,#ffad2f,#ff3e76,#8d42e4) !important;
        }

        #instagram-hero-v3 .ig-avatar-ring img {
          display: block !important;
          width: 25px !important;
          height: 25px !important;
          border: 2px solid white !important;
          border-radius: 50% !important;
          object-fit: cover !important;
        }

        #instagram-hero-v3 .ig-profile-info > span:last-child {
          display: block !important;
          min-width: 0 !important;
        }

        #instagram-hero-v3 .ig-profile-info strong {
          display: block !important;
          max-width: 165px !important;
          overflow: hidden !important;
          color: #191b30 !important;
          font-size: 7.2px !important;
          line-height: 1.15 !important;
          font-weight: 800 !important;
          white-space: nowrap !important;
          text-overflow: ellipsis !important;
        }

        #instagram-hero-v3 .ig-profile-info small {
          display: block !important;
          margin-top: 2px !important;
          color: #74798b !important;
          font-size: 6.2px !important;
          line-height: 1 !important;
        }

        #instagram-hero-v3 .ig-more {
          color: #1b1c28 !important;
          font-size: 10px !important;
          line-height: 1 !important;
        }

        #instagram-hero-v3 .ig-post-image {
          position: relative !important;
          width: 100% !important;
          height: 390px !important;
          min-height: 390px !important;
          overflow: hidden !important;
          background: #dde2ea !important;
        }

        #instagram-hero-v3 .ig-post-image > img {
          display: block !important;
          width: 100% !important;
          height: 390px !important;
          object-fit: cover !important;
        }

        #instagram-hero-v3 .ig-image-shade {
          position: absolute !important;
          inset: 0 !important;
          display: block !important;
          background: linear-gradient(to top,rgba(0,0,0,.55),rgba(0,0,0,.04),rgba(0,0,0,.05)) !important;
        }

        #instagram-hero-v3 .ig-post-copy {
          position: absolute !important;
          left: 14px !important;
          bottom: 16px !important;
          color: white !important;
        }

        #instagram-hero-v3 .ig-post-copy strong {
          display: block !important;
          color: white !important;
          font-size: 16px !important;
          line-height: .98 !important;
          font-weight: 500 !important;
          letter-spacing: -.05em !important;
        }

        #instagram-hero-v3 .ig-post-copy small {
          display: block !important;
          margin-top: 7px !important;
          color: rgba(255,255,255,.9) !important;
          font-size: 6.5px !important;
          line-height: 1.35 !important;
          font-weight: 500 !important;
        }

        #instagram-hero-v3 .ig-post-copy button {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          width: auto !important;
          min-width: 0 !important;
          height: 25px !important;
          min-height: 25px !important;
          margin-top: 9px !important;
          padding: 0 10px !important;
          border: 0 !important;
          border-radius: 999px !important;
          color: #111827 !important;
          background: white !important;
          font-size: 6.5px !important;
          line-height: 1 !important;
          font-weight: 800 !important;
          box-shadow: 0 4px 10px rgba(0,0,0,.16) !important;
        }

        #instagram-hero-v3 .ig-post-actions {
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          width: 100% !important;
          height: 34px !important;
          min-height: 34px !important;
          padding: 0 11px !important;
        }

        #instagram-hero-v3 .ig-post-actions > span {
          display: flex !important;
          align-items: center !important;
          gap: 10px !important;
        }

        #instagram-hero-v3 .ig-caption {
          width: 100% !important;
          height: 83px !important;
          min-height: 83px !important;
          padding: 0 11px 8px !important;
          overflow: hidden !important;
          color: #555c6e !important;
        }

        #instagram-hero-v3 .ig-caption > strong {
          color: #191b2d !important;
          font-size: 7px !important;
          line-height: 1.3 !important;
          font-weight: 800 !important;
        }

        #instagram-hero-v3 .ig-caption p {
          margin-top: 4px !important;
          color: #555c6e !important;
          font-size: 6.7px !important;
          line-height: 1.45 !important;
          font-weight: 500 !important;
        }

        #instagram-hero-v3 .ig-caption p b {
          color: #181a2e !important;
          font-weight: 800 !important;
        }

        #instagram-hero-v3 .ig-caption small {
          display: block !important;
          margin-top: 3px !important;
          color: #9aa0ac !important;
          font-size: 6.3px !important;
          line-height: 1.5 !important;
        }

        #instagram-hero-v3 .ig-bottom-nav {
          position: absolute !important;
          left: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: space-around !important;
          width: 100% !important;
          height: 35px !important;
          min-height: 35px !important;
          border-top: 1px solid #eceef2 !important;
          background: white !important;
        }

        #instagram-hero-v3 .ig-stat-card,
        #instagram-hero-v3 .ig-dm-card {
          position: absolute !important;
          overflow: hidden !important;
          border: 1px solid rgba(255,255,255,.82) !important;
          background: rgba(255,255,255,.91) !important;
          backdrop-filter: blur(18px) !important;
        }

        #instagram-hero-v3 .ig-stat-card {
          position: absolute !important;
          display: flex !important;
          align-items: center !important;
          gap: 10px !important;
          width: auto !important;
          min-width: 175px !important;
          max-width: 215px !important;
          padding: 10px 13px !important;
          border-radius: 16px !important;
          box-shadow: 0 14px 35px rgba(15,23,42,.12) !important;
          border: 1px solid rgba(255,255,255,0.92) !important;
          background: rgba(255,255,255,0.95) !important;
          backdrop-filter: blur(14px) !important;
          z-index: 7 !important;
        }

        #instagram-hero-v3 .ig-card-pos-1 {
          left: 550px !important;
          top: 35px !important;
        }

        #instagram-hero-v3 .ig-card-pos-2 {
          left: 555px !important;
          top: 235px !important;
        }

        #instagram-hero-v3 .ig-card-pos-3 {
          left: 550px !important;
          top: 435px !important;
        }

        #instagram-hero-v3 .ig-instagram-icon,
        #instagram-hero-v3 .ig-people-icon {
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          flex: 0 0 31px !important;
          width: 31px !important;
          height: 31px !important;
          min-height: 31px !important;
          border-radius: 10px !important;
        }

        #instagram-hero-v3 .ig-instagram-icon {
          color: white !important;
          background: linear-gradient(135deg,#ff7a2f,#ff3f7c 50%,#9d46e3) !important;
          box-shadow: 0 5px 10px rgba(190,44,125,.18) !important;
        }

        #instagram-hero-v3 .ig-people-icon {
          color: #ff4078 !important;
          background: rgba(255,74,128,.1) !important;
        }

        #instagram-hero-v3 .ig-stat-copy {
          display: flex !important;
          flex-direction: column !important;
          justify-content: center !important;
          min-width: 0 !important;
        }

        #instagram-hero-v3 .ig-stat-copy small {
          color: #64748b !important;
          font-size: 8.5px !important;
          line-height: 1.2 !important;
          font-weight: 700 !important;
          white-space: normal !important;
        }

        #instagram-hero-v3 .ig-stat-copy strong {
          margin-top: 1px !important;
          color: #0f172a !important;
          font-size: 15px !important;
          line-height: 1.15 !important;
          font-weight: 800 !important;
          white-space: normal !important;
        }

        #instagram-hero-v3 .ig-stat-copy em {
          margin-top: 2px !important;
          color: #10b981 !important;
          font-size: 8px !important;
          line-height: 1.2 !important;
          font-weight: 700 !important;
          font-style: normal !important;
          white-space: normal !important;
        }

        #instagram-hero-v3 .ig-mini-chart {
          display: block !important;
          width: 76px !important;
          height: 24px !important;
          margin-top: 2px !important;
        }

        #instagram-hero-v3 .ig-dm-card {
          left: 432px !important;
          top: 135px !important;
          z-index: 8 !important;
          width: 190px !important;
          height: 230px !important;
          min-height: 230px !important;
          padding: 11px 12px !important;
          border-radius: 17px !important;
          box-shadow: 0 18px 45px rgba(72,36,110,.22) !important;
        }

        #instagram-hero-v3 .ig-dm-head {
          display: flex !important;
          align-items: center !important;
          justify-content: space-between !important;
          width: 100% !important;
          height: 25px !important;
          min-height: 25px !important;
          padding-bottom: 8px !important;
          border-bottom: 1px solid #edf0f4 !important;
        }

        #instagram-hero-v3 .ig-dm-head strong {
          color: #222438 !important;
          font-size: 8.5px !important;
          line-height: 1 !important;
          font-weight: 800 !important;
        }

        #instagram-hero-v3 .ig-dm-head span {
          padding: 3px 7px !important;
          border-radius: 999px !important;
          color: #16a86f !important;
          background: #ecfdf5 !important;
          font-size: 5.8px !important;
          line-height: 1 !important;
          font-weight: 800 !important;
        }

        #instagram-hero-v3 .ig-dm-body {
          margin-top: 9px !important;
          padding: 9px !important;
          border-radius: 10px !important;
          background: #fafbfc !important;
        }

        #instagram-hero-v3 .ig-dm-body p {
          color: #4c5367 !important;
          font-size: 7.2px !important;
          line-height: 1.45 !important;
          font-weight: 600 !important;
        }

        #instagram-hero-v3 .ig-dm-body button {
          display: block !important;
          width: 100% !important;
          height: 23px !important;
          min-height: 23px !important;
          margin-top: 5px !important;
          padding: 0 7px !important;
          border: 1px solid #dfe3e9 !important;
          border-radius: 6px !important;
          color: #485064 !important;
          background: white !important;
          font-size: 6.5px !important;
          line-height: 1 !important;
          font-weight: 800 !important;
          box-shadow: 0 2px 5px rgba(37,45,59,.07) !important;
        }

        #instagram-hero-v3 .ig-dm-card > small {
          display: flex !important;
          align-items: center !important;
          gap: 4px !important;
          margin-top: 7px !important;
          color: #9ca1ae !important;
          font-size: 5.4px !important;
          line-height: 1 !important;
          font-weight: 700 !important;
          white-space: nowrap !important;
        }

        #instagram-hero-v3 .ig-dm-card > small i {
          display: block !important;
          width: 8px !important;
          height: 8px !important;
          min-height: 8px !important;
          border-radius: 2px !important;
          background: linear-gradient(135deg,#8247e7,#ff4f7d 55%,#ff852e) !important;
        }

        #instagram-hero-v3 .ig-mobile-phone {
          display: none !important;
        }


        #instagram-growth-suite,
        #instagram-growth-suite * {
          box-sizing: border-box !important;
        }

        #instagram-growth-suite {
          position: relative !important;
          isolation: isolate !important;
          width: 100% !important;
          overflow: hidden !important;
          padding: 62px 28px 70px !important;
          font-family: "Inter", ui-sans-serif, system-ui, -apple-system,
            BlinkMacSystemFont, "Segoe UI", sans-serif !important;
          background:
            radial-gradient(circle at 4% 20%,rgba(255,204,230,.24),transparent 30%),
            radial-gradient(circle at 96% 12%,rgba(164,112,255,.18),transparent 27%),
            linear-gradient(180deg,#fff 0%,#fffdfd 100%) !important;
        }

        #instagram-growth-suite::before {
          content: none !important;
          display: none !important;
        }

        #instagram-growth-suite .ig-growth-inner {
          width: 100% !important;
          max-width: 1420px !important;
          margin: 0 auto !important;
        }

        #instagram-growth-suite .ig-growth-header {
          width: 100% !important;
          max-width: 1180px !important;
          margin: 0 auto !important;
          text-align: center !important;
        }

        #instagram-growth-suite .ig-growth-header h2 {
          margin: 0 auto !important;
          max-width: 100% !important;
          color: #10142d !important;
          font-size: clamp(2.25rem,3vw,3rem) !important;
          line-height: 1.08 !important;
          font-weight: 900 !important;
          letter-spacing: -.045em !important;
          text-align: center !important;
          white-space: nowrap !important;
        }

        #instagram-growth-suite .ig-growth-header p {
          margin: 10px 0 0 !important;
          color: #62697c !important;
          font-size: 1rem !important;
          line-height: 1.5 !important;
          font-weight: 500 !important;
        }

        #instagram-growth-suite .ig-growth-grid {
          display: grid !important;
          grid-template-columns: repeat(5,minmax(0,1fr)) !important;
          gap: 28px !important;
          width: 100% !important;
          margin-top: 34px !important;
        }

        #instagram-growth-suite .ig-growth-card {
          position: relative !important;
          min-height: 220px !important;
          padding: 22px 22px 20px !important;
          overflow: hidden !important;
          border: 1px solid rgba(255,255,255,.82) !important;
          border-radius: 22px !important;
          background: var(--growth-card-bg) !important;
          box-shadow: none !important;
          transition: transform .3s ease !important;
        }

        #instagram-growth-suite .ig-growth-card::before {
          content: "" !important;
          position: absolute !important;
          width: 130px !important;
          height: 130px !important;
          right: -48px !important;
          bottom: -55px !important;
          border-radius: 50% !important;
          background: rgba(255,255,255,.46) !important;
          filter: blur(4px) !important;
        }

        #instagram-growth-suite .ig-growth-card:hover {
          transform: translateY(-5px) !important;
          box-shadow: none !important;
        }

        #instagram-growth-suite .ig-growth-icon {
          position: relative !important;
          z-index: 2 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          width: 48px !important;
          height: 48px !important;
          margin: 0 auto !important;
          border-radius: 50% !important;
          color: #fff !important;
          background: var(--growth-icon-bg) !important;
          box-shadow: none !important;
        }

        #instagram-growth-suite .ig-growth-card h3 {
          position: relative !important;
          z-index: 2 !important;
          margin: 18px 0 0 !important;
          text-align: center !important;
          color: #171930 !important;
          font-size: 1.12rem !important;
          line-height: 1.25 !important;
          font-weight: 850 !important;
          letter-spacing: -.02em !important;
        }

        #instagram-growth-suite .ig-growth-card ul {
          position: relative !important;
          z-index: 2 !important;
          margin: 14px 0 0 !important;
          padding-left: 17px !important;
          color: #43495d !important;
        }

        #instagram-growth-suite .ig-growth-card li {
          margin: 0 0 8px !important;
          font-size: .88rem !important;
          line-height: 1.35 !important;
          font-weight: 550 !important;
        }

        #instagram-growth-suite .ig-growth-card li::marker {
          color: #26283f !important;
          font-size: .78em !important;
        }

        #instagram-silktricky-portfolio,
        #instagram-silktricky-portfolio * {
          box-sizing: border-box !important;
        }

        #instagram-silktricky-portfolio,
        #instagram-silktricky-portfolio * {
          box-sizing: border-box !important;
        }

        #instagram-silktricky-portfolio {
          position: relative !important;
          width: 100% !important;
          height: auto !important;
          min-height: calc(100vh - 78px) !important;
          max-height: none !important;
          padding: 22px 24px !important;
          background:
            radial-gradient(circle at 88% 12%, rgba(255, 71, 140, 0.15) 0%, rgba(255, 71, 140, 0.04) 38%, transparent 65%),
            radial-gradient(circle at 12% 88%, rgba(138, 85, 238, 0.15) 0%, rgba(138, 85, 238, 0.04) 38%, transparent 65%),
            linear-gradient(180deg, #fffdfc 0%, #fff5f8 50%, #ffeef4 100%) !important;
          font-family: "Inter", sans-serif !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          justify-content: center !important;
        }

        #instagram-silktricky-portfolio .silk-section-header {
          width: 100% !important;
          max-width: 960px !important;
          margin: 0 auto 14px !important;
          text-align: center !important;
          flex-shrink: 0 !important;
        }

        #instagram-silktricky-portfolio .silk-badge {
          display: inline-block !important;
          padding: 4px 15px !important;
          border-radius: 999px !important;
          background: linear-gradient(135deg, rgba(255, 47, 128, 0.14), rgba(138, 85, 238, 0.14)) !important;
          border: 1px solid rgba(255, 47, 128, 0.28) !important;
          color: #d82b7b !important;
          font-size: 0.75rem !important;
          font-weight: 800 !important;
          letter-spacing: 0.04em !important;
          text-transform: uppercase !important;
          margin-bottom: 8px !important;
          box-shadow: 0 4px 14px rgba(216, 43, 123, 0.08) !important;
        }

        #instagram-silktricky-portfolio .silk-section-header h2 {
          color: #10142d !important;
          font-size: clamp(1.65rem, 2.5vw, 2.3rem) !important;
          line-height: 1.15 !important;
          font-weight: 900 !important;
          letter-spacing: -0.04em !important;
          margin: 0 0 5px !important;
        }

        #instagram-silktricky-portfolio .silk-section-header p {
          color: #62697c !important;
          font-size: 0.92rem !important;
          line-height: 1.4 !important;
          font-weight: 500 !important;
          max-width: 680px !important;
          margin: 0 auto !important;
        }

        #instagram-silktricky-portfolio .silk-grid-wrapper {
          flex: 1 1 auto !important;
          width: 100% !important;
          max-width: 1540px !important;
          min-height: 0 !important;
          max-height: 100% !important;
          margin: 0 auto !important;
          background: linear-gradient(135deg, rgba(235, 215, 245, 0.85), rgba(255, 215, 230, 0.85)) !important;
          padding: 5px !important;
          border-radius: 6px !important;
          box-shadow: 0 16px 45px rgba(138, 85, 238, 0.12) !important;
          display: flex !important;
          flex-direction: column !important;
        }

        #instagram-silktricky-portfolio .silk-grid {
          display: grid !important;
          grid-template-columns: 1.15fr 1fr 1fr !important;
          grid-template-rows: repeat(3, minmax(0, 1fr)) !important;
          gap: 5px !important;
          height: 100% !important;
          min-height: 0 !important;
          background: linear-gradient(135deg, rgba(235, 215, 245, 0.85), rgba(255, 215, 230, 0.85)) !important;
        }

        #instagram-silktricky-portfolio .silk-card {
          position: relative !important;
          background: #ffffff !important;
          overflow: hidden !important;
          border-radius: 3px !important;
          min-height: 0 !important;
          height: 100% !important;
        }

        /* 1. Hero Card */
        #instagram-silktricky-portfolio .silk-card-hero {
          grid-row: span 2 !important;
          display: flex !important;
          flex-direction: column !important;
          justify-content: space-between !important;
          padding: 18px 18px !important;
          color: #ffffff !important;
          min-height: 0 !important;
        }

        #instagram-silktricky-portfolio .silk-hero-bg {
          position: absolute !important;
          inset: 0 !important;
          z-index: 1 !important;
        }

        #instagram-silktricky-portfolio .silk-hero-bg img {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          object-position: center !important;
        }

        #instagram-silktricky-portfolio .silk-hero-overlay {
          position: absolute !important;
          inset: 0 !important;
          background: linear-gradient(180deg, rgba(22,12,35,0.3) 0%, rgba(22,12,35,0.85) 100%) !important;
        }

        #instagram-silktricky-portfolio .silk-hero-top {
          position: relative !important;
          z-index: 2 !important;
        }

        #instagram-silktricky-portfolio .silk-brand-title {
          font-size: 1.18rem !important;
          font-weight: 900 !important;
          letter-spacing: 0.04em !important;
          text-transform: uppercase !important;
          margin: 0 !important;
          background: linear-gradient(90deg, #ff6599 0%, #ff8e53 50%, #ffc107 100%) !important;
          background-clip: text !important;
          -webkit-background-clip: text !important;
          -webkit-text-fill-color: transparent !important;
        }

        #instagram-silktricky-portfolio .silk-hero-bottom {
          position: relative !important;
          z-index: 2 !important;
          display: flex !important;
          flex-direction: column !important;
          align-items: center !important;
          text-align: center !important;
        }

        #instagram-silktricky-portfolio .silk-hero-subtitle {
          font-family: Georgia, serif !important;
          font-style: italic !important;
          font-size: 0.86rem !important;
          color: #f0e6f8 !important;
          margin-bottom: 3px !important;
        }

        #instagram-silktricky-portfolio .silk-hero-headline {
          font-size: clamp(1.25rem, 1.7vw, 1.45rem) !important;
          font-weight: 900 !important;
          color: #ffffff !important;
          letter-spacing: 0.02em !important;
          margin: 0 0 10px 0 !important;
          line-height: 1.1 !important;
        }

        #instagram-silktricky-portfolio .silk-btn-cyan {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          padding: 7px 18px !important;
          background: linear-gradient(135deg, #e1306c 0%, #fd1d1d 50%, #f56040 100%) !important;
          color: #ffffff !important;
          font-weight: 800 !important;
          font-size: 0.76rem !important;
          border-radius: 4px !important;
          text-decoration: none !important;
          letter-spacing: 0.03em !important;
          box-shadow: 0 4px 15px rgba(225,48,108,0.4) !important;
          transition: transform 0.2s ease, box-shadow 0.2s ease !important;
        }

        #instagram-silktricky-portfolio .silk-btn-cyan:hover {
          transform: translateY(-2px) !important;
          box-shadow: 0 6px 20px rgba(225,48,108,0.55) !important;
        }

        #instagram-silktricky-portfolio .silk-dots {
          display: flex !important;
          gap: 5px !important;
          margin-top: 10px !important;
        }

        #instagram-silktricky-portfolio .silk-dots .dot {
          width: 7px !important;
          height: 7px !important;
          border-radius: 50% !important;
        }
        #instagram-silktricky-portfolio .silk-dots .dot-red { background: #e1306c !important; }
        #instagram-silktricky-portfolio .silk-dots .dot-cyan { background: #fcb045 !important; }

        /* 2. Split Cards */
        #instagram-silktricky-portfolio .silk-split-card {
          display: grid !important;
          grid-template-columns: 1fr 1fr !important;
          min-height: 0 !important;
          height: 100% !important;
          background: #ffffff !important;
        }

        #instagram-silktricky-portfolio .silk-text-side {
          position: relative !important;
          padding: 12px 12px 36px 14px !important;
          display: flex !important;
          flex-direction: column !important;
          justify-content: flex-start !important;
          background: #ffffff !important;
          min-height: 0 !important;
          overflow: hidden !important;
        }

        #instagram-silktricky-portfolio .silk-category {
          font-family: Georgia, serif !important;
          font-style: italic !important;
          font-size: 0.7rem !important;
          color: #7d6b8d !important;
          margin-bottom: 3px !important;
        }

        #instagram-silktricky-portfolio .silk-title {
          font-size: 0.88rem !important;
          font-weight: 900 !important;
          color: #1a1528 !important;
          margin: 0 !important;
          letter-spacing: -0.01em !important;
          line-height: 1.15 !important;
          text-transform: uppercase !important;
        }

        #instagram-silktricky-portfolio .silk-desc {
          font-size: 0.71rem !important;
          line-height: 1.32 !important;
          color: #625870 !important;
          margin: 4px 0 0 0 !important;
          display: -webkit-box !important;
          -webkit-line-clamp: 2 !important;
          -webkit-box-orient: vertical !important;
          overflow: hidden !important;
        }

        /* Arrow Notch */
        #instagram-silktricky-portfolio .silk-notch-right {
          position: absolute !important;
          right: -7px !important;
          top: 18px !important;
          width: 0 !important;
          height: 0 !important;
          border-top: 7px solid transparent !important;
          border-bottom: 7px solid transparent !important;
          border-left: 7px solid #ffffff !important;
          z-index: 10 !important;
        }

        #instagram-silktricky-portfolio .silk-notch-left {
          position: absolute !important;
          left: -7px !important;
          top: 18px !important;
          width: 0 !important;
          height: 0 !important;
          border-top: 7px solid transparent !important;
          border-bottom: 7px solid transparent !important;
          border-right: 7px solid #ffffff !important;
          z-index: 10 !important;
        }

        /* Sleek Instagram Pill Button */
        #instagram-silktricky-portfolio .silk-badge-btn {
          position: absolute !important;
          left: 14px !important;
          bottom: 8px !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 5px !important;
          padding: 3px 12px !important;
          height: 25px !important;
          border-radius: 14px !important;
          background: linear-gradient(135deg, #833ab4 0%, #fd1d1d 50%, #fcb045 100%) !important;
          color: #ffffff !important;
          border: none !important;
          font-size: 0.68rem !important;
          font-weight: 800 !important;
          cursor: pointer !important;
          box-shadow: 0 3px 10px rgba(225,48,108,0.3) !important;
          transition: transform 0.2s ease, box-shadow 0.2s ease !important;
        }

        #instagram-silktricky-portfolio .silk-badge-btn:hover {
          transform: translateY(-1px) !important;
          box-shadow: 0 5px 14px rgba(225,48,108,0.45) !important;
        }

        #instagram-silktricky-portfolio .silk-image-side {
          position: relative !important;
          width: 100% !important;
          height: 100% !important;
          min-height: 0 !important;
          overflow: hidden !important;
          background: #f7effa !important;
        }

        #instagram-silktricky-portfolio .silk-image-side img {
          display: block !important;
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          transition: transform 0.4s ease !important;
        }

        #instagram-silktricky-portfolio .silk-split-card:hover .silk-image-side img {
          transform: scale(1.06) !important;
        }

        /* Supercar / Story Reward Overlay Text */
        #instagram-silktricky-portfolio .silk-img-overlay-text {
          position: absolute !important;
          top: 8px !important;
          left: 8px !important;
          z-index: 5 !important;
          color: #ffffff !important;
        }
        #instagram-silktricky-portfolio .silk-img-overlay-text strong {
          display: block !important;
          font-size: 0.72rem !important;
          font-weight: 900 !important;
          letter-spacing: 0.05em !important;
          text-shadow: 0 2px 8px rgba(0,0,0,0.6) !important;
        }
        #instagram-silktricky-portfolio .silk-img-overlay-text small {
          display: inline-block !important;
          margin-top: 4px !important;
          padding: 2px 5px !important;
          background: rgba(225,48,108,0.25) !important;
          border: 1px solid #e1306c !important;
          color: #ffffff !important;
          font-size: 0.54rem !important;
          font-weight: 800 !important;
          backdrop-filter: blur(4px) !important;
        }

        /* 3. Statement Banner Card */
        #instagram-silktricky-portfolio .silk-statement-banner {
          grid-column: span 2 !important;
          position: relative !important;
          min-height: 0 !important;
          height: 100% !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          padding: 12px 20px !important;
          text-align: center !important;
        }

        #instagram-silktricky-portfolio .silk-banner-bg {
          position: absolute !important;
          inset: 0 !important;
          z-index: 1 !important;
        }

        #instagram-silktricky-portfolio .silk-banner-bg img {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
        }

        #instagram-silktricky-portfolio .silk-banner-shade {
          position: absolute !important;
          inset: 0 !important;
          background: linear-gradient(135deg, rgba(60, 20, 75, 0.72), rgba(120, 25, 80, 0.65)) !important;
        }

        #instagram-silktricky-portfolio .silk-banner-content {
          position: relative !important;
          z-index: 2 !important;
          max-width: 780px !important;
        }

        #instagram-silktricky-portfolio .silk-banner-content h2 {
          font-size: clamp(0.92rem, 1.15vw, 1.1rem) !important;
          font-weight: 900 !important;
          color: #ffffff !important;
          letter-spacing: 0.02em !important;
          line-height: 1.32 !important;
          margin: 0 !important;
          text-transform: uppercase !important;
          text-shadow: 0 4px 16px rgba(0,0,0,0.4) !important;
        }

        /* Responsive Media Queries */
        @media (max-width: 992px) {
          #instagram-silktricky-portfolio {
            height: auto !important;
            max-height: none !important;
            min-height: auto !important;
            padding: 40px 16px !important;
          }
          #instagram-silktricky-portfolio .silk-grid {
            grid-template-columns: 1fr 1fr !important;
            grid-template-rows: auto !important;
          }
          #instagram-silktricky-portfolio .silk-card-hero {
            grid-row: auto !important;
            min-height: 320px !important;
          }
          #instagram-silktricky-portfolio .silk-statement-banner {
            grid-column: span 2 !important;
            min-height: 160px !important;
          }
          #instagram-silktricky-portfolio .silk-split-card {
            min-height: 180px !important;
          }
        }

        @media (max-width: 768px) {
          #instagram-silktricky-portfolio .silk-grid {
            grid-template-columns: 1fr !important;
          }
          #instagram-silktricky-portfolio .silk-statement-banner {
            grid-column: auto !important;
          }
          #instagram-silktricky-portfolio .silk-split-card {
            grid-template-columns: 1fr !important;
          }
          #instagram-silktricky-portfolio .silk-notch-right,
          #instagram-silktricky-portfolio .silk-notch-left {
            display: none !important;
          }
        }

        @media (max-width: 1180px) {
          #instagram-growth-suite .ig-growth-grid {
            grid-template-columns: repeat(3,minmax(0,1fr)) !important;
          }
        }

        @media (max-width: 760px) {
          #instagram-growth-suite .ig-growth-header h2 {
            font-size: clamp(2rem,8vw,2.7rem) !important;
            line-height: 1.08 !important;
            white-space: normal !important;
          }

          #instagram-growth-suite {
            padding: 48px 18px 54px !important;
          }

          #instagram-growth-suite .ig-growth-grid {
            grid-template-columns: repeat(2,minmax(0,1fr)) !important;
            gap: 16px !important;
          }

          #instagram-growth-suite .ig-growth-card {
            min-height: 205px !important;
            padding: 20px 18px !important;
          }
        }

        @media (max-width: 480px) {
          #instagram-growth-suite .ig-growth-grid {
            grid-template-columns: 1fr !important;
          }

          #instagram-growth-suite .ig-growth-card {
            min-height: 0 !important;
          }
        }

        @media (max-width: 1320px) {
          #instagram-hero-v3 .ig-hero-container {
            grid-template-columns: minmax(0, 0.96fr) minmax(540px, 1.04fr) !important;
            padding-left: 34px !important;
            padding-right: 34px !important;
          }

          #instagram-hero-v3 .ig-right {
            transform: scale(.88) !important;
            transform-origin: center !important;
          }
        }

        @media (max-width: 1023px) {
          #instagram-hero-v3 {
            min-height: auto !important;
          }

          #instagram-hero-v3 .ig-hero-container {
            display: block !important;
            min-height: 0 !important;
            padding: 36px 24px 48px !important;
          }

          #instagram-hero-v3 .ig-left {
            max-width: 650px !important;
            margin: 0 auto !important;
          }

          #instagram-hero-v3 .ig-right {
            display: none !important;
          }

          #instagram-hero-v3 .ig-mobile-phone {
            display: flex !important;
            justify-content: center !important;
            margin: 34px auto 0 !important;
          }
        }

        @media (max-width: 639px) {
          #instagram-hero-v3 .ig-left h1 {
            font-size: 39px !important;
          }

          #instagram-hero-v3 .ig-left h2 {
            font-size: 29px !important;
          }

          #instagram-hero-v3 .ig-actions {
            align-items: stretch !important;
          }

          #instagram-hero-v3 .ig-primary-button {
            width: 100% !important;
            flex: 1 1 100% !important;
          }

          #instagram-hero-v3 .ig-phone {
            transform: scale(.92) !important;
            transform-origin: top center !important;
            margin-bottom: -38px !important;
          }
        }
      `}</style>
      </section>

      <section id="instagram-growth-suite">
        <style>{`
          #instagram-growth-suite {
            position: relative;
            width: 100%;
            padding: 80px 24px 90px;
            background: radial-gradient(circle at 10% 20%, rgba(255, 230, 245, 0.7) 0%, transparent 40%),
                        radial-gradient(circle at 90% 80%, rgba(255, 220, 235, 0.7) 0%, transparent 45%),
                        radial-gradient(circle at 85% 15%, rgba(235, 230, 255, 0.6) 0%, transparent 35%),
                        linear-gradient(180deg, #faf7fd 0%, #f6f0fa 50%, #f8f2fc 100%);
            overflow: hidden;
            font-family: inherit;
          }

          .ig-growth-orb-1 {
            position: absolute;
            top: -60px;
            left: -60px;
            width: 260px;
            height: 260px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(255, 180, 230, 0.45) 0%, rgba(255, 255, 255, 0) 70%);
            filter: blur(20px);
            pointer-events: none;
          }
          .ig-growth-orb-2 {
            position: absolute;
            bottom: -80px;
            right: -60px;
            width: 380px;
            height: 380px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(255, 195, 215, 0.55) 0%, rgba(255, 255, 255, 0) 70%);
            filter: blur(25px);
            pointer-events: none;
          }
          .ig-growth-orb-3 {
            position: absolute;
            bottom: -60px;
            left: -40px;
            width: 300px;
            height: 300px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(220, 200, 255, 0.45) 0%, rgba(255, 255, 255, 0) 70%);
            filter: blur(30px);
            pointer-events: none;
          }

          .ig-sparkle {
            position: absolute;
            color: #bd6ee8;
            opacity: 0.75;
            pointer-events: none;
            animation: igSparklePulse 3s infinite ease-in-out alternate;
          }
          @keyframes igSparklePulse {
            0% { transform: scale(0.85); opacity: 0.6; }
            100% { transform: scale(1.15); opacity: 0.95; }
          }

          .ig-growth-dots-left {
            position: absolute;
            bottom: 120px;
            left: 5%;
            display: grid;
            grid-template-columns: repeat(4, 6px);
            gap: 8px;
            opacity: 0.25;
            pointer-events: none;
          }
          .ig-growth-dots-right {
            position: absolute;
            top: 220px;
            right: 4%;
            display: grid;
            grid-template-columns: repeat(4, 6px);
            gap: 8px;
            opacity: 0.25;
            pointer-events: none;
          }
          .ig-dot-item {
            width: 5px;
            height: 5px;
            background-color: #8b5cf6;
            border-radius: 50%;
          }

          .ig-growth-container {
            max-width: 1140px;
            margin: 0 auto;
            position: relative;
            z-index: 2;
          }

          .ig-growth-head {
            text-align: center;
            max-width: 860px;
            margin: 0 auto 36px;
          }
          .ig-growth-head h2 {
            font-size: clamp(2rem, 3.8vw, 3.25rem);
            font-weight: 800;
            color: #1e1b2e;
            letter-spacing: -0.03em;
            line-height: 1.15;
            margin-bottom: 14px;
          }
          .ig-growth-head h2 span.ig-text-gradient-1 {
            background: linear-gradient(135deg, #a81387 0%, #8318ad 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          .ig-growth-head h2 span.ig-text-gradient-2 {
            background: linear-gradient(135deg, #7c1ba0 0%, #9e147b 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          .ig-growth-head p {
            font-size: clamp(0.98rem, 1.3vw, 1.125rem);
            color: #525266;
            font-weight: 450;
            line-height: 1.5;
            margin: 0;
          }

          .ig-growth-tabs-wrapper {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 12px;
            flex-wrap: wrap;
            margin-bottom: 55px;
          }

          .ig-tab-pill {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 13px 22px;
            border-radius: 14px;
            background: #ffffff;
            border: 1.5px solid #e9e3f0;
            color: #4a4a68;
            font-size: 0.96rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
            user-select: none;
          }
          .ig-tab-pill:hover {
            transform: translateY(-2px);
            border-color: #d7cae8;
            box-shadow: 0 6px 16px rgba(140, 60, 180, 0.08);
          }
          .ig-tab-pill.active {
            background: #fff0f5;
            border-color: #f472b6;
            color: #1e1b2e;
            box-shadow: 0 4px 20px rgba(244, 114, 182, 0.2);
          }
          .ig-tab-pill.active .ig-tab-icon-wrap {
            color: #e1306c;
            background: #ffe3ed;
          }
          .ig-tab-icon-wrap {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            border-radius: 8px;
            color: #575775;
            transition: all 0.25s ease;
          }

          .ig-growth-diagram {
            position: relative;
            max-width: 900px;
            margin: 0 auto;
            min-height: 440px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
          }

          .ig-growth-svg-container {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
          }

          /* Campaigns layout rows */
          .ig-diagram-top-row {
            display: flex;
            justify-content: space-between;
            width: 100%;
            max-width: 680px;
            margin-bottom: 70px;
            position: relative;
            z-index: 2;
          }
          .ig-diagram-bottom-row {
            margin-top: 70px;
            position: relative;
            z-index: 2;
          }

          /* 4-Corner Layout for Conversations */
          .ig-diagram-4corner-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 75px 220px;
            width: 100%;
            max-width: 860px;
            position: relative;
            z-index: 2;
          }

          .ig-diagram-center-hub-card {
            position: relative;
            z-index: 2;
            width: 240px;
            padding: 22px 18px 20px;
            background: #ffffff;
            border-radius: 22px;
            text-align: center;
            box-shadow: 0 14px 40px rgba(180, 50, 140, 0.15), 0 2px 10px rgba(0,0,0,0.03);
            transition: all 0.3s ease;
          }
          .ig-diagram-center-hub-card.absolute-center {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
          }
          .ig-diagram-center-hub-card::before {
            content: "";
            position: absolute;
            inset: -2px;
            border-radius: 24px;
            padding: 2px;
            background: linear-gradient(135deg, #f53d7a 0%, #a820ac 50%, #7623b6 100%);
            -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            mask-composite: exclude;
            pointer-events: none;
          }
          .ig-diagram-center-hub-card:hover {
            transform: scale(1.03) translate(0, 0);
            box-shadow: 0 18px 48px rgba(180, 50, 140, 0.22);
          }
          .ig-diagram-center-hub-card.absolute-center:hover {
            transform: translate(-50%, -50%) scale(1.03);
          }

          .ig-hub-icon-box {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 48px;
            height: 48px;
            border-radius: 14px;
            background: linear-gradient(135deg, #fd5949 0%, #d6249f 50%, #285AEB 100%);
            color: #ffffff;
            margin-bottom: 10px;
            box-shadow: 0 6px 18px rgba(214, 36, 159, 0.35);
          }

          .ig-hub-title {
            font-size: 1.25rem;
            font-weight: 850;
            background: linear-gradient(135deg, #d6249f 0%, #7b1fa2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            line-height: 1.2;
            margin-bottom: 8px;
          }

          .ig-hub-subtext {
            font-size: 0.68rem;
            font-weight: 700;
            color: #696984;
            letter-spacing: 0.02em;
          }

          .ig-node-card {
            background: #ffffff;
            border: 1px solid #eee8f5;
            border-radius: 18px;
            padding: 15px 18px;
            width: 230px;
            box-shadow: 0 6px 20px rgba(90, 50, 120, 0.06);
            display: flex;
            align-items: flex-start;
            gap: 12px;
            transition: all 0.25s ease;
          }
          .ig-node-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 10px 28px rgba(140, 50, 160, 0.12);
            border-color: #dcbbe4;
          }
          .ig-node-icon-wrap {
            width: 36px;
            height: 36px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
          }
          .ig-node-icon-wrap.ads {
            background: linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
            color: #ffffff;
          }
          .ig-node-icon-wrap.calendar {
            background: #3b82f6;
            color: #ffffff;
          }
          .ig-node-icon-wrap.lead-mgmt {
            background: linear-gradient(135deg, #f43f5e 0%, #d946ef 100%);
            color: #ffffff;
            border-radius: 12px;
          }
          .ig-node-icon-wrap.ugc {
            background: linear-gradient(135deg, #fb7185 0%, #e11d48 100%);
            color: #ffffff;
            border-radius: 12px;
          }
          .ig-node-icon-wrap.tagged {
            background: linear-gradient(135deg, #ff7e40 0%, #f97316 100%);
            color: #ffffff;
            border-radius: 12px;
          }
          .ig-node-icon-wrap.media {
            background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
            color: #ffffff;
            border-radius: 12px;
          }
          .ig-node-icon-wrap.inbox-icon {
            background: linear-gradient(135deg, #7c3aed 0%, #6366f1 100%);
            color: #ffffff;
            border-radius: 14px;
          }
          .ig-diagram-inbox-grid {
            display: flex !important;
            flex-direction: row !important;
            align-items: center !important;
            justify-content: space-between !important;
            width: 100% !important;
            max-width: 860px !important;
            margin: 0 auto 50px !important;
            position: relative !important;
            z-index: 2 !important;
          }
          .ig-vertical-stack-diagram {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 20px;
            width: 100%;
            max-width: 320px;
            margin: 0 auto;
            position: relative;
            z-index: 2;
          }

          .ig-vertical-node-card {
            background: #ffffff;
            border: 1.5px solid #eae2f5;
            border-radius: 24px;
            padding: 22px 24px;
            width: 100%;
            box-shadow: 0 10px 30px rgba(120, 60, 160, 0.06);
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 14px;
            transition: all 0.3s ease;
          }
          .ig-vertical-node-card:hover {
            transform: translateY(-4px);
            box-shadow: 0 16px 40px rgba(140, 50, 160, 0.12);
            border-color: #d8b4fe;
          }

          .ig-vertical-node-card h4 {
            font-size: 1.25rem;
            font-weight: 800;
            color: #0f172a;
            margin: 0 0 6px 0;
            line-height: 1.25;
            letter-spacing: -0.01em;
          }

          .ig-vertical-node-card p {
            font-size: 0.88rem;
            color: #64748b;
            margin: 0;
            line-height: 1.45;
            font-weight: 450;
          }

          .ig-insights-grid {
            display: grid;
            grid-template-columns: 1fr 1.05fr;
            gap: 40px 240px;
            width: 100%;
            max-width: 1020px;
            position: relative;
            z-index: 2;
          }

          .ig-insights-bottom-grid {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 24px;
            width: 100%;
            max-width: 1020px;
            margin-top: 40px;
            position: relative;
            z-index: 2;
          }

          .ig-insight-card {
            background: #ffffff;
            border: 1px solid #eee7f5;
            border-radius: 20px;
            padding: 22px;
            box-shadow: 0 8px 30px rgba(90, 50, 120, 0.05);
            transition: all 0.25s ease;
          }
          .ig-insight-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 12px 36px rgba(140, 50, 160, 0.1);
          }

          .ig-node-icon-wrap.perf {
            background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
            color: #ffffff;
          }
          .ig-node-icon-wrap.post-time {
            background: linear-gradient(135deg, #ec4899 0%, #d946ef 100%);
            color: #ffffff;
          }
          .ig-node-icon-wrap.breakdown {
            background: linear-gradient(135deg, #10b981 0%, #059669 100%);
            color: #ffffff;
          }
          .ig-node-icon-wrap.reports {
            background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
            color: #ffffff;
          }

          /* Metrics Mini Grid inside Performance Overview */
          .ig-metrics-2x2 {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 12px;
            margin-top: 18px;
          }
          .ig-metric-mini-box {
            background: #fcfaff;
            border: 1px solid #f0e8f8;
            border-radius: 14px;
            padding: 12px;
          }
          .ig-metric-mini-box .label {
            font-size: 0.72rem;
            color: #6b7280;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 6px;
          }
          .ig-metric-mini-box .val {
            font-size: 1.15rem;
            font-weight: 800;
            color: #111827;
            margin-top: 4px;
          }
          .ig-metric-mini-box .growth {
            font-size: 0.68rem;
            font-weight: 700;
            color: #10b981;
            margin-top: 2px;
          }

          /* Heatmap Matrix */
          .ig-heatmap-matrix {
            display: grid;
            grid-template-columns: 32px repeat(12, 1fr);
            gap: 4px;
            margin-top: 16px;
          }
          .ig-heatmap-cell {
            height: 14px;
            border-radius: 3px;
          }

          /* Donut Chart Visual */
          .ig-donut-flex {
            display: flex;
            align-items: center;
            gap: 18px;
            margin-top: 18px;
          }
          .ig-donut-graphic {
            width: 90px;
            height: 90px;
            border-radius: 50%;
            background: conic-gradient(
              #a855f7 0% 54%,
              #ec4899 54% 76%,
              #f97316 76% 89%,
              #10b981 89% 100%
            );
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
          }
          .ig-donut-inner-hole {
            width: 54px;
            height: 54px;
            background: #ffffff;
            border-radius: 50%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
          }

          /* Bar Chart Visual */
          .ig-barchart-container {
            display: flex;
            align-items: flex-end;
            gap: 12px;
            height: 100px;
            margin-top: 20px;
            padding-bottom: 20px;
            border-bottom: 1px solid #f3f4f6;
          }
          .ig-bar-col {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            height: 100%;
            justify-content: flex-end;
          }
          .ig-bar-fill {
            width: 100%;
            max-width: 22px;
            border-radius: 6px 6px 0 0;
            background: linear-gradient(180deg, #a855f7 0%, #7c3aed 100%);
          }

          .ig-diagram-inbox-bottom {
            margin-top: 20px;
            position: relative;
            z-index: 2;
          }
          .ig-node-icon-wrap.comment {
            background: #a855f7;
            color: #ffffff;
          }
          .ig-node-icon-wrap.bot {
            background: #3b82f6;
            color: #ffffff;
          }
          .ig-node-icon-wrap.interactive {
            background: #ec4899;
            color: #ffffff;
          }

          .ig-node-text h4 {
            font-size: 0.88rem;
            font-weight: 750;
            color: #1e1b2e;
            margin: 0 0 4px 0;
            line-height: 1.2;
          }
          .ig-node-text p {
            font-size: 0.72rem;
            color: #797993;
            margin: 0;
            line-height: 1.35;
          }

          @media (max-width: 820px) {
            #instagram-growth-suite {
              padding: 50px 16px 60px;
            }
            .ig-diagram-top-row, .ig-diagram-4corner-grid {
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 20px;
              margin-bottom: 30px;
            }
            .ig-diagram-center-hub-card.absolute-center {
              position: relative;
              top: auto;
              left: auto;
              transform: none;
              margin: 20px 0;
            }
            .ig-diagram-bottom-row {
              margin-top: 20px;
            }
            .ig-growth-svg-container {
              display: none;
            }
            .ig-node-card {
              width: 270px;
            }
          }
        `}</style>

        {/* Background Orbs & Sparkles */}
        <div className="ig-growth-orb-1" />
        <div className="ig-growth-orb-2" />
        <div className="ig-growth-orb-3" />

        <div className="ig-sparkle" style={{ top: "14%", left: "14%" }}>
          <Sparkles size={20} />
        </div>
        <div className="ig-sparkle" style={{ top: "18%", right: "12%", animationDelay: "1s" }}>
          <Sparkles size={24} />
        </div>
        <div className="ig-sparkle" style={{ bottom: "18%", left: "22%", animationDelay: "1.5s" }}>
          <Sparkles size={22} />
        </div>
        <div className="ig-sparkle" style={{ bottom: "10%", right: "20%", animationDelay: "0.5s" }}>
          <Sparkles size={18} />
        </div>

        <div className="ig-growth-dots-left">
          {Array.from({ length: 16 }).map((_, i) => (
            <div className="ig-dot-item" key={i} />
          ))}
        </div>
        <div className="ig-growth-dots-right">
          {Array.from({ length: 16 }).map((_, i) => (
            <div className="ig-dot-item" key={i} />
          ))}
        </div>

        <div className="ig-growth-container">
          {/* Header */}
          <div className="ig-growth-head">
            <h2>
              Everything Your <span className="ig-text-gradient-1">Instagram</span> Needs to <span className="ig-text-gradient-2">Grow</span>
            </h2>
            <p>Give your audience faster replies, smoother journeys and more reasons to connect with your brand.</p>
          </div>

          {/* Navigation Pill Tabs */}
          <div className="ig-growth-tabs-wrapper">
            <button
              className={`ig-tab-pill ${activeTab === "campaigns" ? "active" : ""}`}
              onClick={() => setActiveTab("campaigns")}
            >
              <span className="ig-tab-icon-wrap">
                <Megaphone size={19} />
              </span>
              <span>Campaigns</span>
            </button>

            <button
              className={`ig-tab-pill ${activeTab === "conversations" ? "active" : ""}`}
              onClick={() => setActiveTab("conversations")}
            >
              <span className="ig-tab-icon-wrap">
                <MessageSquare size={19} />
              </span>
              <span>Conversations</span>
            </button>

            <button
              className={`ig-tab-pill ${activeTab === "inbox" ? "active" : ""}`}
              onClick={() => setActiveTab("inbox")}
            >
              <span className="ig-tab-icon-wrap">
                <Users size={19} />
              </span>
              <span>Inbox &amp; Teams</span>
            </button>

            <button
              className={`ig-tab-pill ${activeTab === "leads" ? "active" : ""}`}
              onClick={() => setActiveTab("leads")}
            >
              <span className="ig-tab-icon-wrap">
                <Filter size={19} />
              </span>
              <span>Leads &amp; Content</span>
            </button>

            <button
              className={`ig-tab-pill ${activeTab === "insights" ? "active" : ""}`}
              onClick={() => setActiveTab("insights")}
            >
              <span className="ig-tab-icon-wrap">
                <BarChart3 size={19} />
              </span>
              <span>Insights</span>
            </button>
          </div>

          {/* Animated Diagram Area */}
          <AnimatePresence mode="wait">
            {activeTab === "campaigns" && (
              <motion.div
                key="campaigns-diagram"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="ig-growth-diagram"
              >
                {/* SVG Connecting Lines for Campaigns */}
                <svg className="ig-growth-svg-container" viewBox="0 0 900 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M 230 55 L 230 145 C 230 180, 320 200, 335 200"
                    stroke="#f472b6"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                  <path
                    d="M 670 55 L 670 145 C 670 180, 580 200, 565 200"
                    stroke="#f472b6"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                  <path
                    d="M 450 260 L 450 345"
                    stroke="#f472b6"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                </svg>

                {/* Top Row Nodes */}
                <div className="ig-diagram-top-row">
                  <div className="ig-node-card">
                    <div className="ig-node-icon-wrap ads">
                      <FaInstagram size={20} />
                    </div>
                    <div className="ig-node-text">
                      <h4>Instagram Ads</h4>
                      <p>Run smart ads that bring in more leads and sales.</p>
                    </div>
                  </div>

                  <div className="ig-node-card">
                    <div className="ig-node-icon-wrap calendar">
                      <Calendar size={19} />
                    </div>
                    <div className="ig-node-text">
                      <h4>Content Calendar</h4>
                      <p>Plan, schedule and publish content your audience will love.</p>
                    </div>
                  </div>
                </div>

                {/* Center Hub Card */}
                <div className="ig-diagram-center-hub-card">
                  <div className="ig-hub-icon-box">
                    <FaInstagram size={26} />
                  </div>
                  <div className="ig-hub-title">Instagram Growth Hub</div>
                  <div className="ig-hub-subtext">Ads • Chats • Leads • Content • Insights</div>
                </div>

                {/* Bottom Node */}
                <div className="ig-diagram-bottom-row">
                  <div className="ig-node-card">
                    <div className="ig-node-icon-wrap trend">
                      <TrendingUp size={20} />
                    </div>
                    <div className="ig-node-text">
                      <h4>Trend Management</h4>
                      <p>Discover trends early and create content your audience cares about.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "conversations" && (
              <motion.div
                key="conversations-diagram"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="ig-growth-diagram"
              >
                {/* SVG Connecting Lines for 4-Corner Conversations */}
                <svg className="ig-growth-svg-container" viewBox="0 0 900 440" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Top-Left (DM Automation) to Hub */}
                  <path
                    d="M 245 70 H 380 C 405 70, 420 120, 420 170"
                    stroke="#f472b6"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                  {/* Top-Right (Comment Automation) to Hub */}
                  <path
                    d="M 655 70 H 520 C 495 70, 480 120, 480 170"
                    stroke="#f472b6"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                  {/* Bottom-Left (AI Chat Assistant) to Hub */}
                  <path
                    d="M 245 370 H 380 C 405 370, 420 320, 420 270"
                    stroke="#f472b6"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                  {/* Bottom-Right (Interactive Conversations) to Hub */}
                  <path
                    d="M 655 370 H 520 C 495 370, 480 320, 480 270"
                    stroke="#f472b6"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                </svg>

                {/* 4 Corner Nodes Grid */}
                <div className="ig-diagram-4corner-grid">
                  {/* Top Left: DM Automation */}
                  <div className="ig-node-card">
                    <div className="ig-node-icon-wrap dm">
                      <Send size={18} />
                    </div>
                    <div className="ig-node-text">
                      <h4>DM Automation</h4>
                      <p>Automate DMs and move conversations forward at scale</p>
                    </div>
                  </div>

                  {/* Top Right: Comment Automation */}
                  <div className="ig-node-card">
                    <div className="ig-node-icon-wrap comment">
                      <MessageSquare size={18} />
                    </div>
                    <div className="ig-node-text">
                      <h4>Comment Automation</h4>
                      <p>Reply to comments and turn engagement into opportunities</p>
                    </div>
                  </div>

                  {/* Bottom Left: AI Chat Assistant */}
                  <div className="ig-node-card">
                    <div className="ig-node-icon-wrap bot">
                      <Bot size={19} />
                    </div>
                    <div className="ig-node-text">
                      <h4>AI Chat Assistant</h4>
                      <p>Answer questions instantly and deliver helpful, personalized responses.</p>
                    </div>
                  </div>

                  {/* Bottom Right: Interactive Conversations */}
                  <div className="ig-node-card">
                    <div className="ig-node-icon-wrap interactive">
                      <MousePointerClick size={19} />
                    </div>
                    <div className="ig-node-text">
                      <h4>Interactive Conversations</h4>
                      <p>Use buttons, quick replies and flows to make every chat interactive</p>
                    </div>
                  </div>
                </div>

                {/* Center Hub Card */}
                <div className="ig-diagram-center-hub-card absolute-center">
                  <div className="ig-hub-icon-box">
                    <FaInstagram size={26} />
                  </div>
                  <div className="ig-hub-title">Instagram Growth Hub</div>
                  <div className="ig-hub-subtext">Ads • Chats • Leads • Content • Insights</div>
                </div>
              </motion.div>
            )}

            {activeTab === "inbox" && (
              <motion.div
                key="inbox-diagram"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="ig-growth-diagram"
              >
                {/* SVG Connecting Lines for Horizontal Layout */}
                <svg className="ig-growth-svg-container" viewBox="0 0 900 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Left (Social Inbox) to Center Hub */}
                  <path
                    d="M 270 120 L 330 120"
                    stroke="#c084fc"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    fill="none"
                  />
                  <circle cx="270" cy="120" r="4" fill="#a855f7" />
                  <circle cx="330" cy="120" r="4" fill="#a855f7" />

                  {/* Right (Agent Handoff) to Center Hub */}
                  <path
                    d="M 630 120 L 570 120"
                    stroke="#f472b6"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    fill="none"
                  />
                  <circle cx="630" cy="120" r="4" fill="#ec4899" />
                  <circle cx="570" cy="120" r="4" fill="#ec4899" />

                  {/* Center Hub to Bottom (Comment & Sentiment Tracking) */}
                  <path
                    d="M 450 200 L 450 280"
                    stroke="#ec4899"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    fill="none"
                  />
                  <circle cx="450" cy="200" r="4" fill="#ec4899" />
                  <circle cx="450" cy="280" r="4" fill="#ec4899" />
                </svg>

                {/* Middle Row with Left Card, Center Hub, Right Card */}
                <div className="ig-diagram-inbox-grid">
                  {/* Left Node: Social Inbox */}
                  <div className="ig-node-card">
                    <div className="ig-node-icon-wrap inbox-icon" style={{ width: 44, height: 44 }}>
                      <Inbox size={22} />
                    </div>
                    <div className="ig-node-text">
                      <h4>Social Inbox</h4>
                      <p>Manage DMs, comments and mentions in one place.</p>
                    </div>
                  </div>

                  {/* Center Hub Card */}
                  <div className="ig-diagram-center-hub-card">
                    <div className="ig-hub-icon-box">
                      <FaInstagram size={26} />
                    </div>
                    <div className="ig-hub-title">Instagram Growth Hub</div>
                    <div className="ig-hub-subtext">Ads • Chats • Leads • Content • Insights</div>
                  </div>

                  {/* Right Node: Agent Handoff */}
                  <div className="ig-node-card">
                    <div className="ig-node-icon-wrap handoff" style={{ width: 44, height: 44 }}>
                      <Users size={22} />
                    </div>
                    <div className="ig-node-text">
                      <h4>Agent Handoff</h4>
                      <p>Assign complex conversations to the right teammate.</p>
                    </div>
                  </div>
                </div>

                {/* Bottom Row Node: Comment & Sentiment Tracking */}
                <div className="ig-diagram-inbox-bottom">
                  <div className="ig-node-card" style={{ width: "270px" }}>
                    <div className="ig-node-icon-wrap sentiment" style={{ width: 44, height: 44 }}>
                      <Smile size={22} />
                    </div>
                    <div className="ig-node-text">
                      <h4>Comment &amp; Sentiment Tracking</h4>
                      <p>Track feedback, tone and customer intent in real time.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "leads" && (
              <motion.div
                key="leads-diagram"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="ig-growth-diagram"
              >
                {/* SVG Connecting Lines for 4-Corner Leads & Content */}
                <svg className="ig-growth-svg-container" viewBox="0 0 900 440" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Top-Left (Lead Management) to Center Hub */}
                  <path
                    d="M 245 70 H 380 C 405 70, 420 120, 420 170"
                    stroke="#f472b6"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                  {/* Top-Right (Tagged Content Tracking) to Center Hub */}
                  <path
                    d="M 655 70 H 520 C 495 70, 480 120, 480 170"
                    stroke="#f97316"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                  {/* Bottom-Left (User-Generated Content) to Center Hub */}
                  <path
                    d="M 245 370 H 380 C 405 370, 420 320, 420 270"
                    stroke="#d946ef"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                  {/* Bottom-Right (Media Storage) to Center Hub */}
                  <path
                    d="M 655 370 H 520 C 495 370, 480 320, 480 270"
                    stroke="#6366f1"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                </svg>

                {/* 4 Corner Nodes Grid */}
                <div className="ig-diagram-4corner-grid">
                  {/* Top Left: Lead Management */}
                  <div className="ig-node-card">
                    <div className="ig-node-icon-wrap lead-mgmt" style={{ width: 44, height: 44 }}>
                      <User size={22} />
                    </div>
                    <div className="ig-node-text">
                      <h4>Lead Management</h4>
                      <p>Capture, organize, and manage leads from DMs, comments, and ads.</p>
                    </div>
                  </div>

                  {/* Top Right: Tagged Content Tracking */}
                  <div className="ig-node-card">
                    <div className="ig-node-icon-wrap tagged" style={{ width: 44, height: 44 }}>
                      <Tag size={22} />
                    </div>
                    <div className="ig-node-text">
                      <h4>Tagged Content Tracking</h4>
                      <p>Track tagged posts and stories to measure visibility and engagement.</p>
                    </div>
                  </div>

                  {/* Bottom Left: User-Generated Content */}
                  <div className="ig-node-card">
                    <div className="ig-node-icon-wrap ugc" style={{ width: 44, height: 44 }}>
                      <HeartHandshake size={22} />
                    </div>
                    <div className="ig-node-text">
                      <h4>User-Generated Content</h4>
                      <p>Collect, manage, and showcase UGC that builds trust and authenticity.</p>
                    </div>
                  </div>

                  {/* Bottom Right: Media Storage */}
                  <div className="ig-node-card">
                    <div className="ig-node-icon-wrap media" style={{ width: 44, height: 44 }}>
                      <Folder size={22} />
                    </div>
                    <div className="ig-node-text">
                      <h4>Media Storage</h4>
                      <p>Store approved images, videos, and content assets for quick access and reuse.</p>
                    </div>
                  </div>
                </div>

                {/* Center Hub Card */}
                <div className="ig-diagram-center-hub-card absolute-center">
                  <div className="ig-hub-icon-box">
                    <FaInstagram size={26} />
                  </div>
                  <div className="ig-hub-title">Instagram Growth Hub</div>
                  <div className="ig-hub-subtext">Ads • Chats • Leads • Content • Insights</div>
                </div>
              </motion.div>
            )}

            {activeTab === "insights" && (
              <motion.div
                key="insights-diagram"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="ig-growth-diagram"
                style={{ maxWidth: "1050px" }}
              >
                {/* SVG Connecting Lines for Insights */}
                <svg className="ig-growth-svg-container" viewBox="0 0 1000 550" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Top-Left (Performance Overview) to Hub */}
                  <path
                    d="M 330 110 H 420"
                    stroke="#a855f7"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                  {/* Top-Right (Best Time to Post) to Hub */}
                  <path
                    d="M 670 110 H 580"
                    stroke="#a855f7"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                  {/* Hub to Bottom-Left (Engagement Breakdown) */}
                  <path
                    d="M 430 200 L 220 320"
                    stroke="#10b981"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                  {/* Hub to Bottom-Center (Content Trends) */}
                  <path
                    d="M 500 200 L 500 320"
                    stroke="#a855f7"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                  {/* Hub to Bottom-Right (Custom Reports) */}
                  <path
                    d="M 570 200 L 780 320"
                    stroke="#f97316"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    fill="none"
                  />
                </svg>

                {/* Top Row Grid: Performance Overview (Left) & Best Time to Post (Right) */}
                <div className="ig-insights-grid">
                  {/* Card 1: Performance Overview */}
                  <div className="ig-insight-card">
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <div className="ig-node-icon-wrap perf" style={{ width: 40, height: 40, borderRadius: 12 }}>
                        <TrendingUp size={20} />
                      </div>
                      <div>
                        <h4 style={{ fontSize: "0.95rem", fontWeight: 800, color: "#111827", margin: "0 0 2px" }}>Performance Overview</h4>
                        <p style={{ fontSize: "0.74rem", color: "#6b7280", margin: 0 }}>Track what matters and measure growth across all key metrics.</p>
                      </div>
                    </div>

                    {/* 2x2 Metrics Box Grid */}
                    <div className="ig-metrics-2x2">
                      <div className="ig-metric-mini-box">
                        <div className="label"><Eye size={13} style={{ color: "#a855f7" }} /> Impressions</div>
                        <div className="val">128.4K</div>
                        <div className="growth">↑ 18.6%</div>
                      </div>

                      <div className="ig-metric-mini-box">
                        <div className="label"><Users size={13} style={{ color: "#6366f1" }} /> Reach</div>
                        <div className="val">85.7K</div>
                        <div className="growth">↑ 21.3%</div>
                      </div>

                      <div className="ig-metric-mini-box">
                        <div className="label"><Heart size={13} style={{ color: "#ec4899" }} /> Engagement</div>
                        <div className="val">12.6K</div>
                        <div className="growth">↑ 24.8%</div>
                      </div>

                      <div className="ig-metric-mini-box">
                        <div className="label"><MousePointerClick size={13} style={{ color: "#8b5cf6" }} /> Profile Visits</div>
                        <div className="val">4.3K</div>
                        <div className="growth">↑ 15.2%</div>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Best Time to Post */}
                  <div className="ig-insight-card">
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                      <div className="ig-node-icon-wrap post-time" style={{ width: 40, height: 40, borderRadius: 12 }}>
                        <Calendar size={20} />
                      </div>
                      <div>
                        <h4 style={{ fontSize: "0.95rem", fontWeight: 800, color: "#111827", margin: "0 0 2px" }}>Best Time to Post</h4>
                        <p style={{ fontSize: "0.74rem", color: "#6b7280", margin: 0 }}>Discover when your audience is most active and responsive.</p>
                      </div>
                    </div>

                    {/* Heatmap Visual Grid */}
                    <div className="ig-heatmap-matrix">
                      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, dIdx) => (
                        <React.Fragment key={day}>
                          <span style={{ fontSize: "0.64rem", color: "#9ca3af", fontWeight: 600, alignSelf: "center" }}>{day}</span>
                          {Array.from({ length: 12 }).map((_, cIdx) => {
                            const opacity = Math.min(1, Math.max(0.1, Math.sin((dIdx + 1) * (cIdx + 1) * 0.4) * 0.5 + 0.5));
                            return (
                              <div
                                key={cIdx}
                                className="ig-heatmap-cell"
                                style={{ backgroundColor: `rgba(236, 72, 153, ${opacity})` }}
                              />
                            );
                          })}
                        </React.Fragment>
                      ))}
                    </div>

                    <div style={{ marginTop: 14, background: "#fdf2f8", border: "1px solid #fbcfe8", padding: "8px 12px", borderRadius: 10, fontSize: "0.74rem", fontWeight: 700, color: "#db2777", display: "flex", alignItems: "center", gap: 6 }}>
                      <Clock3 size={14} /> Best time: Wed – Fri, 11AM – 2PM
                    </div>
                  </div>

                  {/* Center Hub Card (Absolute Centered in top row) */}
                  <div className="ig-diagram-center-hub-card absolute-center" style={{ top: "110px" }}>
                    <div className="ig-hub-icon-box">
                      <FaInstagram size={26} />
                    </div>
                    <div className="ig-hub-title">Instagram Growth Hub</div>
                    <div className="ig-hub-subtext">Ads • Chats • Leads • Content • Insights</div>
                  </div>
                </div>

                {/* Bottom Row 3 Grid Cards */}
                <div className="ig-insights-bottom-grid">
                  {/* Card 3: Engagement Breakdown */}
                  <div className="ig-insight-card">
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <div className="ig-node-icon-wrap breakdown" style={{ width: 36, height: 36, borderRadius: 10 }}>
                        <PieChart size={18} />
                      </div>
                      <div>
                        <h4 style={{ fontSize: "0.88rem", fontWeight: 800, color: "#111827", margin: 0 }}>Engagement Breakdown</h4>
                        <p style={{ fontSize: "0.7rem", color: "#6b7280", margin: "2px 0 0" }}>Understand how your audience interacts.</p>
                      </div>
                    </div>

                    {/* Donut Chart Component */}
                    <div className="ig-donut-flex">
                      <div className="ig-donut-graphic">
                        <div className="ig-donut-inner-hole">
                          <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "#111827" }}>12.6K</span>
                          <span style={{ fontSize: "0.55rem", color: "#6b7280" }}>Total</span>
                        </div>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1, fontSize: "0.72rem" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span><span style={{ color: "#a855f7" }}>●</span> Likes</span>
                          <strong>54%</strong>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span><span style={{ color: "#ec4899" }}>●</span> Comments</span>
                          <strong>22%</strong>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span><span style={{ color: "#f97316" }}>●</span> Shares</span>
                          <strong>13%</strong>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span><span style={{ color: "#10b981" }}>●</span> Saves</span>
                          <strong>11%</strong>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card 4: Content Trends */}
                  <div className="ig-insight-card">
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <div className="ig-node-icon-wrap perf" style={{ width: 36, height: 36, borderRadius: 10 }}>
                        <BarChart3 size={18} />
                      </div>
                      <div>
                        <h4 style={{ fontSize: "0.88rem", fontWeight: 800, color: "#111827", margin: 0 }}>Content Trends</h4>
                        <p style={{ fontSize: "0.7rem", color: "#6b7280", margin: "2px 0 0" }}>See which content types drive engagement.</p>
                      </div>
                    </div>

                    {/* Bar Chart Component */}
                    <div className="ig-barchart-container">
                      {[
                        { label: "Reels", height: "85%" },
                        { label: "Carousels", height: "65%" },
                        { label: "Images", height: "45%" },
                        { label: "Stories", height: "30%" },
                        { label: "Videos", height: "20%" },
                      ].map((item) => (
                        <div key={item.label} className="ig-bar-col">
                          <div className="ig-bar-fill" style={{ height: item.height }} />
                          <span style={{ fontSize: "0.62rem", color: "#6b7280", marginTop: 6, fontWeight: 600 }}>{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card 5: Custom Reports */}
                  <div className="ig-insight-card">
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                      <div className="ig-node-icon-wrap reports" style={{ width: 36, height: 36, borderRadius: 10 }}>
                        <Download size={18} />
                      </div>
                      <div>
                        <h4 style={{ fontSize: "0.88rem", fontWeight: 800, color: "#111827", margin: 0 }}>Custom Reports</h4>
                        <p style={{ fontSize: "0.7rem", color: "#6b7280", margin: "2px 0 0" }}>Create &amp; export reports to sync your team.</p>
                      </div>
                    </div>

                    <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8, fontSize: "0.74rem", color: "#4b5563" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <CheckCircle size={14} style={{ color: "#a855f7" }} /> Schedule automated reports
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <CheckCircle size={14} style={{ color: "#a855f7" }} /> Export to PDF or CSV
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <CheckCircle size={14} style={{ color: "#a855f7" }} /> Share with your team
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab !== "campaigns" && activeTab !== "conversations" && activeTab !== "inbox" && activeTab !== "leads" && activeTab !== "insights" && (
              <motion.div
                key={`${activeTab}-diagram`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="ig-growth-diagram"
              >
                <div className="ig-diagram-center-hub-card">
                  <div className="ig-hub-icon-box">
                    <FaInstagram size={26} />
                  </div>
                  <div className="ig-hub-title">Instagram Growth Hub</div>
                  <div className="ig-hub-subtext">Ads • Chats • Leads • Content • Insights</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Autoplay Controls Bar */}
          <div style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>
            <button
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 22px",
                borderRadius: "30px",
                background: "#ffffff",
                border: "1.5px solid #e9d5ff",
                color: "#7e22ce",
                fontSize: "0.88rem",
                fontWeight: "700",
                cursor: "pointer",
                boxShadow: "0 4px 14px rgba(126, 34, 206, 0.12)",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 6px 18px rgba(126, 34, 206, 0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = "0 4px 14px rgba(126, 34, 206, 0.12)";
              }}
            >
              {isAutoPlaying ? (
                <>
                  <Pause size={17} style={{ fill: "#7e22ce" }} />
                  <span>Pause Auto Rotation</span>
                </>
              ) : (
                <>
                  <Play size={17} style={{ fill: "#7e22ce" }} />
                  <span>Resume Auto Rotation</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      <InstagramMasonryJourneyWithPhoto />
    </>
  );
}