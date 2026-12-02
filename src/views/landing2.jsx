"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Megaphone,
  ShoppingBag,
  Headset,
  Send,
  Zap,
  CheckCircle2,
} from "lucide-react";
import Reveal from "../components/Reveal";
import { OmnichannelLeadCaptureVisual } from "../components/OmnichannelLeadCaptureVisual";
import { BroadcastAndTargetingVisual } from "../components/BroadcastAndTargetingVisual";
import { AIQualificationBotVisual } from "../components/AIQualificationBotVisual";
import { MultiChannelDripVisual } from "../components/MultiChannelDripVisual";

export const stageCardsData = {
  "before-sales": [
    {
      span: "lg:col-span-6",
      customCard: true,
      badge: "Lead Acquisition",
      badgeColor: "#0284C7",
      badgeBg: "rgba(2, 132, 199, 0.08)",
      title: "Omnichannel Lead Capture",
      subtitle: "Every ad click, DM, widget chat and email signup lands in one inbox.",
      metric: "+340% ROAS",
      widget: <OmnichannelLeadCaptureVisual />,
    },
    {
      span: "lg:col-span-6",
      customCard: true,
      badge: "Automated Nurture",
      badgeColor: "#10B981",
      badgeBg: "rgba(16, 185, 129, 0.08)",
      title: "Multi-Channel Drip & Nurture",
      subtitle: "The right message, on the right channel, at the right time — turning leads into loyal customers.",
      metric: "4.2x Conversions",
      widget: <MultiChannelDripVisual />,
    },
    {
      span: "lg:col-span-6",
      customCard: true,
      badge: "Broadcast & Targeting",
      badgeColor: "#EC4899",
      badgeBg: "rgba(236, 72, 153, 0.08)",
      title: "Broadcast & Targeting",
      subtitle: "Send template broadcasts, then push non-responders back to Meta and Google as custom audiences.",
      metric: "98% Open Rate",
      widget: <BroadcastAndTargetingVisual />,
    },
    {
      span: "lg:col-span-6",
      customCard: true,
      badge: "Lead Intelligence",
      badgeColor: "#8B5CF6",
      badgeBg: "rgba(139, 92, 246, 0.08)",
      title: "AI Qualification & Smart Routing",
      subtitle: "Analyzes every incoming conversation in real time, scores purchase intent, and routes to the right team instantly.",
      metric: "< 1s Scoring",
      widget: <AIQualificationBotVisual />,
    },
  ],
  "during-sales": [
    {
      span: "lg:col-span-6",
      badge: "WhatsApp Commerce",
      badgeColor: "#10B981",
      badgeBg: "rgba(16, 185, 129, 0.08)",
      title: "Storefront Inside Every Conversation",
      subtitle: "Native catalogs on WhatsApp, Instagram and Messenger; product cards on Telegram and the web widget; smart links on SMS and email.",
      metric: "1-Click Catalog",
      widget: (
        <div className="rounded-[16px] bg-white border border-[#EFECE6] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
              CATALOG ORDER VELOCITY
            </span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600">
              2.8x Faster
            </span>
          </div>

          <div className="mt-3.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
            <div className="flex items-center justify-between">
              <div>
                <span className="rounded bg-sky-100 text-sky-700 px-2 py-0.5 text-[10px] font-bold uppercase">
                  Native Catalog
                </span>
                <h4 className="mt-1 text-[14.5px] font-extrabold text-[#071B4D]">Vertex Pro Studio Pack</h4>
                <p className="text-[11.5px] text-slate-500">Includes Annual API License + 24/7 SLA</p>
              </div>
              <span className="text-[18px] font-black text-slate-900">₹3,499</span>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-lg bg-white p-2 border border-slate-200 text-[11px]">
              <span className="text-slate-600 font-semibold">Payment Status</span>
              <span className="font-extrabold text-emerald-600">UPI Verified ✓ Auto-Receipt</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      span: "lg:col-span-6",
      badge: "Instant Checkout",
      badgeColor: "#6366F1",
      badgeBg: "rgba(99, 102, 241, 0.08)",
      title: "Pay Links on Any Channel",
      subtitle: "UPI, cards and wallets via one pay link that works in SMS, email, Telegram and DMs, plus native WhatsApp Pay. Receipt goes back on the same channel.",
      metric: "Auto-Reconciled ✓",
      widget: (
        <div className="rounded-[16px] bg-white border border-[#EFECE6] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
              PAYMENT GATEWAY
            </span>
            <span className="text-[11px] font-bold text-emerald-600">0% Gateway Drop</span>
          </div>

          <div className="mt-3.5 space-y-2 text-[12px]">
            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-2.5 border border-slate-200/60">
              <span className="font-semibold text-slate-800">UPI / GPay / PhonePe</span>
              <span className="font-extrabold text-emerald-600">Instant Settlement</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-2.5 border border-slate-200/60">
              <span className="font-semibold text-slate-800">Debit / Credit Cards</span>
              <span className="font-extrabold text-indigo-600">3D Secure</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      span: "lg:col-span-6",
      badge: "Revenue Recovery",
      badgeColor: "#F59E0B",
      badgeBg: "rgba(245, 158, 11, 0.08)",
      title: "Cross-Channel Cart Recovery",
      subtitle: "Abandon on web, get a WhatsApp nudge in 15 minutes, SMS if unread, email with a code at 24 hours.",
      metric: "+45% Recovered",
      widget: (
        <div className="rounded-[16px] bg-white border border-[#EFECE6] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
              ABANDONED CARTS
            </span>
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700">
              +45% Recovered
            </span>
          </div>

          <div className="mt-3.5 rounded-xl border border-amber-200/70 bg-amber-50/60 p-3 text-[12px]">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-600 shrink-0" />
              <span className="font-semibold text-amber-900">Cart #8824 · ₹4,200</span>
            </div>
            <p className="text-[11px] text-amber-800 mt-1">Automated WhatsApp nudge sent 15 mins after drop-off · Recovered ✓</p>
          </div>
        </div>
      ),
    },
    {
      span: "lg:col-span-6",
      badge: "Agent Intelligence",
      badgeColor: "#0284C7",
      badgeBg: "rgba(2, 132, 199, 0.08)",
      title: "AI Sales Copilot in One Inbox",
      subtitle: "Reps answer every channel from one screen with live objection handling, margin checks and 1-tap quotes.",
      metric: "2.8x Sales Velocity",
      widget: (
        <div className="rounded-[16px] bg-white border border-[#EFECE6] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
              AI COPILOT FOR REPS
            </span>
            <span className="text-[11px] font-bold text-sky-600">Real-Time Suggestions</span>
          </div>

          <div className="mt-3.5 space-y-2 text-[12px]">
            <div className="rounded-xl bg-slate-50 p-2.5 border border-slate-200/60 flex items-center justify-between">
              <span className="text-slate-700">"Customer asking for enterprise discount"</span>
              <span className="rounded bg-sky-50 px-2 py-0.5 text-[10px] font-bold text-sky-700">AI Suggested: Offer 15% Annual</span>
            </div>
            <div className="rounded-xl bg-slate-50 p-2.5 border border-slate-200/60 flex items-center justify-between">
              <span className="text-slate-700">"Competitor comparison requested"</span>
              <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">1-Tap Feature Deck Dispatched</span>
            </div>
          </div>
        </div>
      ),
    },
  ],
  "after-sales": [
    {
      span: "lg:col-span-6",
      badge: "24/7 AI Helpdesk",
      badgeColor: "#8B5CF6",
      badgeBg: "rgba(139, 92, 246, 0.08)",
      title: "Omnichannel AI Support",
      subtitle: "One support bot with human handoff across chat apps, the web widget and email tickets, with SLAs tracked per channel.",
      metric: "< 20s SLA",
      widget: (
        <div className="rounded-[16px] bg-white border border-[#EFECE6] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
              LIVE TICKET QUEUE
            </span>
            <span className="text-[11px] font-bold text-emerald-600">Avg First Response: 18s</span>
          </div>

          <div className="mt-3.5 space-y-2 text-[12px]">
            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-2.5 border border-slate-200/60">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span className="font-semibold text-slate-800">Order #84920 Refund</span>
              </div>
              <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">AI Resolved · 12s</span>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-2.5 border border-slate-200/60">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                <span className="font-semibold text-slate-800">Delivery Address Update</span>
              </div>
              <span className="rounded bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">AI Resolved · 8s</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      span: "lg:col-span-6",
      badge: "Notifications",
      badgeColor: "#0284C7",
      badgeBg: "rgba(2, 132, 199, 0.08)",
      title: "Order & Delivery Updates",
      subtitle: "Confirmations, OTPs, shipping and invoices go out on the customer’s preferred channel with automatic fallback.",
      metric: "99.9% Delivered",
      widget: (
        <div className="rounded-[16px] bg-white border border-[#EFECE6] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
              ORDER #51204
            </span>
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600">
              99.9% Delivered
            </span>
          </div>

          <div className="mt-3.5 space-y-2 text-[12px]">
            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-2.5 border border-slate-200/60">
              <span className="font-semibold text-slate-800">Order Confirmed · WhatsApp</span>
              <span className="font-extrabold text-emerald-600">Invoice Attached ✓</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-slate-50 p-2.5 border border-slate-200/60">
              <span className="font-semibold text-slate-800">Out for Delivery · SMS</span>
              <span className="font-extrabold text-sky-600">Live Tracking</span>
            </div>
          </div>
        </div>
      ),
    },
    {
      span: "lg:col-span-6",
      badge: "Feedback & Reviews",
      badgeColor: "#F59E0B",
      badgeBg: "rgba(245, 158, 11, 0.08)",
      title: "Feedback, NPS & Reviews",
      subtitle: "Ask for a rating after resolution or delivery, then nudge happy customers to leave a Google or app review.",
      metric: "NPS 72",
      widget: (
        <div className="rounded-[16px] bg-white border border-[#EFECE6] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
              POST-DELIVERY CSAT
            </span>
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700">
              NPS 72
            </span>
          </div>

          <div className="mt-3.5 rounded-xl border border-amber-200/70 bg-amber-50/60 p-3 text-[12px]">
            <div className="flex items-center justify-between">
              <span className="font-bold text-amber-950">Customer Rating</span>
              <span className="font-extrabold text-amber-700">★ ★ ★ ★ ★ (4.9/5)</span>
            </div>
            <p className="text-[11px] text-amber-800 mt-1">41% response rate · Google review prompt sent</p>
          </div>
        </div>
      ),
    },
    {
      span: "lg:col-span-6",
      badge: "Retention & LTV",
      badgeColor: "#059669",
      badgeBg: "rgba(5, 150, 105, 0.08)",
      title: "Retention & Win-Back",
      subtitle: "Renewal reminders, replenishment nudges and win-back offers, with churn-risk segments synced to ads.",
      metric: "31% Reactivated",
      widget: (
        <div className="rounded-[16px] bg-white border border-[#EFECE6] p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400">
              WIN-BACK ENGINE
            </span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-extrabold text-emerald-700">
              31% Reactivated
            </span>
          </div>

          <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[12px]">
            <div className="rounded-xl bg-slate-50 p-3 border border-slate-200/60">
              <span className="text-[10px] font-bold uppercase text-slate-400">Renewal Nudges</span>
              <p className="mt-1 font-extrabold text-slate-900">Automated 30-Day</p>
              <span className="text-[10px] font-bold text-emerald-600 block mt-0.5">+24% Subscription Renewal</span>
            </div>

            <div className="rounded-xl bg-slate-50 p-3 border border-slate-200/60">
              <span className="text-[10px] font-bold uppercase text-slate-400">Meta Sync</span>
              <p className="mt-1 font-extrabold text-slate-900">Churn-Risk Audiences</p>
              <span className="text-[10px] font-bold text-emerald-600 block mt-0.5">Auto-synced to Ads</span>
            </div>
          </div>
        </div>
      ),
    },
  ],
};

export function BusinessNeedsSection() {
  const [activeStageId, setActiveStageId] = useState("before-sales");
  const [mobileCardIndex, setMobileCardIndex] = useState(0);
  const lastDirectionRef = useRef(1);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const isSwiping = useRef(false);

  useEffect(() => {
    setMobileCardIndex(0);
  }, [activeStageId]);

  const tabs = [
    {
      id: "before-sales",
      label: "Before Sales",
      tagline: "Acquisition & Nurture",
      icon: Megaphone,
      accentColor: "#0284C7",
      accentBg: "#E0F2FE",
      activeBorder: "rgba(2, 132, 199, 0.35)",
    },
    {
      id: "during-sales",
      label: "During Sales",
      tagline: "Commerce & Checkout",
      icon: ShoppingBag,
      accentColor: "#10B981",
      accentBg: "#DCFCE7",
      activeBorder: "rgba(16, 185, 129, 0.35)",
    },
    {
      id: "after-sales",
      label: "After Sales",
      tagline: "Support & Automation",
      icon: Headset,
      accentColor: "#8B5CF6",
      accentBg: "#EDE9FE",
      activeBorder: "rgba(139, 92, 246, 0.35)",
    },
  ];

  const currentCards = stageCardsData[activeStageId] || stageCardsData["before-sales"];
  const currentTab = tabs.find((t) => t.id === activeStageId) || tabs[0];
  const totalCards = currentCards.length || 4;

  const handleNext = useCallback(() => {
    lastDirectionRef.current = 1;
    setMobileCardIndex((prev) => (prev + 1) % totalCards);
  }, [totalCards]);

  const handlePrev = useCallback(() => {
    lastDirectionRef.current = -1;
    setMobileCardIndex((prev) => (prev - 1 + totalCards) % totalCards);
  }, [totalCards]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isSwiping.current = false;
  };

  const handleTouchMove = (e) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = e.touches[0].clientX - touchStartX.current;
    const deltaY = e.touches[0].clientY - touchStartY.current;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 10) {
      isSwiping.current = true;
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0].clientX;
    const deltaX = endX - touchStartX.current;
    if (isSwiping.current && Math.abs(deltaX) > 35) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
    isSwiping.current = false;
  };

  return (
    <section className="vs-repeating-grid-section relative overflow-hidden pt-14 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 lg:pb-20 border-t border-slate-200/80">
      {/* Background ambient lighting and pattern styles */}
      <style jsx>{`
        .vs-repeating-grid-section {
          position: relative;
          isolation: isolate;
          background-color: #FFFFFF;
          background-image: linear-gradient(180deg, #FFFFFF 0%, #F5FAFF 22%, #EEF6FF 52%, #F6FAFF 80%, #FFFFFF 100%);
        }
        .vs-repeating-grid-section::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background:
            radial-gradient(ellipse 85% 65% at 50% 55%, rgba(186, 230, 253, 0.45) 0%, rgba(224, 242, 254, 0.3) 42%, rgba(240, 249, 255, 0.12) 72%, transparent 92%),
            radial-gradient(circle at 15% 45%, rgba(125, 211, 252, 0.22) 0%, transparent 55%),
            radial-gradient(circle at 85% 55%, rgba(125, 211, 252, 0.22) 0%, transparent 55%);
          filter: blur(65px);
        }
        .vs-repeating-grid-section::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background-image:
            linear-gradient(to right, rgba(185, 202, 222, 0.45) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(185, 202, 222, 0.45) 1px, transparent 1px);
          background-size: 48px 48px, 48px 48px;
          background-position: 0 0, 0 0;
          -webkit-mask-image: radial-gradient(ellipse 90% 70% at 50% 50%, black 25%, rgba(0,0,0,0.5) 60%, transparent 95%);
          mask-image: radial-gradient(ellipse 90% 70% at 50% 50%, black 25%, rgba(0,0,0,0.5) 60%, transparent 95%);
        }
      `}</style>

      {/* Rich ambient blue lights matching first section */}
      <div className="pointer-events-none absolute left-1/2 top-[-100px] h-[500px] w-[920px] -translate-x-1/2 rounded-full bg-[#CFEAFF]/60 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-[-100px] right-[4%] h-[420px] w-[580px] rounded-full bg-[#DDF3FF]/70 blur-[160px]" />
      <div className="pointer-events-none absolute -left-40 bottom-20 h-[400px] w-[450px] rounded-full bg-[#CFEAFF]/50 blur-[150px]" />

      {/* SINGLE UNIFIED CONTAINER */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20">
        
        {/* Section Heading & Description */}
        <Reveal>
          <div className="mx-auto max-w-[860px] text-center">
            <h2 className="mt-0! mb-0! text-center! text-[clamp(1.65rem,2.8vw,2.35rem)]! font-extrabold! leading-[1.18]! tracking-tight! text-[#071B4D]!">
              Unified Platform for{" "}
              <span className="text-[#10b957]">Every Stage of Business Growth</span>
            </h2>

            <p className="mx-auto! mt-3! mb-0! max-w-[760px]! text-center! text-[0.95rem]! sm:text-[1.05rem]! font-normal! leading-[1.65]! text-[#5B667A]!">
              From acquiring prospects and driving conversions to processing instant in-chat payments and delivering 24/7 automated support, Vertex Suite powers your entire customer journey seamlessly.
            </p>
          </div>
        </Reveal>

        {/* Top Header Lifecycle Tab Bar — Sleek Modern Segmented Control */}
        <div className="mx-auto mt-8 sm:mt-11 max-w-[960px]">
          <div className="relative flex rounded-[16px] border border-slate-200/90 bg-white/80 p-1.5 sm:p-2 shadow-[0_8px_30px_rgba(7,27,77,0.05)] backdrop-blur-md">
            <div className="grid w-full grid-cols-3 gap-1.5 sm:gap-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeStageId === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveStageId(tab.id)}
                    className={`group relative flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3.5 rounded-[12px] px-2.5 sm:px-4 py-3 sm:py-3.5 text-center sm:text-left transition-all duration-300 cursor-pointer select-none ${
                      isActive ? "text-[#071B4D]" : "text-slate-500 hover:text-slate-800 hover:bg-white/40"
                    }`}
                  >
                    {/* Active Sliding Background Pill — lighter version of icon color */}
                    {isActive && (
                      <motion.div
                        layoutId="landing2BusinessStageActivePill"
                        className="absolute inset-0 rounded-[12px] shadow-[0_4px_18px_rgba(7,27,77,0.06)]"
                        style={{
                          backgroundColor: tab.accentBg,
                          border: `1.5px solid ${tab.activeBorder}`,
                        }}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}

                    {/* Tab Icon Pill */}
                    <div className="relative z-10 flex shrink-0 items-center justify-center">
                      <span
                        className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-[10px] transition-all duration-300 ${
                          isActive
                            ? "bg-white shadow-xs"
                            : "bg-slate-100/90 text-slate-500 group-hover:bg-slate-200/70"
                        }`}
                        style={
                          isActive
                            ? {
                                color: tab.accentColor,
                              }
                            : undefined
                        }
                      >
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.2} />
                      </span>
                    </div>

                    {/* Tab Texts */}
                    <div className="relative z-10 min-w-0">
                      <span className="block text-[13px] sm:text-[15.5px] font-extrabold tracking-tight leading-tight">
                        {tab.label}
                      </span>
                      <span
                        className={`hidden md:block mt-1 text-[11.5px] font-medium leading-none truncate transition-colors duration-300 ${
                          isActive ? "text-slate-700" : "text-slate-400"
                        }`}
                      >
                        {tab.tagline}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 1. DESKTOP / TABLET BENTO GRID (Visible on md and larger screens >= 768px) */}
        {/* ========================================================================= */}
        <div className="mt-6 hidden md:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStageId}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              {currentCards.map((card, idx) => {
                if (card.customCard) {
                  return (
                    <div key={idx} className={`${card.span || "lg:col-span-8"} h-full`}>
                      {card.widget}
                    </div>
                  );
                }
                return (
                  <div key={idx} className={card.span}>
                    <div className="group h-full flex flex-col justify-between rounded-[16px] bg-white/92 border border-[#E2E8F0] p-6 sm:p-8 shadow-[0_4px_16px_rgba(0,0,0,0.02)] hover:border-green-300 hover:shadow-[0_8px_24px_rgba(7,27,77,0.05)] backdrop-blur-md transition-all duration-500">
                      {/* Header */}
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10.5px] sm:text-[11.5px] font-bold"
                            style={{
                              color: card.badgeColor,
                              backgroundColor: card.badgeBg,
                              border: `1px solid ${card.badgeColor}33`,
                            }}
                          >
                            <span>{card.badge}</span>
                          </span>

                          <span className="rounded-full bg-slate-50 border border-slate-200 px-2 py-0.5 text-[10.5px] sm:text-[11.5px] font-bold text-[#071B4D] shadow-2xs">
                            {card.metric}
                          </span>
                        </div>

                        <h3 className="mt-3! mb-0! text-[16px]! sm:text-[21px]! lg:text-[23px]! font-extrabold! tracking-tight! text-[#071B4D]! text-center!">
                          {card.title}
                        </h3>
                        <p className="mt-1.5! sm:mt-3! mb-0! text-[12.5px]! sm:text-[14.5px]! lg:text-[15.5px]! font-normal! leading-relaxed! text-[#5B667A]! text-center! max-w-[540px]! mx-auto!">
                          {card.subtitle}
                        </p>
                      </div>

                      {/* Feature Inner Widget */}
                      <div className="mt-5 sm:mt-6">
                        {card.widget}
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ========================================================================= */}
        {/* 2. MOBILE 3D ROTATABLE COVERFLOW CAROUSEL (Mobile only: < md / < 768px)   */}
        {/* ========================================================================= */}
        <div
          className="block md:hidden relative w-full overflow-hidden mt-2.5 sm:mt-4 pt-0 pb-1.5 select-none"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* 3D Coverflow Stage (No side fade, crystal clear cards) */}
          <div
            className="relative w-full h-[450px] min-[390px]:h-[470px] flex items-center justify-center overflow-hidden"
            style={{ perspective: 1100 }}
          >
            {currentCards.map((card, index) => {
              let diff = index - mobileCardIndex;
              while (diff > totalCards / 2) diff -= totalCards;
              while (diff < -totalCards / 2) diff += totalCards;

              if (Math.abs(diff) === totalCards / 2) {
                diff = lastDirectionRef.current > 0 ? -Math.abs(diff) : Math.abs(diff);
              }

              const isCenter = diff === 0;
              const isRight = diff === 1;
              const isLeft = diff === -1;
              const isHidden = Math.abs(diff) >= 2;

              const xOffset = isCenter ? "0%" : isRight ? "28%" : isLeft ? "-28%" : (diff > 0 ? "55%" : "-55%");
              const scale = isCenter ? 1 : isHidden ? 0.74 : 0.88;
              const rotateY = isCenter ? 0 : isRight ? -8 : isLeft ? 8 : (diff > 0 ? -12 : 12);
              const opacity = isHidden ? 0 : 1;
              const zIndex = isCenter ? 30 : isHidden ? 5 : 20;

              return (
                <motion.div
                  key={`stage-mobile-${activeStageId}-${index}`}
                  animate={{
                    x: xOffset,
                    scale: scale,
                    rotateY: rotateY,
                    opacity: opacity,
                    zIndex: zIndex,
                  }}
                  transition={{
                    duration: 0.44,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => {
                    if (isRight) handleNext();
                    else if (isLeft) handlePrev();
                  }}
                  className={`absolute inset-0 m-auto w-full h-[430px] min-[390px]:h-[450px] select-none rounded-[16px] text-left transition-shadow duration-300 flex flex-col overflow-hidden ${
                    isCenter
                      ? "border-[1.5px] border-[#CBDDF5] shadow-[0_6px_20px_rgba(7,27,77,0.06)] cursor-default bg-white"
                      : "border border-[#E2E8F0] shadow-[0_2px_8px_rgba(7,27,77,0.03)] cursor-pointer bg-white/95"
                  }`}
                  style={{
                    pointerEvents: isHidden ? "none" : "auto",
                    transformStyle: "preserve-3d",
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    willChange: "transform, opacity",
                  }}
                >
                  {card.customCard ? (
                    <div className="h-full w-full overflow-hidden">
                      {card.widget}
                    </div>
                  ) : (
                    <div className="h-full w-full flex flex-col justify-between p-5 min-[390px]:p-5.5 overflow-hidden">
                      {/* Header */}
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] min-[390px]:text-[10.5px] font-bold"
                            style={{
                              color: card.badgeColor,
                              backgroundColor: card.badgeBg,
                              border: `1px solid ${card.badgeColor}33`,
                            }}
                          >
                            <span>{card.badge}</span>
                          </span>

                          <span className="rounded-full bg-slate-50 border border-slate-200 px-2.5 py-0.5 text-[10px] min-[390px]:text-[10.5px] font-bold text-[#071B4D] shadow-2xs">
                            {card.metric}
                          </span>
                        </div>

                        <h3 className="mt-3! mb-0! text-[16px]! min-[390px]:text-[17px]! font-extrabold! tracking-tight! text-[#071B4D]! text-center!">
                          {card.title}
                        </h3>
                        <p className="mt-1! mb-0! text-[12px]! min-[390px]:text-[12.5px]! font-normal! leading-relaxed! text-[#5B667A]! text-center! max-w-[340px]! mx-auto!">
                          {card.subtitle}
                        </p>
                      </div>

                      {/* Feature Inner Widget */}
                      <div className="mt-3 flex-1 flex flex-col justify-center">
                        {card.widget}
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Pagination dots below carousel */}
          <div className="mt-3 flex items-center justify-center gap-1.5">
            {currentCards.map((_, idx) => {
              const isActive = idx === mobileCardIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    lastDirectionRef.current = idx > mobileCardIndex ? 1 : -1;
                    setMobileCardIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive ? "w-6" : "w-2 bg-slate-200 hover:bg-slate-300"
                  }`}
                  style={isActive ? { backgroundColor: currentTab.accentColor } : {}}
                  aria-label={`Slide ${idx + 1}`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default BusinessNeedsSection;
export { BusinessNeedsSection as LifecycleSection };
