"use client";

import { sitePath } from "../../utils/sitePath.js";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import CountUpModule from "react-countup";
import Link from "../../components/AppLink";

const CountUp = CountUpModule.default || CountUpModule;

import {
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  FileText,
  LockKeyhole,
  MessageCircle,
  MoreVertical,
  ShieldCheck,
  Signal,
  Sparkles,
  Wifi,
  Zap,
  CalendarDays,
  LayoutDashboard,
  Database,
  Users,
  Clock3,
  TrendingUp,
  Search,
  SlidersHorizontal,
  MoreHorizontal,
  Plus,
  RefreshCw,
  UserCheck,
  Share2,
  Workflow,
  Inbox,
  Settings,
  Bell,
  BarChart3,
  Gauge,
  Activity,
  ArrowUpRight,
  X,
  Radio,
  Trophy,
  ChevronRight,
} from "lucide-react";

const DASH_EASE = [0.22, 1, 0.36, 1];
const dashFadeUp = (delay, y = 14, duration = 0.55) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration, ease: DASH_EASE, delay },
});
const DASH_GLOW_SOFT = "0 6px 16px rgba(28,84,74,0.45)";
const DASH_GLOW_BRIGHT = "0 8px 26px rgba(62,139,124,0.65)";

const benefits = [
  {
    title: "No Redirects",
    icon: ArrowRight,
  },
  {
    title: "More Responses",
    icon: MessageCircle,
  },
  {
    title: "Higher Completion",
    icon: CheckCircle2,
  },
  {
    title: "Smart Automation",
    icon: Bot,
  },
];

const features = [
  {
    title: "Interactive",
    description: "Easy to fill",
    icon: ClipboardCheck,
    position: "lg:-translate-x-3",
    animation: "featureFloatOne",
  },
  {
    title: "Secure",
    description: "End-to-end encrypted",
    icon: ShieldCheck,
    position: "lg:translate-x-5",
    animation: "featureFloatTwo",
  },
  {
    title: "Engaging",
    description: "One chat, many actions",
    icon: MessageCircle,
    position: "lg:-translate-x-1",
    animation: "featureFloatThree",
  },
  {
    title: "Smart",
    description: "Automate & act instantly",
    icon: Sparkles,
    position: "lg:translate-x-7",
    animation: "featureFloatTwo",
  },
];

function AnimatedTypingText({ text, className = "" }) {
  const width = `${text.length}ch`;
  const underlineWidth = `${Math.max(text.length - 0.2, 1)}ch`;

  return (
    <span
      className={`relative inline-flex max-w-full flex-none items-baseline whitespace-nowrap text-[#16A34A] ${className}`}
      style={{ width: `min(${width}, 100%)` }}
    >
      <motion.span
        initial={{ width: 0 }}
        animate={{
          width: ["0ch", width, width, "0ch", "0ch"],
        }}
        transition={{
          duration: 4.8,
          times: [0, 0.38, 0.58, 0.9, 1],
          repeat: Infinity,
          repeatDelay: 0.45,
          ease: "linear",
        }}
        className="inline-block overflow-hidden whitespace-nowrap align-bottom"
      >
        {text}
      </motion.span>

      <motion.span
        animate={{ opacity: [1, 1, 0, 0, 1] }}
        transition={{
          duration: 0.85,
          repeat: Infinity,
          ease: "linear",
        }}
        className="ml-[3px] inline-block h-[0.9em] w-[3px] rounded-full bg-[#16A34A] align-middle"
      />

      <motion.span
        animate={{
          scaleX: [0, 1, 1, 0, 0],
          opacity: [0, 1, 1, 0, 0],
        }}
        transition={{
          duration: 4.8,
          times: [0, 0.38, 0.58, 0.9, 1],
          repeat: Infinity,
          repeatDelay: 0.45,
          ease: "linear",
        }}
        className="absolute -bottom-1 left-0 -z-10 h-[8px] origin-left rounded-full bg-[#DDF8E7]"
        style={{ width: `min(${underlineWidth}, 100%)` }}
      />
    </span>
  );
}

export default function HomePage() {
  return (
    <>
      <main className="whatsapp-forms-page min-h-screen overflow-hidden bg-white">
        <section className="relative isolate flex min-h-screen items-start justify-start overflow-hidden bg-[#f7faf7] px-4 pb-12 pt-16 sm:px-8 sm:pt-[4.5rem] lg:px-12 lg:pt-20 xl:px-20">
          <BackgroundDecorations />

          <div className="relative z-10 mx-auto grid w-full max-w-[1450px] items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-12 max-lg:text-center">
            <ContentSection />
            <PhoneSection />
          </div>
        </section>

        {/* Structured form journey section */}
        <WhatsAppFormJourney />

        {/* Interactive experience stacked-card section */}
        <WhatsAppExperienceStack />

        {/* Customer-facing industries section */}
        <IndustriesSection />

        {/* Form-data dashboard section */}
        <FormDataDashboardSection />

        {/* Frequently asked questions */}
        <WhatsAppFormsFaqSection />
      </main>

      <style jsx global>{`
        @keyframes contentEntry {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes businessApiHeadingReveal {
          0% {
            opacity: 0;
            transform: translateY(28px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes phoneEntrance {
          0% {
            opacity: 0;
            transform: translateY(45px) scale(0.94);
          }

          65% {
            opacity: 1;
            transform: translateY(-4px) scale(1.01);
          }

          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes phoneFloat {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes orbitClockwise {
          0% {
            transform: rotate(0deg);
          }

          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes orbitCounterClockwise {
          0% {
            transform: rotate(360deg);
          }

          100% {
            transform: rotate(0deg);
          }
        }

        @keyframes orbitGlow {
          0%,
          100% {
            opacity: 0.7;
            transform: scale(0.97);
          }

          50% {
            opacity: 1;
            transform: scale(1.04);
          }
        }

        @keyframes orbitDotPulse {
          0%,
          100% {
            transform: scale(0.75);
            opacity: 0.5;
          }

          50% {
            transform: scale(1.25);
            opacity: 1;
          }
        }

        @keyframes screenScan {
          0% {
            top: -3%;
            opacity: 0;
          }

          10% {
            opacity: 0.8;
          }

          85% {
            opacity: 0.55;
          }

          100% {
            top: 103%;
            opacity: 0;
          }
        }

        @keyframes screenShine {
          0%,
          30% {
            left: -90%;
            opacity: 0;
          }

          42% {
            opacity: 0.8;
          }

          62% {
            left: 145%;
            opacity: 0;
          }

          100% {
            left: 145%;
            opacity: 0;
          }
        }

        @keyframes messageSlide {
          0% {
            opacity: 0;
            transform: translateX(35px) scale(0.92);
          }

          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes messagePulse {
          0%,
          100% {
            transform: scale(1);
            box-shadow: 0 3px 8px rgba(15, 23, 42, 0.06);
          }

          50% {
            transform: scale(1.012);
            box-shadow: 0 8px 18px rgba(34, 197, 94, 0.1);
          }
        }

        @keyframes formReveal {
          0% {
            opacity: 0;
            transform: translateY(25px) scale(0.94);
          }

          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes fieldReveal {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes progressCycle {
          0% {
            width: 18%;
          }

          40% {
            width: 45%;
          }

          70% {
            width: 78%;
          }

          100% {
            width: 18%;
          }
        }

        @keyframes inputGlowOne {
          0%,
          18%,
          100% {
            border-color: #e2e8f0;
            box-shadow: none;
            background: #f8fafc;
          }

          25%,
          38% {
            border-color: #34d399;
            box-shadow: 0 0 0 3px rgba(52, 211, 153, 0.12);
            background: #ffffff;
          }
        }

        @keyframes inputGlowTwo {
          0%,
          40%,
          62%,
          100% {
            border-color: #e2e8f0;
            box-shadow: none;
            background: #f8fafc;
          }

          47%,
          57% {
            border-color: #38bdf8;
            box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.12);
            background: #ffffff;
          }
        }

        @keyframes selectGlow {
          0%,
          63%,
          86%,
          100% {
            border-color: #e2e8f0;
            box-shadow: none;
            background: #f8fafc;
          }

          70%,
          80% {
            border-color: #34d399;
            box-shadow: 0 0 0 3px rgba(52, 211, 153, 0.12);
            background: #ffffff;
          }
        }

        @keyframes cursorBlink {
          0%,
          45% {
            opacity: 1;
          }

          46%,
          100% {
            opacity: 0;
          }
        }

        @keyframes buttonShine {
          0%,
          28% {
            left: -60%;
          }

          55% {
            left: 130%;
          }

          100% {
            left: 130%;
          }
        }

        @keyframes buttonPulse {
          0%,
          100% {
            transform: translateY(0);
            box-shadow: 0 7px 16px rgba(22, 163, 74, 0.22);
          }

          50% {
            transform: translateY(-2px);
            box-shadow: 0 12px 24px rgba(22, 163, 74, 0.3);
          }
        }

        @keyframes typingDot {
          0%,
          60%,
          100% {
            transform: translateY(0);
            opacity: 0.35;
          }

          30% {
            transform: translateY(-3px);
            opacity: 1;
          }
        }

        @keyframes successToast {
          0%,
          12% {
            opacity: 0;
            transform: translate(-50%, 15px) scale(0.92);
          }

          22%,
          68% {
            opacity: 1;
            transform: translate(-50%, 0) scale(1);
          }

          82%,
          100% {
            opacity: 0;
            transform: translate(-50%, -10px) scale(0.95);
          }
        }

        @keyframes checkPop {
          0%,
          65% {
            transform: scale(0) rotate(-20deg);
          }

          75% {
            transform: scale(1.2) rotate(5deg);
          }

          85%,
          100% {
            transform: scale(1) rotate(0deg);
          }
        }

        @keyframes whatsappBounce {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }

          45% {
            transform: translateY(-5px) rotate(-5deg);
          }

          60% {
            transform: translateY(-2px) rotate(4deg);
          }
        }

        @keyframes whatsappRipple {
          0% {
            transform: scale(0.8);
            opacity: 0.65;
          }

          100% {
            transform: scale(1.7);
            opacity: 0;
          }
        }

        @keyframes phoneShadow {
          0%,
          100% {
            transform: translateX(-50%) scaleX(0.84);
            opacity: 0.15;
          }

          50% {
            transform: translateX(-50%) scaleX(1.05);
            opacity: 0.24;
          }
        }

        @keyframes featureEntry {
          0% {
            opacity: 0;
            transform: translateX(28px);
          }

          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes featureFloatOne {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes featureFloatTwo {
          0%,
          100% {
            transform: translateY(-4px);
          }

          50% {
            transform: translateY(7px);
          }
        }

        @keyframes featureFloatThree {
          0%,
          100% {
            transform: translateY(4px);
          }

          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes dotMove {
          0%,
          100% {
            opacity: 0.25;
            transform: scale(0.8);
          }

          50% {
            opacity: 0.9;
            transform: scale(1.15);
          }
        }

        @keyframes plusFloat {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }

          50% {
            transform: translateY(-10px) rotate(90deg);
          }
        }

        @keyframes lineMove {
          0% {
            transform: translateX(-100%);
          }

          100% {
            transform: translateX(100%);
          }
        }


        @keyframes journeyRailMove {
          0% {
            background-position: 0% 50%;
          }
          100% {
            background-position: 200% 50%;
          }
        }

        @keyframes journeyPacketTravel {
          0% {
            left: 1%;
            transform: translate(-50%, -50%) scale(0.85);
            opacity: 0;
          }
          8% {
            opacity: 1;
          }
          48% {
            transform: translate(-50%, -50%) scale(1.08);
          }
          92% {
            opacity: 1;
          }
          100% {
            left: 99%;
            transform: translate(-50%, -50%) scale(0.85);
            opacity: 0;
          }
        }

        @keyframes journeyCardFloatA {
          0%,
          100% {
            transform: translateY(0) rotate(-0.4deg);
          }
          50% {
            transform: translateY(-12px) rotate(0.6deg);
          }
        }

        @keyframes journeyCardFloatB {
          0%,
          100% {
            transform: translateY(-5px) rotate(0.5deg);
          }
          50% {
            transform: translateY(9px) rotate(-0.6deg);
          }
        }

        @keyframes journeyIconOrbit {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes journeyIconOrbitReverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }

        @keyframes journeyImageZoom {
          0%,
          100% {
            transform: scale(1.04);
          }
          50% {
            transform: scale(1.12);
          }
        }

        @keyframes journeyScan {
          0% {
            top: -5%;
            opacity: 0;
          }
          12% {
            opacity: 0.8;
          }
          88% {
            opacity: 0.45;
          }
          100% {
            top: 105%;
            opacity: 0;
          }
        }

        @keyframes journeyTyping {
          0%,
          60%,
          100% {
            transform: translateY(0);
            opacity: 0.35;
          }
          30% {
            transform: translateY(-4px);
            opacity: 1;
          }
        }

        @keyframes journeyPulseRing {
          0% {
            transform: scale(0.85);
            opacity: 0.75;
          }
          100% {
            transform: scale(1.75);
            opacity: 0;
          }
        }

        @keyframes journeyChipFloat {
          0%,
          100% {
            transform: translateY(0) rotate(-2deg);
          }
          50% {
            transform: translateY(-7px) rotate(3deg);
          }
        }

        @keyframes journeyArrowPulse {
          0%,
          100% {
            transform: translateX(0);
            opacity: 0.45;
          }
          50% {
            transform: translateX(8px);
            opacity: 1;
          }
        }

        @keyframes journeyStepReveal {
          0% {
            opacity: 0;
            transform: translateY(34px) scale(0.96);
          }

          62% {
            opacity: 1;
            transform: translateY(-4px) scale(1.01);
          }

          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes journeyArrowReveal {
          0% {
            opacity: 0;
            transform: translateX(-18px) scale(0.88);
          }

          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes journeyArrowPulseDown {
          0%,
          100% {
            transform: rotate(90deg) translateX(0);
            opacity: 0.45;
          }
          50% {
            transform: rotate(90deg) translateX(8px);
            opacity: 1;
          }
        }

        .journey-moving-rail {
          background-size: 200% 100%;
          animation: journeyRailMove 4s linear infinite;
        }

        .journey-packet {
          animation: journeyPacketTravel 6s linear infinite;
          will-change: left, transform, opacity;
        }


        @keyframes experienceSectionReveal {
          0% {
            opacity: 0;
            transform: translateY(28px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes experienceMobileReveal {
          0% {
            opacity: 0;
            transform: translateY(28px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .experience-stack-card {
          will-change: transform, opacity;
          transition-property: transform, opacity, filter;
          transition-duration: 1050ms;
          transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
        }

        .experience-stack-card-inner {
          transition:
            transform 350ms ease,
            box-shadow 350ms ease,
            border-color 350ms ease;
        }

        .experience-stack-card-inner:hover {
          transform: translateY(-14px) scale(1.055);
          border-color: rgba(52, 211, 153, 0.48);
          box-shadow: 0 34px 85px rgba(16, 185, 129, 0.2);
        }

        @keyframes flowNodeReveal {
          0% {
            opacity: 0;
            transform: translateY(24px) scale(0.96);
          }

          70% {
            opacity: 1;
            transform: translateY(-3px) scale(1.01);
          }

          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes flowConnectorDraw {
          0% {
            opacity: 0;
            transform: scaleY(0);
          }

          100% {
            opacity: 1;
            transform: scaleY(1);
          }
        }

        @keyframes flowConnectorDrawX {
          0% {
            opacity: 0;
            transform: scaleX(0);
          }

          100% {
            opacity: 1;
            transform: scaleX(1);
          }
        }

        @keyframes flowArrowDrop {
          0%,
          100% {
            transform: translate(-50%, -4px) rotate(90deg);
            opacity: 0.45;
          }

          50% {
            transform: translate(-50%, 6px) rotate(90deg);
            opacity: 1;
          }
        }

        @keyframes flowNodeGlow {
          0%,
          100% {
            box-shadow: 0 18px 44px rgba(15, 23, 42, 0.08);
          }

          50% {
            box-shadow: 0 24px 58px rgba(16, 185, 129, 0.14);
          }
        }

        .flow-neu-card {
          background: #ffffff;
          border: 1px solid rgba(210, 225, 240, 0.35);
          border-radius: 14px;
          box-shadow:
            8px 8px 18px rgba(36, 75, 120, 0.1),
            -6px -6px 16px rgba(255, 255, 255, 0.95),
            inset 0 1px 0 rgba(255, 255, 255, 0.9);
          transition:
            transform 200ms ease,
            box-shadow 200ms ease;
        }

        .flow-neu-card:hover {
          transform: translateY(-2px);
        }

        .flow-neu-card-blue:hover {
          box-shadow:
            8px 8px 18px rgba(36, 75, 120, 0.12),
            -6px -6px 16px rgba(255, 255, 255, 0.95),
            inset 0 1px 0 rgba(255, 255, 255, 0.9),
            0 8px 24px rgba(3, 143, 223, 0.14);
        }

        .flow-neu-card-green:hover {
          box-shadow:
            8px 8px 18px rgba(36, 75, 120, 0.12),
            -6px -6px 16px rgba(255, 255, 255, 0.95),
            inset 0 1px 0 rgba(255, 255, 255, 0.9),
            0 8px 24px rgba(34, 197, 94, 0.14);
        }

        .flow-neu-card-amber:hover {
          box-shadow:
            8px 8px 18px rgba(36, 75, 120, 0.12),
            -6px -6px 16px rgba(255, 255, 255, 0.95),
            inset 0 1px 0 rgba(255, 255, 255, 0.9),
            0 8px 24px rgba(245, 158, 11, 0.14);
        }


        @keyframes industrySectionReveal {
          0% {
            opacity: 0;
            transform: translateY(28px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes industryCardReveal {
          0% {
            opacity: 0;
            transform: translateY(42px) scale(0.94) rotate(1deg);
          }

          65% {
            opacity: 1;
            transform: translateY(-5px) scale(1.015) rotate(-0.3deg);
          }

          100% {
            opacity: 1;
            transform: translateY(0) scale(1) rotate(0deg);
          }
        }

        @keyframes industryCoinRotate {
          0% {
            transform: rotateY(0deg) translateY(0);
          }

          50% {
            transform: rotateY(180deg) translateY(-4px);
          }

          100% {
            transform: rotateY(360deg) translateY(0);
          }
        }

        @keyframes industryHeartbeat {
          0%,
          100% {
            transform: scale(1);
          }

          18% {
            transform: scale(1.12);
          }

          32% {
            transform: scale(0.97);
          }

          46% {
            transform: scale(1.08);
          }

          62% {
            transform: scale(1);
          }
        }

        @keyframes industryPackageSlide {
          0%,
          100% {
            transform: translateX(-8px) rotate(-3deg);
            opacity: 0.68;
          }

          50% {
            transform: translateX(8px) rotate(3deg);
            opacity: 1;
          }
        }

        @keyframes industryPinPulse {
          0%,
          100% {
            transform: translateY(0) scale(1);
            filter: drop-shadow(0 0 0 rgba(14, 165, 233, 0));
          }

          50% {
            transform: translateY(-6px) scale(1.08);
            filter: drop-shadow(0 8px 8px rgba(14, 165, 233, 0.22));
          }
        }

        @keyframes industryCapFloat {
          0%,
          100% {
            transform: translateY(0) rotate(-4deg);
          }

          50% {
            transform: translateY(-7px) rotate(5deg);
          }
        }

        @keyframes industryDocumentPop {
          0%,
          18% {
            transform: translateY(8px) scale(0.86);
            opacity: 0.45;
          }

          35%,
          72% {
            transform: translateY(0) scale(1);
            opacity: 1;
          }

          100% {
            transform: translateY(-5px) scale(0.94);
            opacity: 0.55;
          }
        }

        @keyframes industryCarMove {
          0%,
          100% {
            transform: translateX(-7px);
          }

          50% {
            transform: translateX(8px);
          }
        }

        @keyframes industryVerifiedPop {
          0%,
          35% {
            transform: scale(0.72) rotate(-8deg);
            opacity: 0.45;
          }

          55% {
            transform: scale(1.14) rotate(4deg);
            opacity: 1;
          }

          72%,
          100% {
            transform: scale(1) rotate(0deg);
            opacity: 1;
          }
        }

        @keyframes industryTruckMove {
          0% {
            transform: translateX(-10px);
          }

          48% {
            transform: translateX(9px);
          }

          55% {
            transform: translateX(9px);
          }

          100% {
            transform: translateX(-10px);
          }
        }

        @keyframes industryTicketScan {
          0% {
            top: 10%;
            opacity: 0;
          }

          12% {
            opacity: 0.8;
          }

          88% {
            opacity: 0.55;
          }

          100% {
            top: 88%;
            opacity: 0;
          }
        }

        @keyframes industryGlowTravel {
          0% {
            left: -45%;
          }

          100% {
            left: 125%;
          }
        }

        @keyframes industryDotsPulse {
          0%,
          100% {
            opacity: 0.25;
            transform: scale(0.8);
          }

          50% {
            opacity: 0.85;
            transform: scale(1.12);
          }
        }

        .industry-card-shell {
          transition:
            transform 380ms cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 380ms ease,
            border-color 380ms ease;
        }

        .industry-card-shell:hover {
          transform: translateY(-9px) scale(1.025);
          border-color: rgba(52, 211, 153, 0.45);
          box-shadow: 0 30px 75px rgba(16, 185, 129, 0.17);
        }

        .industry-card-shell:hover .industry-card-arrow {
          opacity: 1;
          transform: translate(0, 0);
        }

        .industry-card-shell:hover .industry-card-glow {
          animation: industryGlowTravel 1.1s ease-out;
        }

        .industry-template-content {
          min-height: 205px !important;
          height: auto !important;
          padding-top: 14px !important;
          padding-bottom: 14px !important;
        }

        .industry-template-title {
          display: block !important;
          -webkit-line-clamp: unset !important;
          overflow: hidden !important;
          min-height: 26px !important;
          max-height: 28px !important;
          font-size: 1.05rem !important;
          line-height: 1.25 !important;
          letter-spacing: 0 !important;
          margin: 0 !important;
          text-overflow: ellipsis !important;
          white-space: nowrap !important;
        }

        .industry-template-title-wide {
          display: block !important;
          -webkit-line-clamp: unset !important;
          min-height: 26px !important;
          max-height: 28px !important;
          font-size: 0.98rem !important;
          line-height: 1.25 !important;
          white-space: nowrap !important;
        }

        .industry-template-title-no-ellipsis {
          max-width: none !important;
          overflow: visible !important;
          text-overflow: clip !important;
          white-space: nowrap !important;
        }

        .industry-template-description {
          display: -webkit-box !important;
          -webkit-box-orient: vertical !important;
          -webkit-line-clamp: 2 !important;
          min-height: 42px !important;
          max-height: 48px !important;
          margin: 6px 0 0 !important;
          font-size: 0.95rem !important;
          line-height: 1.4 !important;
          letter-spacing: 0 !important;
        }

        .industry-template-button {
          height: 38px !important;
          min-height: 38px !important;
          width: auto !important;
          min-width: 0 !important;
          max-width: 100% !important;
          margin-top: 12px !important;
          padding-left: 18px !important;
          padding-right: 18px !important;
          font-size: 0.85rem !important;
          line-height: 1 !important;
          letter-spacing: 0.02em !important;
          white-space: nowrap !important;
        }

        .industry-template-button-wide {
          min-width: 224px !important;
        }

        .industry-template-button .roll-content,
        .industry-template-button .roll-content-main,
        .industry-template-button .roll-content-hover {
          height: 1.4em !important;
          line-height: 1.4em !important;
          max-width: 100% !important;
          white-space: nowrap !important;
        }

        .industry-template-demo {
          height: 34px !important;
          min-height: 34px !important;
          margin-top: 8px !important;
          margin-bottom: 2px !important;
          font-size: 0.82rem !important;
          line-height: 1 !important;
          letter-spacing: 0 !important;
        }

        .industry-template-demo .roll-content,
        .industry-template-demo .roll-content-main,
        .industry-template-demo .roll-content-hover {
          height: 1.4em !important;
          line-height: 1.4em !important;
        }


        @keyframes dashboardSectionReveal {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes dashboardShellReveal {
          0% {
            opacity: 0;
            transform: translateY(42px) scale(0.97);
          }

          68% {
            opacity: 1;
            transform: translateY(-4px) scale(1.006);
          }

          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes dashboardRowReveal {
          0% {
            opacity: 0;
            transform: translateX(-18px);
          }

          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes dashboardWorkflowReveal {
          0% {
            opacity: 0;
            transform: translateX(22px) scale(0.97);
          }

          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes dashboardLivePulse {
          0%,
          100% {
            transform: scale(1);
            box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.4);
          }

          50% {
            transform: scale(1.08);
            box-shadow: 0 0 0 7px rgba(52, 211, 153, 0);
          }
        }

        @keyframes dashboardSidebarPulse {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-3px);
          }
        }

        @keyframes dashboardSyncSpin {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @keyframes dashboardShine {
          0%,
          32% {
            left: -45%;
            opacity: 0;
          }

          45% {
            opacity: 0.8;
          }

          67% {
            left: 125%;
            opacity: 0;
          }

          100% {
            left: 125%;
            opacity: 0;
          }
        }

        @keyframes dashboardTableScan {
          0% {
            top: -10%;
            opacity: 0;
          }

          12% {
            opacity: 0.55;
          }

          86% {
            opacity: 0.3;
          }

          100% {
            top: 110%;
            opacity: 0;
          }
        }

        @keyframes dashboardMetricPulse {
          0%,
          100% {
            transform: scaleX(0.96);
            opacity: 0.68;
          }

          50% {
            transform: scaleX(1);
            opacity: 1;
          }
        }

        @keyframes dashboardWorkflowGlow {
          0%,
          100% {
            opacity: 0.16;
            transform: scale(0.94);
          }

          50% {
            opacity: 0.55;
            transform: scale(1.04);
          }
        }

        @keyframes dashboardBenefitFloat {
          0%,
          100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-5px);
          }
        }

        @keyframes dashboardTypingDot {
          0%,
          60%,
          100% {
            transform: translateY(0);
            opacity: 0.3;
          }

          30% {
            transform: translateY(-3px);
            opacity: 1;
          }
        }

        @keyframes dashboardChartRise {
          0% {
            transform: scaleY(0.2);
            opacity: 0.35;
          }

          100% {
            transform: scaleY(1);
            opacity: 1;
          }
        }

        .dashboard-workflow-card {
          transition:
            transform 320ms ease,
            border-color 320ms ease,
            background-color 320ms ease,
            box-shadow 320ms ease;
        }

        .dashboard-workflow-card[data-active="true"] {
          transform: translateX(-7px) scale(1.02);
          border-color: rgba(52, 211, 153, 0.42);
          background: linear-gradient(
            135deg,
            rgba(236, 253, 245, 0.98),
            rgba(255, 255, 255, 0.98)
          );
          box-shadow: 0 16px 34px rgba(16, 185, 129, 0.13);
        }

        .dashboard-row:hover {
          transform: translateX(4px);
          background: rgba(240, 253, 250, 0.72);
        }


        .phone-sharp,
        .phone-sharp * {
          filter: none !important;
          text-rendering: geometricPrecision;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          backface-visibility: hidden;
        }

        .phone-sharp img,
        .phone-sharp svg {
          image-rendering: auto;
          transform: translateZ(0);
        }

        .orbit-clockwise {
          animation: orbitClockwise 10s linear infinite !important;
          transform-origin: 50% 50%;
          animation-play-state: running !important;
          will-change: transform;
          backface-visibility: hidden;
        }

        .orbit-counter-clockwise {
          animation: orbitCounterClockwise 7s linear infinite !important;
          transform-origin: 50% 50%;
          animation-play-state: running !important;
          will-change: transform;
          backface-visibility: hidden;
        }
      `}</style>
    </>
  );
}

const whatsappFormsFaqs = [
  {
    q: "1. What is a WhatsApp Form?",
    a: "WhatsApp Forms, officially called WhatsApp Flows, let customers complete structured, multi-step forms directly inside a WhatsApp conversation without opening an external webpage.",
  },
  {
    q: "2. What can businesses use WhatsApp Forms for?",
    a: "Businesses can use them for lead capture, bookings, registrations, applications, surveys, feedback, product enquiries, and service requests.",
  },
  {
    q: "3. Can I create WhatsApp Forms without coding?",
    a: "Yes. Businesses can create WhatsApp Forms in Vertex Suite using a no-code drag-and-drop builder. Add fields and screens, set conditions, preview the journey, and publish the Flow without writing code.",
  },
  {
    q: "4. What fields can I add to a WhatsApp Form?",
    a: "You can add supported components such as text inputs, dropdowns, radio buttons, checkboxes, date selection, images, and conditional steps based on the customer's responses.",
  },
  {
    q: "5. Where is the submitted form data stored?",
    a: "Submitted responses are captured in the Vertex Suite dashboard, where businesses can view, filter, manage, and export the data. It can also be synced with CRM, ERP, support systems, or connected workflows to create leads, assign teams, and trigger automated actions.",
  },
];

function WhatsAppFormsFaqSection() {
  const [activeFaq, setActiveFaq] = useState(null);

  return (
    <section className="relative overflow-hidden bg-white pb-[90px] pt-[90px] max-md:pb-[60px] max-md:pt-[35px]">
      <div className="mx-auto w-full max-w-[1450px] px-2">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-16 max-w-[1200px] text-center max-md:mb-10"
        >
          <h2 className="mx-auto max-w-[1320px] text-[clamp(1.15rem,3.4vw,2rem)] font-extrabold leading-[1.15] tracking-tight text-[#111827]">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-4 max-w-none text-center !text-[1.12rem] font-medium leading-[1.75] text-[#5B6B84] xl:whitespace-nowrap xl:!text-[1.2rem] max-md:px-4 max-md:!text-[1rem]">
            Common Questions About WhatsApp Forms on Vertex Suite
          </p>
        </motion.div>

        <div className="mx-auto flex w-full max-w-[1250px] flex-col gap-1">
          {whatsappFormsFaqs.map((item, index) => {
            const isOpen = activeFaq === index;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className={`forms-faq-moving-border group relative overflow-hidden rounded-[16px] border-none transition-all duration-300 ${isOpen ? "bg-white shadow-[0_14px_38px_rgba(15,23,42,0.055)]" : "bg-[#EEFBF3]"}`}
              >
                <button type="button" aria-expanded={isOpen} onClick={() => setActiveFaq(isOpen ? null : index)} className="relative z-10 flex w-full items-center justify-between gap-5 px-8 py-3.5 text-left max-md:px-5 max-md:py-3.5">
                  <span className="flex-1 text-left text-[1.05rem] font-medium text-[#111827] max-md:text-[0.95rem]">{item.q}</span>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#111827] transition-all duration-300 max-md:h-9 max-md:w-9">
                    {isOpen ? <X size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                {isOpen && (
                  <div className="relative z-10 px-8 pb-[26px] max-md:px-5">
                    <p className="!mb-0 max-w-[1050px] text-left text-[0.95rem] leading-[1.6] text-[#4B5563] max-md:text-[0.86rem]">{item.a}</p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
      <style jsx>{`
        .forms-faq-moving-border::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 22px;
          padding: 2px;
          background: linear-gradient(90deg, transparent 0%, transparent 30%, rgba(255, 255, 255, 0.95) 50%, transparent 70%, transparent 100%);
          background-size: 220% 100%;
          opacity: 0;
          pointer-events: none;
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
        }
        .forms-faq-moving-border:hover::before {
          opacity: 1;
          animation: formsFaqBorderMove 1.4s linear infinite;
        }
        @keyframes formsFaqBorderMove {
          0% { background-position: 220% 0; }
          100% { background-position: -220% 0; }
        }
      `}</style>
    </section>
  );
}

function ContentSection() {
  return (
    <div
      className="relative z-20 mx-0 flex max-w-[840px] flex-col gap-7 text-left max-lg:items-center max-lg:text-center lg:-translate-x-4 xl:-translate-x-6"
      style={{
        animation: "contentEntry 0.9s cubic-bezier(0.16,1,0.3,1) both",
      }}
    >
      <div className="-mt-6 mb-0 inline-flex w-fit items-center gap-2 rounded-[10px] border border-white/50 bg-white/25 px-3 py-2 text-[0.72rem] font-semibold tracking-[0.04em] text-green-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_10px_28px_rgba(15,23,42,0.10)] ring-1 ring-white/30 backdrop-blur-lg sm:text-[0.9rem]">
        <img
          src={sitePath("/assets/images/whatsapp-icon.png")}
          alt="WhatsApp"
          className="h-5 w-5 shrink-0 object-contain"
        />

        <span>WhatsApp Forms</span>
      </div>

      <div className="mt-4 flex w-full flex-col gap-1">
        <h1 className="mb-0 w-full whitespace-nowrap text-left text-[clamp(2.05rem,5.2vw,3rem)] font-extrabold leading-[1.05] tracking-normal text-[#292929] max-md:whitespace-normal max-lg:text-center">
          Build <AnimatedTypingText text="WhatsApp Forms" />
        </h1>
        <h1 className="mb-0 flex w-full flex-nowrap items-center gap-x-[0.28em] whitespace-nowrap text-left text-[clamp(2.05rem,5.2vw,3rem)] font-extrabold leading-[1.05] tracking-normal text-[#292929] max-md:flex-wrap max-md:whitespace-normal max-lg:justify-center max-lg:text-center">
          to Make Data Collection Easier
        </h1>
      </div>

      <p className="m-0 max-w-[690px] text-left !text-[1.12rem] font-normal leading-[1.65] text-[#5B667A] xl:!text-[1.2rem] max-md:!text-[1rem] max-md:leading-[1.6] max-lg:text-center">
        Create multi-step WhatsApp forms customers can complete within
        WhatsApp without redirects, screen switching, or external form pages.
      </p>

      <div className="mt-2 grid w-full max-w-[640px] grid-cols-2 gap-3.5 max-md:gap-2.5">
        {[
          { title: "No-Code Forms", subtitle: "Build and Launch Faster" },
          { title: "Multi-Step Journey", subtitle: "Guide Customers Easily" },
          { title: "Instant Capture", subtitle: "Responses Stored in Vertex Suite" },
          { title: "Automated Actions", subtitle: "Sync, Route and Follow Up" },
        ].map((item) => (
          <div
            key={item.title}
            className="flex min-h-[96px] w-full flex-col items-start justify-center gap-1.5 rounded-[8px] border border-white/15 bg-white pl-7 pr-2 max-md:min-h-0 max-md:items-start max-md:justify-center max-md:gap-0.5 max-md:rounded-[14px] max-md:border-[#E4E9EE] max-md:bg-white max-md:px-4 max-md:py-4 max-md:text-left max-md:shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
          >
            <div className="flex translate-y-2 flex-col gap-1.5 max-md:translate-y-0 max-md:items-start max-md:gap-0.5 max-md:text-left">
              <span className="mt-1 text-[1.25rem] font-extrabold leading-tight text-[#059669] max-md:mt-0 max-md:text-[1.1rem]">
                {item.title}
              </span>
              <span className="min-h-[2.1em] !text-[0.98rem] font-medium leading-tight text-[#5B667A] xl:!text-[1.05rem] max-md:min-h-0 max-md:!text-[0.84rem] max-md:leading-snug">
                {item.subtitle}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-3 max-lg:justify-center max-md:hidden">
        <Link
          to="/signup"
          className="roll-btn group inline-flex items-center justify-center overflow-hidden rounded-[10px] border-2 border-green-600 bg-green-600 px-11 py-2.5 text-[1rem] font-semibold text-white transition-all duration-300 hover:border-green-600 hover:bg-green-600 hover:text-white max-sm:w-full"
        >
          <span className="roll-content">
            <span className="roll-content-main">
              <span>Get Started</span>
              <ArrowRight size={20} strokeWidth={2.2} />
            </span>
            <span className="roll-content-hover">
              <span>Get Started</span>
              <ArrowRight size={20} strokeWidth={2.2} />
            </span>
          </span>
        </Link>

        <Link
          to="/contact"
          className="roll-btn group inline-flex items-center justify-center overflow-hidden rounded-[10px] border-2 border-green-600 bg-white px-7 py-2.5 text-[1rem] font-semibold !text-green-600 transition-all duration-300 hover:bg-green-600 hover:!text-green-600 max-sm:w-full"
        >
          <span className="roll-content">
            <span className="roll-content-main">
              <CalendarDays size={26} strokeWidth={1.6} />
              <span>Request a Demo</span>
            </span>
            <span className="roll-content-hover">
              <CalendarDays size={26} strokeWidth={1.6} />
              <span>Request a Demo</span>
            </span>
          </span>
        </Link>
      </div>
    </div>
  );
}

function PhoneSection() {
  const [rotation, setRotation] = useState(1);

  const heroImages = [
    { src: sitePath("/assets/images/formhero1.webp"), alt: "WhatsApp form builder interface" },
    { src: sitePath("/assets/images/formhero2.webp"), alt: "WhatsApp form response preview" },
    { src: sitePath("/assets/images/formhero3.webp"), alt: "WhatsApp form analytics screen" },
  ];

  const slots = [
    { left: "2%", bottom: "0%", origin: "bottom right", scale: 1 },
    { left: "34.5%", bottom: "0%", origin: "bottom center", scale: 1.16 },
    { left: "67%", bottom: "0%", origin: "bottom left", scale: 1 },
  ];

  useEffect(() => {
    heroImages.forEach(({ src }) => {
      const image = new Image();
      image.src = src;
    });
  }, [heroImages.length]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + heroImages.length - 1) % heroImages.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <div className="relative flex min-h-[680px] items-center justify-center lg:min-h-[760px] lg:translate-x-8 xl:translate-x-14">
      <div className="relative z-20 h-[660px] w-full max-w-[860px] max-sm:h-[570px]">
        {heroImages.map((image, index) => {
          const slotIndex = (index + rotation) % slots.length;
          const slot = slots[slotIndex];
          const isCenter = slotIndex === 1;

          return (
            <motion.div
              key={image.src}
              className="absolute w-[33%] max-w-[275px] p-0 max-sm:w-[36%]"
              initial={false}
              animate={{
                left: slot.left,
                bottom: slot.bottom,
                rotate: 0,
                y: 0,
                scale: slot.scale,
                opacity: isCenter ? 1 : 0.78,
              }}
              transition={{ duration: 0.7, ease: DASH_EASE }}
              style={{
                zIndex: isCenter ? 30 : 20,
                transformOrigin: slot.origin,
              }}
            >
              <div
                className={`relative overflow-visible rounded-[18px] transition-[filter] duration-300 ${
                  isCenter ? "drop-shadow-[0_22px_34px_rgba(16,185,129,0.18)]" : ""
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="block h-auto w-full object-contain"
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function PhoneHeader() {
  return (
    <div className="shrink-0 bg-[#075e54] px-3 pb-2.5 pt-3 text-white">
      <div className="mb-2 flex items-center justify-between px-1 text-[8px] font-semibold">
        <span>9:41</span>

        <div className="flex items-center gap-1">
          <Signal className="h-2.5 w-2.5" />
          <Wifi className="h-2.5 w-2.5" />

          <div className="h-2.5 w-4 rounded-[3px] border border-white/80 p-[1px]">
            <div className="h-full w-[75%] rounded-[1px] bg-white" />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Go back"
          className="text-lg font-medium text-white transition duration-300 hover:-translate-x-1"
        >
          ‹
        </button>

        <div className="relative h-8 w-8 overflow-hidden rounded-full border border-white/30 bg-gradient-to-br from-emerald-300 to-emerald-600">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
            alt="Business profile"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <p className="truncate text-[10px] font-bold">Vertex Suite</p>

            <span className="flex h-3 w-3 items-center justify-center rounded-full bg-emerald-400">
              <Check className="h-2 w-2 stroke-[3] text-white" />
            </span>
          </div>

          <p className="text-[7px] text-white/70">Business Account</p>
        </div>

        <MoreVertical className="h-3.5 w-3.5" />
      </div>
    </div>
  );
}

function AnimatedMessage() {
  return (
    <div
      className="mb-2.5 ml-auto max-w-[84%]"
      style={{
        animation:
          "messageSlide 0.7s cubic-bezier(0.16,1,0.3,1) 0.55s both",
      }}
    >
      <div
        className="rounded-xl rounded-tr-sm bg-[#d9fdd3] px-2.5 py-1.5"
        style={{
          animation: "messagePulse 4s ease-in-out 1.2s infinite",
        }}
      >
        <p className="text-[8px] font-bold text-slate-800">Hi Rahul 👋</p>

        <p className="mt-0.5 text-[7px] leading-3 text-slate-600">
          Please fill out the form below to get started.
        </p>

        <div className="mt-0.5 text-right text-[6px] text-slate-400">
          11:42 AM <span className="font-bold text-sky-500">✓✓</span>
        </div>
      </div>
    </div>
  );
}

function FormCard() {
  return (
    <div
      className="overflow-hidden rounded-xl rounded-tl-sm bg-white shadow-[0_8px_22px_rgba(15,23,42,0.12)]"
      style={{
        animation:
          "formReveal 0.8s cubic-bezier(0.16,1,0.3,1) 0.9s both",
      }}
    >
      <div className="border-b border-slate-100 bg-gradient-to-r from-emerald-50 to-white px-3 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-extrabold text-slate-800">
              Travel Enquiry Form
            </p>

            <p className="mt-0.5 text-[6.5px] text-slate-400">
              Complete directly inside WhatsApp
            </p>
          </div>

          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
            <FileText className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600"
            style={{
              animation: "progressCycle 7s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      <div className="space-y-2 px-3 py-2.5">
        <AnimatedInput
          label="Full Name"
          placeholder="Enter your name"
          animation="inputGlowOne"
          showCursor
        />

        <AnimatedInput
          label="Email Address"
          placeholder="Enter your email address"
          animation="inputGlowTwo"
        />

        <div
          style={{
            animation: "fieldReveal 0.55s ease-out 1.5s both",
          }}
        >
          <label className="mb-1 block text-[7.5px] font-bold text-slate-700">
            Destination of Interest
          </label>

          <button
            type="button"
            className="flex h-8 w-full items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-2 text-left text-[7.5px] text-slate-400"
            style={{
              animation: "selectGlow 7s ease-in-out infinite",
            }}
          >
            <span>Select an option</span>

            <ChevronDown className="h-3 w-3" />
          </button>
        </div>

        <button
          type="button"
          className="group relative flex h-9 w-full items-center justify-center gap-1.5 overflow-hidden rounded-md bg-[#16a34a] text-[8px] font-bold text-white"
          style={{
            animation: "buttonPulse 3s ease-in-out infinite",
          }}
        >
          <span
            className="absolute inset-y-0 -left-[60%] w-[35%] skew-x-[-20deg] bg-white/20"
            style={{
              animation: "buttonShine 4s ease-in-out infinite",
            }}
          />

          <span className="relative">Continue</span>

          <ArrowRight className="relative h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
        </button>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-[6px] text-slate-400">
            <LockKeyhole className="h-2 w-2 text-emerald-500" />
            Information is secure
          </div>

          <TypingDots />
        </div>
      </div>
    </div>
  );
}

function AnimatedInput({
  label,
  placeholder,
  animation,
  showCursor = false,
}) {
  return (
    <div
      style={{
        animation: "fieldReveal 0.55s ease-out 1.2s both",
      }}
    >
      <label className="mb-1 block text-[7.5px] font-bold text-slate-700">
        {label}
      </label>

      <div
        className="relative flex h-8 items-center rounded-md border border-slate-200 bg-slate-50 px-2"
        style={{
          animation: `${animation} 7s ease-in-out infinite`,
        }}
      >
        <span className="text-[7.5px] text-slate-400">{placeholder}</span>

        {showCursor && (
          <span
            className="ml-0.5 h-3 w-[1px] bg-emerald-500"
            style={{
              animation: "cursorBlink 0.8s steps(1) infinite",
            }}
          />
        )}
      </div>
    </div>
  );
}

function TypingDots() {
  return (
    <div className="flex items-center gap-0.5 rounded-full bg-slate-100 px-2 py-1">
      {[0, 1, 2].map((item) => (
        <span
          key={item}
          className="h-1 w-1 rounded-full bg-slate-400"
          style={{
            animation: "typingDot 1.2s ease-in-out infinite",
            animationDelay: `${item * 0.15}s`,
          }}
        />
      ))}
    </div>
  );
}

function SuccessToast() {
  return (
    <div
      className="absolute bottom-3 left-1/2 z-30 flex w-[88%] items-center gap-2 rounded-lg border border-emerald-100 bg-white/95 px-2.5 py-2 shadow-[0_10px_25px_rgba(15,23,42,0.13)] backdrop-blur-md"
      style={{
        animation: "successToast 7s ease-in-out 3.2s infinite",
      }}
    >
      <span
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100"
        style={{
          animation: "checkPop 7s ease-in-out 3.2s infinite",
        }}
      >
        <Check className="h-3.5 w-3.5 text-emerald-600" />
      </span>

      <div>
        <p className="text-[7.5px] font-bold text-slate-700">
          Information saved
        </p>

        <p className="text-[6px] text-slate-400">
          Continue to the next step
        </p>
      </div>
    </div>
  );
}

function FeaturesSection() {
  return (
    <div className="relative z-20 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2">
      {features.map((feature, index) => {
        const Icon = feature.icon;

        return (
          <div
            key={feature.title}
            className={feature.position}
            style={{
              animation: `featureEntry 0.7s ease-out ${
                0.45 + index * 0.13
              }s both`,
            }}
          >
            <div
              className="group rounded-2xl border border-white/90 bg-white/90 p-4 shadow-[0_15px_40px_rgba(15,23,42,0.09)] backdrop-blur-xl transition-all duration-300 hover:border-emerald-200 hover:shadow-[0_20px_50px_rgba(16,185,129,0.14)]"
              style={{
                animation: `${feature.animation} 5.5s ease-in-out ${
                  index * 0.45
                }s infinite`,
              }}
            >
              <div className="flex items-center gap-3">
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-50 to-cyan-50 text-emerald-600 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <Icon className="h-5 w-5" />

                  <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-400" />
                </div>

                <div>
                  <h3 className="text-sm font-extrabold text-[#14204b]">
                    {feature.title}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}


function WhatsAppFormJourney() {
  const sectionRef = useRef(null);
  const [isJourneyVisible, setIsJourneyVisible] = useState(false);

  const steps = [
    {
      titleLines: ["Form Opens in", "WhatsApp"],
      descriptionLines: [
        "A customer taps the Flow button",
        "and opens the form from the chat",
      ],
      screen: "chat",
      image: sitePath("/assets/images/form1.webp"),
    },
    {
      titleLines: ["Information Is Collected", "Step by Step"],
      descriptionLines: [
        "Text, selections, dates, preferences",
        "and more across multiple screens",
      ],
      screen: "details",
      image: sitePath("/assets/images/form2.webp"),
      overlayImage: sitePath("/assets/images/form5.webp"),
    },
    {
      titleLines: ["Each Response Shapes", "the Next Step"],
      descriptionLines: [
        "Show the next screen or option",
        "based on the customer's selection",
      ],
      screen: "select",
      image: sitePath("/assets/images/form3.webp"),
    },
    {
      titleLines: ["Submission Continues", "the Journey"],
      descriptionLines: [
        "Show a confirmation or start",
        "the next configured action",
      ],
      screen: "confirm",
      image: sitePath("/assets/images/form4.webp"),
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsJourneyVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.22,
        rootMargin: "0px 0px -12% 0px",
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28 xl:px-20"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -left-44 top-20 h-[430px] w-[430px] rounded-full bg-emerald-100/45 blur-[110px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[460px] w-[460px] rounded-full bg-sky-100/70 blur-[120px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-50/70 blur-[90px]" />

      <div className="relative z-10 mx-auto max-w-[1380px]">
        {/* Heading */}
        <div
          className="mx-auto max-w-[1200px] text-center"
          style={{
            animation:
              "businessApiHeadingReveal 0.9s cubic-bezier(0.16,1,0.3,1) both",
          }}
        >
          <h2 className="mx-auto max-w-[1120px] text-center text-[clamp(2.05rem,5.5vw,4.5rem)] font-extrabold leading-[1.1] tracking-tight text-[#111827]">
            How Form Filling Works Inside{" "}
            <span className="text-green-600">WhatsApp</span>
          </h2>

          <p className="mx-auto mt-6 max-w-[1120px] text-center !text-[1.12rem] leading-[1.7] text-[#5B667A] xl:!text-[1.2rem] max-md:!text-[1rem]">
            Customers complete and submit their information in multi-step
            forms inside WhatsApp without opening external pages.
          </p>
        </div>

        {/* Steps with phone-screen previews */}
        <div className="relative mt-16 lg:mt-20">
          <div className="relative z-10 grid gap-12 md:grid-cols-2 md:gap-x-10 md:gap-y-14 lg:grid-cols-4 lg:gap-x-10 xl:gap-x-16">
            {steps.map((step, index) => (
              <div key={step.titleLines.join(" ")} className="relative">
                <div
                  className="flex flex-col items-center text-center"
                  style={{
                    opacity: isJourneyVisible ? undefined : 0,
                    animation: isJourneyVisible
                      ? `journeyStepReveal 0.8s cubic-bezier(0.16,1,0.3,1) ${
                          index * 0.72
                        }s both`
                      : "none",
                  }}
                >
                  {/* Step number */}
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-600 text-sm font-extrabold text-white shadow-[0_10px_22px_rgba(22,163,74,0.3)]">
                    {index + 1}
                  </div>

                  <h3 className="mt-4 min-h-[2.9rem] w-full max-w-[290px] !text-[clamp(1.12rem,1.45vw,1.46rem)] font-extrabold leading-[1.18] text-[#14204b]">
                    {step.titleLines.map((line) => (
                      <span key={line} className="block whitespace-nowrap">
                        {line}
                      </span>
                    ))}
                  </h3>

                  <p className="mt-1 min-h-[3.1rem] max-w-[290px] !text-[0.98rem] font-medium leading-[1.55] text-slate-500">
                    {step.descriptionLines.map((line) => (
                      <span key={line} className="block whitespace-nowrap">
                        {line}
                      </span>
                    ))}
                  </p>

                  {/* Phone-sized card */}
                  <div className="group relative mt-6 flex h-[378px] w-full max-w-[230px] items-start justify-center overflow-visible transition-transform duration-500 group-hover:-translate-y-1.5">
                    <img
                      src={step.image}
                      alt={step.titleLines.join(" ")}
                      className="h-full w-auto rounded-[26px] object-contain drop-shadow-[0_20px_48px_rgba(15,23,42,0.16)]"
                      loading="lazy"
                    />
                    {step.overlayImage && (
                      <img
                        src={step.overlayImage}
                        alt=""
                        className="absolute -bottom-12 right-[-38px]  h-[46%] w-38 rounded-[12px] object-contain drop-shadow-[0_16px_36px_rgba(15,23,42,0.18)]"
                        loading="lazy"
                      />
                    )}
                  </div>
                </div>

                {/* Desktop connector arrow */}
                {index < steps.length - 1 && (
                  <div
                    className="pointer-events-none absolute right-[-24px] top-[190px] hidden text-green-500 lg:flex lg:items-center"
                    style={{
                      opacity: isJourneyVisible ? undefined : 0,
                      animation: isJourneyVisible
                        ? `journeyArrowReveal 0.45s ease-out ${
                            index * 0.72 + 0.48
                          }s both`
                        : "none",
                    }}
                  >
                    <ArrowRight
                      className="h-6 w-6"
                      strokeWidth={2.4}
                      style={{
                        animation:
                          "journeyArrowPulse 1.8s ease-in-out infinite",
                      }}
                    />
                  </div>
                )}

                {/* Mobile/tablet connector */}
                {index < steps.length - 1 && (
                  <div
                    className="mx-auto mt-6 flex w-fit items-center gap-2 text-green-500 md:hidden"
                    style={{
                      opacity: isJourneyVisible ? undefined : 0,
                      animation: isJourneyVisible
                        ? `journeyArrowReveal 0.45s ease-out ${
                            index * 0.72 + 0.48
                          }s both`
                        : "none",
                    }}
                  >
                    <span className="h-px w-12 bg-green-200" />
                    <ArrowRight
                      className="h-5 w-5"
                      style={{
                        animation:
                          "journeyArrowPulseDown 1.8s ease-in-out infinite",
                      }}
                    />
                    <span className="h-px w-12 bg-green-200" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FormJourneyPhoneHeader({ step }) {
  return (
    <div className="shrink-0 bg-[#075e54] px-2.5 pb-2 pt-1.5 text-white">
      <div className="mb-1.5 flex items-center justify-between px-0.5 text-[6.5px] font-semibold">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <Signal className="h-2 w-2" />
          <Wifi className="h-2 w-2" />
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <span className="text-[13px] font-medium leading-none text-white">
          ‹
        </span>

        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[9px] font-black text-[#075e54]">
          VB
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <p className="truncate text-[8px] font-bold">Vertex Bank</p>
            <span className="flex h-2.5 w-2.5 items-center justify-center rounded-full bg-emerald-400">
              <Check className="h-[6px] w-[6px] stroke-[4] text-white" />
            </span>
          </div>
          <p className="text-[6px] leading-tight text-white/70">
            {step === "chat" ? "" : `Personal Loan Application`}
          </p>
        </div>

        <MoreVertical className="h-2.5 w-2.5" />
      </div>
    </div>
  );
}

function FormJourneyProgress({ fraction }) {
  return (
    <div className="mt-1.5 h-[3px] overflow-hidden rounded-full bg-slate-100">
      <div
        className="h-full rounded-full bg-green-600"
        style={{ width: `${fraction}%` }}
      />
    </div>
  );
}

function FormJourneyField({ label, value, placeholder }) {
  return (
    <div>
      <label className="mb-0.5 block text-[6.5px] font-bold text-slate-600">
        {label}
      </label>
      <div className="flex h-6 items-center rounded-[5px] border border-slate-200 bg-slate-50 px-1.5 text-[6.5px] text-slate-500">
        {value || (
          <span className="text-slate-400">{placeholder}</span>
        )}
      </div>
    </div>
  );
}

function FormJourneyScreen({ screen }) {
  if (screen === "chat") {
    return (
      <div className="flex h-[300px] flex-col bg-[#e9efed]">
        <FormJourneyPhoneHeader step={screen} />

        <div className="flex-1 px-2 py-2.5">
          <div className="rounded-lg rounded-tl-sm bg-white px-2 py-1.5 shadow-[0_2px_6px_rgba(15,23,42,0.08)]">
            <p className="text-[7px] font-bold text-slate-800">
              Hi Rohan! 👋
            </p>
            <p className="mt-0.5 text-[6.5px] leading-[1.5] text-slate-600">
              Apply for a Personal Loan in just a few simple steps.
            </p>

            <div className="mt-1.5 space-y-0.5">
              {["Quick application", "Minimal paperwork", "Instant updates"].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center gap-1 text-[6px] text-slate-500"
                  >
                    <Check className="h-2 w-2 text-green-600" />
                    {item}
                  </div>
                ),
              )}
            </div>

            <p className="mt-1.5 text-[6px] text-slate-500">
              Ready to get started?
            </p>

            <div className="mt-1 text-right text-[5px] text-slate-400">
              11:42 AM
            </div>
          </div>

          <button
            type="button"
            className="mt-2 flex h-6 w-full items-center justify-center rounded-md bg-green-600 text-[6.5px] font-bold text-white"
          >
            Apply Now
          </button>
        </div>
      </div>
    );
  }

  if (screen === "details") {
    return (
      <div className="flex h-[300px] flex-col bg-white">
        <FormJourneyPhoneHeader step={screen} />

        <div className="px-2.5 pt-2">
          <p className="text-[6px] font-semibold text-slate-400">
            Step 1 of 4
          </p>
          <FormJourneyProgress fraction={25} />
        </div>

        <div className="flex-1 space-y-2 px-2.5 py-2.5">
          <FormJourneyField label="Full Name" value="Rohan Mehta" />
          <FormJourneyField label="Mobile Number" value="+91 98765 43210" />
          <FormJourneyField
            label="Email Address"
            placeholder="rohan.mehta@email.com"
          />
        </div>

        <div className="px-2.5 pb-2.5">
          <button
            type="button"
            className="flex h-6 w-full items-center justify-center rounded-md bg-green-600 text-[6.5px] font-bold text-white"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  if (screen === "select") {
    const options = [
      "Personal Loan",
      "Home Loan",
      "Car Loan",
      "Education Loan",
    ];

    return (
      <div className="flex h-[300px] flex-col bg-white">
        <FormJourneyPhoneHeader step={screen} />

        <div className="px-2.5 pt-2">
          <p className="text-[6px] font-semibold text-slate-400">
            Step 2 of 4
          </p>
          <FormJourneyProgress fraction={50} />
        </div>

        <div className="flex-1 px-2.5 py-2.5">
          <p className="text-[6.5px] font-bold text-slate-700">
            Select Loan Type
          </p>
          <p className="mt-0.5 text-[6px] text-slate-400">
            Choose the loan you want to apply for
          </p>

          <div className="mt-2 space-y-1.5">
            {options.map((option, index) => (
              <label
                key={option}
                className="flex items-center gap-1.5 text-[6.5px] text-slate-600"
              >
                <span
                  className={`flex h-2.5 w-2.5 items-center justify-center rounded-full border ${
                    index === 0
                      ? "border-green-600"
                      : "border-slate-300"
                  }`}
                >
                  {index === 0 && (
                    <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
                  )}
                </span>
                {option}
              </label>
            ))}
          </div>
        </div>

        <div className="px-2.5 pb-2.5">
          <button
            type="button"
            className="flex h-6 w-full items-center justify-center rounded-md bg-green-600 text-[6.5px] font-bold text-white"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-[300px] flex-col bg-white">
      <FormJourneyPhoneHeader step={screen} />

      <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50">
          <Check className="h-5 w-5 text-green-600" strokeWidth={3} />
        </div>

        <p className="mt-2.5 text-[7px] font-extrabold text-slate-800">
          Application Submitted!
        </p>

        <p className="mt-1 text-[6px] leading-[1.5] text-slate-500">
          Thank you, Rohan. Your application has been received successfully.
          Our team will review your details and get back to you shortly.
        </p>

        <button
          type="button"
          className="mt-3 flex h-6 w-full items-center justify-center rounded-md border border-slate-200 text-[6.5px] font-bold text-slate-600"
        >
          Track Application
        </button>
      </div>
    </div>
  );
}


function WhatsAppExperienceStack() {
  const sectionRef = useRef(null);
  const [isSpread, setIsSpread] = useState(false);

  const experienceCards = [
    {
      title: "Choose Your Form Use Case",
      description:
        "Start with booking, lead capture, registration, feedback, service request, or a custom form.",
      icon: ClipboardCheck,
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=85",
      tone: "sky",
    },
    {
      title: "Build Screens with Drag and Drop",
      description:
        "Add text fields, dropdowns, dates, selections, buttons, and multiple screens without manually building each component.",
      icon: FileText,
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85",
      tone: "emerald",
    },
    {
      title: "Connect Logic, Data, and Actions",
      description:
        "Define the next screen, add conditions, map form fields, and connect CRM, APIs, workflows, or team routing.",
      icon: Workflow,
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=85",
      tone: "sky",
    },
    {
      title: "Test, Publish, and Send",
      description:
        "Preview every path, test the form, publish the Flow, and launch it through a supported WhatsApp message or template.",
      icon: Zap,
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85",
      tone: "emerald",
    },
  ];

  const topFlowNodes = [
    {
      number: "1",
      title: "Choose Use Case",
      description: "Booking, lead capture, registration, feedback, or service request.",
      icon: ClipboardCheck,
      tone: "sky",
    },
    {
      number: "2",
      title: "Build Screens",
      description: "Add fields, dropdowns, dates, selections, and buttons.",
      icon: FileText,
      tone: "green",
    },
  ];

  const branchFlowNodes = [
    {
      condition: "If lead capture",
      number: "2a",
      title: "Map Lead Data",
      description: "Send captured fields to CRM or sales routing.",
      icon: Database,
      tone: "sky",
    },
    {
      condition: "If service request",
      number: "2b",
      title: "Route Request",
      description: "Send issue details to support or operations.",
      icon: Workflow,
      tone: "green",
    },
  ];

  const finalFlowNodes = [
    {
      number: "3",
      title: "Connect Logic",
      description: "Define next screens, conditions, APIs, and actions.",
      icon: Workflow,
      tone: "green",
    },
    {
      number: "4",
      title: "Review & Test",
      description: "Preview paths, validate fields, and test submissions.",
      icon: Search,
      tone: "sky",
    },
    {
      number: "5",
      title: "Publish & Send",
      description: "Launch through WhatsApp message or template.",
      icon: Zap,
      tone: "green",
    },
  ];

  const flowBlocks = [
    { label: "Text Input", icon: FileText },
    { label: "Dropdown", icon: ChevronDown },
    { label: "Date", icon: CalendarDays },
    { label: "Radio", icon: Gauge },
    { label: "Checkbox", icon: CheckCircle2 },
    { label: "Condition", icon: Workflow },
    { label: "API", icon: Settings },
    { label: "Image", icon: FileText },
    { label: "Optin", icon: UserCheck },
    { label: "Rich Text", icon: FileText },
  ];

  const builderCanvasTopNodes = [
    {
      title: "Personal Details",
      description: "Collect customer information",
      icon: Users,
      tone: "sky",
    },
    {
      title: "Select Service",
      description: "Choose the service you need",
      icon: ClipboardCheck,
      tone: "green",
    },
  ];

  const builderCanvasBranchNodes = [
    {
      condition: "If service = Lead",
      title: "Lead Enquiry",
      description: "Lead related questions",
      icon: Database,
      tone: "sky",
    },
    {
      condition: "If service = Support",
      title: "Card Request",
      description: "Card related questions",
      icon: FileText,
      tone: "green",
    },
  ];

  const builderCanvasFinalNodes = [
    {
      title: "Choose Date & Time",
      description: "Pick your preferred slot",
      icon: CalendarDays,
      tone: "amber",
    },
    {
      title: "Review & Submit",
      description: "Review details and submit",
      icon: ClipboardCheck,
      tone: "sky",
    },
    {
      title: "Confirmation",
      description: "Submission successful",
      icon: CheckCircle2,
      tone: "green",
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsSpread(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.34,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#f7f8fb] px-5 pt-16 pb-16 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24 lg:pb-20 xl:px-16"
    >
      {/* Soft static background */}
      <div className="pointer-events-none absolute -left-44 top-10 h-[430px] w-[430px] rounded-full bg-sky-100/70 blur-[115px]" />
      <div className="pointer-events-none absolute -right-44 bottom-0 h-[460px] w-[460px] rounded-full bg-emerald-100/55 blur-[120px]" />
      <div className="pointer-events-none absolute left-1/2 top-[58%] h-[320px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 blur-[75px]" />

      <div className="relative z-10 mx-auto max-w-[1600px]">
        {/* Heading */}
        <div
          className="mx-auto max-w-[1200px] text-center"
          style={{
            animation:
              "businessApiHeadingReveal 0.9s cubic-bezier(0.16,1,0.3,1) both",
          }}
        >
          <h2 className="mx-auto max-w-[1120px] text-center text-[clamp(2.05rem,5.5vw,4.5rem)] font-extrabold leading-[1.1] tracking-tight text-[#111827]">
            Build and Launch WhatsApp Forms from{" "}
            <span className="text-green-600">One Visual Builder</span>
          </h2>

          <p className="mx-auto mt-3 max-w-[1120px] text-center !text-[1.05rem] leading-[1.55] text-[#5B667A] xl:!text-[1.12rem] max-md:!text-[1rem]">
            Drag fields and screens onto the canvas, connect each step, map
            submitted data, and publish the WhatsApp Flow.
          </p>
        </div>

        {/* Animated builder screen */}
        <div className="mt-8 grid items-center gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(300px,0.55fr)] xl:gap-10">
          <div className="relative w-full max-w-[980px] lg:justify-self-start">
            <div
              className="overflow-hidden rounded-[22px] border border-blue-100/90 bg-white shadow-[0_28px_80px_rgba(15,23,42,0.10)]"
              style={{
                opacity: isSpread ? undefined : 0,
                animation: isSpread
                  ? "flowNodeReveal 0.7s cubic-bezier(0.16,1,0.3,1) both"
                  : "none",
              }}
            >
              <div className="grid min-h-[500px] grid-cols-[190px_minmax(0,1fr)]">
                <aside className="border-r border-blue-100 bg-gradient-to-b from-white via-[#fbfdff] to-[#f3f8ff] px-4 py-4">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="!text-[1rem] font-extrabold text-[#0b2254]">
                      Flow Blocks
                    </h3>
                    <MoreVertical className="h-4 w-4 text-[#0b5ed7]/45" />
                  </div>

                  <div className="space-y-2.5">
                    {flowBlocks.map((block, index) => {
                      const Icon = block.icon;

                      return (
                        <div
                          key={block.label}
                          className="flow-neu-card flow-neu-card-blue flex h-9 items-center gap-2.5 px-2.5"
                          style={{
                            animation: isSpread
                              ? `flowNodeReveal 0.45s ease-out ${
                                  0.16 + index * 0.05
                                }s both`
                              : "none",
                            opacity: isSpread ? undefined : 0,
                          }}
                        >
                          <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-blue-100 bg-[#f8fbff] text-[#0b5ed7] shadow-[0_4px_10px_rgba(11,94,215,0.08)]">
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <span className="min-w-0 flex-1 truncate text-[12px] font-bold text-[#0b2254]">
                            {block.label}
                          </span>
                          <MoreVertical className="h-3.5 w-3.5 text-[#9bb6d8]" />
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-8 rounded-[10px] bg-gradient-to-r from-[#288cff] to-[#0b5ed7] px-3 py-2.5 text-center text-[10px] font-bold text-white shadow-[0_14px_26px_rgba(11,94,215,0.28)]">
                    Drag blocks to canvas
                  </div>
                </aside>

                <div className="relative bg-[#fafdff]">
                  <div className="relative z-10 flex h-12 items-center justify-between border-b border-blue-100 bg-white/95 px-6 shadow-[0_8px_18px_rgba(15,23,42,0.035)]">
                    <h3 className="!text-[1.08rem] font-extrabold text-[#0b2254]">
                      WhatsApp Flow Builder
                    </h3>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Undo"
                        className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-blue-100 bg-white text-[#288cff] shadow-[0_8px_18px_rgba(15,23,42,0.08)]"
                      >
                        <RefreshCw className="h-3.5 w-3.5 -scale-x-100" />
                      </button>
                      <button
                        type="button"
                        className="h-8 rounded-[10px] border border-blue-100 bg-white px-4 text-[11px] font-extrabold text-[#0b2254] shadow-[0_8px_18px_rgba(15,23,42,0.08)]"
                      >
                        100%
                      </button>
                    </div>
                  </div>

                  <div className="absolute inset-0 top-12 bg-[radial-gradient(#bfdbfe_1.15px,transparent_1.15px)] bg-[length:15px_15px] opacity-60" />

                  <div className="relative z-10 mx-auto flex max-w-[620px] flex-col items-center px-5 py-3">
                    <BuilderCanvasPill
                      label="WhatsApp Flow begins"
                      isActive={isSpread}
                      delay={0.2}
                    />

                    {builderCanvasTopNodes.map((node, index) => (
                      <div key={node.title} className="flex w-full flex-col items-center">
                        <FlowDiagramConnector
                          isActive={isSpread}
                          delay={0.35 + index * 0.32}
                          height="h-2.5"
                        />
                        <BuilderCanvasNode
                          node={node}
                          isActive={isSpread}
                          delay={0.46 + index * 0.32}
                          className="max-w-[330px]"
                        />
                      </div>
                    ))}

                    <div className="relative flex w-full flex-col items-center">
                      <FlowDiagramConnector isActive={isSpread} delay={1} height="h-2.5" />
                      <div
                        className="relative h-5 w-full max-w-[400px]"
                        style={{
                          opacity: isSpread ? undefined : 0,
                          animation: isSpread
                            ? "flowConnectorDrawX 0.45s ease-out 1.14s both"
                            : "none",
                        }}
                      >
                        <div className="absolute left-1/2 top-0 h-2.5 w-px -translate-x-1/2 bg-slate-300" />
                        <div className="absolute left-[24%] right-[24%] top-2.5 h-px bg-gradient-to-r from-sky-300 via-green-300 to-purple-300" />
                        <div className="absolute left-[24%] top-2.5 h-2.5 w-px bg-sky-300" />
                        <div className="absolute right-[24%] top-2.5 h-2.5 w-px bg-green-300" />
                      </div>

                      <div className="grid w-full gap-2.5 sm:grid-cols-2">
                        {builderCanvasBranchNodes.map((node, index) => (
                          <div key={node.title}>
                            <div
                              className={`mx-auto mb-0.5 w-fit rounded-full border px-2 py-0.5 text-[7.5px] font-extrabold ${
                                node.tone === "sky"
                                  ? "border-sky-200 bg-sky-50 text-sky-600"
                                  : "border-green-200 bg-green-50 text-green-700"
                              }`}
                              style={{
                                opacity: isSpread ? undefined : 0,
                                animation: isSpread
                                  ? `flowNodeReveal 0.45s ease-out ${
                                      1.25 + index * 0.12
                                    }s both`
                                  : "none",
                              }}
                            >
                              {node.condition}
                            </div>
                            <BuilderCanvasNode
                              node={node}
                              isActive={isSpread}
                              delay={1.38 + index * 0.12}
                              className="max-w-none"
                            />
                          </div>
                        ))}
                      </div>

                      <div
                        className="relative h-5 w-full max-w-[400px]"
                        style={{
                          opacity: isSpread ? undefined : 0,
                          animation: isSpread
                            ? "flowConnectorDrawX 0.45s ease-out 1.75s both"
                            : "none",
                        }}
                      >
                        <div className="absolute left-[24%] top-0 h-2.5 w-px bg-sky-300" />
                        <div className="absolute right-[24%] top-0 h-2.5 w-px bg-green-300" />
                        <div className="absolute left-[24%] right-[24%] top-2.5 h-px bg-gradient-to-r from-sky-300 via-green-300 to-purple-300" />
                        <div className="absolute left-1/2 top-2.5 h-2.5 w-px -translate-x-1/2 bg-slate-300" />
                      </div>
                    </div>

                    {builderCanvasFinalNodes.map((node, index) => (
                      <div key={node.title} className="flex w-full flex-col items-center">
                        {index > 0 && (
                          <FlowDiagramConnector
                            isActive={isSpread}
                            delay={2.15 + index * 0.28}
                            height="h-2.5"
                          />
                        )}
                        <BuilderCanvasNode
                          node={node}
                          isActive={isSpread}
                          delay={2 + index * 0.28}
                          className="max-w-[330px]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="relative mx-auto flex min-h-[420px] w-full max-w-[400px] items-center justify-center lg:justify-self-end"
            style={{
              opacity: isSpread ? undefined : 0,
              animation: isSpread
                ? "flowNodeReveal 0.9s cubic-bezier(0.16,1,0.3,1) 1.8s both"
                : "none",
            }}
          >
            <div className="pointer-events-none absolute left-4 top-8 h-24 w-24 rounded-full bg-green-200/55 blur-[42px]" />
            <div className="pointer-events-none absolute bottom-10 right-4 h-32 w-32 rounded-full bg-sky-200/60 blur-[52px]" />

            <div
              className="relative"
              style={{
                animation: isSpread
                  ? "phoneFloat 5.2s ease-in-out 2.2s infinite"
                  : "none",
              }}
            >
              <img
                src={sitePath("/assets/images/formcanva.webp")}
                alt="WhatsApp form preview"
                className="block h-auto w-[450px] -translate-x-4 object-contain drop-shadow-[0_28px_70px_rgba(15,23,42,0.2)] sm:w-[520px] lg:w-[505px] xl:w-[570px]"
                loading="lazy"
              />

              <div className="hidden absolute -left-12 top-20 rounded-[14px] border border-white bg-white/90 px-3 py-2 shadow-[0_16px_36px_rgba(15,23,42,0.1)] backdrop-blur">
                <p className="text-[9px] font-extrabold text-slate-400">
                  Step 2
                </p>
                <p className="mt-0.5 text-[11px] font-extrabold text-[#14204b]">
                  Logic connected
                </p>
              </div>

              <div className="hidden absolute -right-10 bottom-28 z-20 rounded-[14px] border border-white bg-white/90 px-3 py-2 shadow-[0_16px_36px_rgba(15,23,42,0.1)] backdrop-blur">
                <p className="text-[9px] font-extrabold text-green-600">
                  Ready
                </p>
                <p className="mt-0.5 text-[11px] font-extrabold text-[#14204b]">
                  Publish Flow
                </p>
              </div>

              <div className="phone-sharp hidden relative w-[220px] overflow-hidden rounded-[30px] border-[6px] border-[#17181d] bg-[#17181d] shadow-[0_28px_70px_rgba(15,23,42,0.2)] sm:w-[245px]">
                <div className="pointer-events-none absolute left-1/2 top-[7px] z-20 h-[16px] w-[76px] -translate-x-1/2 rounded-full bg-[#101115]" />
                <FormJourneyScreen screen="select" />
              </div>
            </div>
          </div>
        </div>

        <div className="hidden">
          <div className="flex w-full items-stretch justify-center gap-2">
            {experienceCards.map((card, index) => {
              const Icon = card.icon;
              const isSky = card.tone === "sky";

              // Each card is translated back toward the centre before the
              // section enters the viewport. Once triggered, transform becomes
              // zero and the four cards settle into one straight row.
              const stackCenter = (experienceCards.length - 1) / 2;
              const stackShift = (stackCenter - index) * 260;
              const stackRotation = (index - stackCenter) * 2.2;

              return (
                <article
                  key={card.title}
                  className="experience-stack-card relative w-[260px] shrink-0"
                  style={{
                    opacity: isSpread ? 1 : 0.96,
                    filter: isSpread ? "blur(0px)" : "blur(1.5px)",
                    transform: isSpread
                      ? "translate3d(0, 0, 0) rotate(0deg) scale(1)"
                      : `translate3d(${stackShift}px, ${
                          Math.abs(index - stackCenter) * 4
                        }px, 0) rotate(${stackRotation}deg) scale(0.94)`,
                    transitionDelay: `${index * 115}ms`,
                    zIndex: isSpread ? 20 + index : 30 + index,
                  }}
                >
                  {/* Step number */}
                  <div className="absolute -left-2 -top-2 z-30 flex h-9 w-9 items-center justify-center rounded-xl border border-white bg-[#14204b] text-[11px] font-extrabold text-white shadow-[0_10px_24px_rgba(20,32,75,0.24)]">
                    0{index + 1}
                  </div>

                  <div className="experience-stack-card-inner group h-full overflow-hidden rounded-[24px] border border-white/90 bg-white p-3 shadow-[0_22px_58px_rgba(15,23,42,0.11)]">
                    {/* Static image area */}
                    <div className="relative h-[132px] overflow-hidden rounded-[18px] bg-slate-100">
                      <img
                        src={card.image}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover opacity-[0.28]"
                      />

                      <div
                        className={`absolute inset-0 ${
                          isSky
                            ? "bg-gradient-to-br from-sky-50/90 via-white/68 to-cyan-50/90"
                            : "bg-gradient-to-br from-emerald-50/90 via-white/68 to-sky-50/90"
                        }`}
                      />

                      {/* Static icon badge—no rotating rings */}
                      <div className="absolute left-1/2 top-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[22px] border border-white bg-white shadow-[0_15px_38px_rgba(15,23,42,0.13)]">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                            isSky
                              ? "bg-sky-50 text-sky-500"
                              : "bg-emerald-50 text-emerald-500"
                          }`}
                        >
                          <Icon className="h-6 w-6" />
                        </div>
                      </div>
                    </div>

                    <div className="px-1.5 pb-3 pt-5 text-center">
                      <h3 className="text-[14px] font-extrabold leading-5 text-[#14204b]">
                        {card.title}
                      </h3>

                      <p className="mt-2 text-[10px] font-medium leading-[1.55] text-slate-500">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Visible only before the cards separate */}
          <div
            className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-[10px] font-bold tracking-[0.08em] text-slate-500 shadow-lg transition-all duration-500"
            style={{
              opacity: isSpread ? 0 : 1,
              transform: isSpread
                ? "translate(-50%, 10px)"
                : "translate(-50%, 0)",
            }}
          >
            SCROLL TO UNFOLD
          </div>
        </div>

      </div>
    </section>
  );
}


function FlowDiagramConnector({ isActive, delay = 0, height = "h-6" }) {
  return (
    <div
      className={`relative ${height} w-px origin-top bg-gradient-to-b from-green-300 to-sky-300`}
      style={{
        opacity: isActive ? undefined : 0,
        animation: isActive
          ? `flowConnectorDraw 0.34s ease-out ${delay}s both`
          : "none",
      }}
    >
      <ArrowRight
        className="absolute bottom-[-6px] left-1/2 h-4 w-4 -translate-x-1/2 rotate-90 text-green-500"
        strokeWidth={2.4}
        style={{
          animation: isActive ? "flowArrowDrop 1.8s ease-in-out infinite" : "none",
        }}
      />
    </div>
  );
}

function BuilderCanvasPill({ label, isActive, delay = 0 }) {
  return (
    <div
      className="flex h-8 w-full max-w-[250px] items-center justify-center gap-2 rounded-[14px] border border-green-200 bg-green-50/95 px-4 text-green-700 shadow-[0_12px_24px_rgba(34,197,94,0.12)]"
      style={{
        opacity: isActive ? undefined : 0,
        animation: isActive
          ? `flowNodeReveal 0.5s cubic-bezier(0.16,1,0.3,1) ${delay}s both`
          : "none",
      }}
    >
      <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-green-500 bg-white text-green-600">
        <Check className="h-3 w-3" strokeWidth={3} />
      </span>
      <span className="truncate text-[11.5px] font-extrabold leading-none">
        {label}
      </span>
    </div>
  );
}

function BuilderCanvasNode({ node, isActive, delay = 0, className = "" }) {
  const Icon = node.icon;
  const toneStyles = {
    sky: {
      cardClass: "flow-neu-card-blue",
      iconBg: "bg-blue-50",
      iconText: "text-[#288cff]",
    },
    green: {
      cardClass: "flow-neu-card-green",
      iconBg: "bg-green-50",
      iconText: "text-green-600",
    },
    amber: {
      cardClass: "flow-neu-card-amber",
      iconBg: "bg-amber-50",
      iconText: "text-amber-600",
    },
  };
  const tone = toneStyles[node.tone] || toneStyles.sky;

  return (
    <article
      className={`relative w-full ${className}`}
      style={{
        opacity: isActive ? undefined : 0,
        animation: isActive
          ? `flowNodeReveal 0.52s cubic-bezier(0.16,1,0.3,1) ${delay}s both`
          : "none",
      }}
    >
      <div className={`flow-neu-card ${tone.cardClass} relative min-h-[58px] px-3.5 py-2.5`}>
        <div className="flex h-full items-center gap-3">
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] ${tone.iconBg} ${tone.iconText} shadow-[inset_0_0_0_1px_rgba(255,255,255,0.75),0_8px_18px_rgba(15,23,42,0.08)]`}
          >
            <Icon className="h-[18px] w-[18px]" />
          </span>

          <div className="min-w-0 flex-1">
            <h3 className="truncate !text-[0.9rem] font-extrabold leading-none text-[#0b2254]">
              {node.title}
            </h3>
            <p className="mt-1 truncate !text-[0.72rem] font-medium leading-none text-[#30466a]">
              {node.description}
            </p>
          </div>

          <MoreVertical className="h-4 w-4 shrink-0 text-[#9bb6d8]" />
        </div>
      </div>
    </article>
  );
}

function BuilderFlowNode({ node, isActive, delay = 0, className = "" }) {
  const Icon = node.icon;
  const isSky = node.tone === "sky";

  return (
    <article
      className={`relative w-full max-w-[430px] ${className}`}
      style={{
        opacity: isActive ? undefined : 0,
        animation: isActive
          ? `flowNodeReveal 0.72s cubic-bezier(0.16,1,0.3,1) ${delay}s both, flowNodeGlow 3.4s ease-in-out ${
              delay + 0.58
            }s infinite`
          : "none",
      }}
    >
      <div
        className="relative overflow-hidden rounded-[10px] bg-white px-2.5 pb-2 pt-3"
        style={{
          border: `1.5px solid ${isSky ? "#0ea5e9" : "#22c55e"}`,
          boxShadow: isSky
            ? "0 10px 24px rgba(14,165,233,0.12)"
            : "0 10px 24px rgba(34,197,94,0.12)",
        }}
      >
        <div className="flex items-start gap-2 pl-1">
          <div
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
              isSky ? "bg-sky-50 text-sky-500" : "bg-green-50 text-green-600"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
          </div>

          <div className="min-w-0 flex-1 pt-1.5">
            <div className="flex min-w-0 items-center">
              <h3 className="truncate !text-[1.04rem] font-extrabold leading-none text-[#14204b]">
                {node.title}
              </h3>
            </div>

            <p className="mt-[-1px] truncate !text-[0.86rem] font-medium leading-[1.18] text-slate-500">
              {node.description}
            </p>
          </div>

          <MoreVertical className="mt-1 h-4 w-4 shrink-0 text-slate-300" />
        </div>
      </div>
    </article>
  );
}


function IndustriesSection() {
  const industries = [
    {
      title: "Banking & Finance",
      description:
        "Collect KYC details, loan enquiries, callbacks, and service requests.",
      image: sitePath("/assets/images/formtemplates1.webp"),
      cta: "Create Finance Form",
    },
    {
      title: "Healthcare",
      description:
        "Capture patient details, appointment choices, symptoms, and visit requests.",
      image: sitePath("/assets/images/formtemplate2.webp"),
      cta: "Create Healthcare Form",
    },
    {
      title: "E-Commerce & Retail",
      description:
        "Take orders, COD confirmations, exchanges, and delivery notes.",
      image: sitePath("/assets/images/formtemplate3.webp"),
      cta: "Create Retail Form",
    },
    {
      title: "Travel & Hospitality",
      description:
        "Collect bookings, guest preferences, dates, and itineraries.",
      image: sitePath("/assets/images/formtemplate4.webp"),
      cta: "Create Travel Form",
    },
    {
      title: "Education & EdTech",
      description:
        "Gather admissions, counselling, courses, and student details.",
      image: sitePath("/assets/images/formtemplate5.webp"),
      cta: "Create Education Form",
    },
    {
      title: "Real Estate",
      description:
        "Capture budget, location preferences, property type, and site-visit interest.",
      image: sitePath("/assets/images/formtemplate6.webp"),
      cta: "Create Property Form",
    },
    {
      title: "Government & Citizen Service",
      description:
        "Collect applications, citizen requests, appointments, and service inputs.",
      image: sitePath("/assets/images/formtemplate7.webp"),
      cta: "Create Citizen Form",
    },
    {
      title: "Events & Community",
      description:
        "Manage registrations, RSVPs, attendee preferences, and follow-ups.",
      image: sitePath("/assets/images/formtemplate8.webp"),
      cta: "Create Event Form",
    },
  ];

  const renderIndustryCard = (industry, index) => {
    return (
      <article
        key={industry.title}
        className="industry-card-shell group flex flex-col overflow-hidden rounded-lg border border-[#e2e4ec] bg-white shadow-[0_12px_34px_rgba(15,23,42,0.05)]"
        style={{
          animation:
            "businessApiHeadingReveal 0.7s cubic-bezier(0.16,1,0.3,1) both",
          animationDelay: `${index * 0.06}s`,
        }}
      >
        <div className="relative -mb-px aspect-[1.7/1] w-full shrink-0 overflow-hidden bg-slate-100">
          <img
            src={industry.image}
            alt={`${industry.title} WhatsApp form template`}
            className={`absolute inset-0 block h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.045] ${["Healthcare", "E-Commerce & Retail", "Travel & Hospitality", "Real Estate", "Government & Citizen Service"].includes(industry.title) ? "scale-[1.06]" : ""}`}
            loading="lazy"
          />
        </div>

        <div className={`industry-template-content relative z-10 flex flex-1 flex-col items-center overflow-hidden bg-white py-4 text-center ${industry.title === "Government & Citizen Service" ? "px-2" : "px-5"}`}>
          <h3
            className={`industry-template-title m-0 max-w-full font-extrabold text-[#111827] ${industry.title === "Government & Citizen Service" ? "industry-template-title-no-ellipsis" : ""}`}
          >
            {industry.title}
          </h3>

          <p
            className="industry-template-description max-w-full overflow-hidden font-semibold text-[#4b5b73]"
          >
            {industry.description}
          </p>

          <a
            href={sitePath("/contact-sales")}
            className={`industry-template-button roll-btn group inline-flex items-center justify-center overflow-hidden rounded-[8px] bg-[#16A34A] px-3 font-extrabold text-white shadow-[0_12px_28px_rgba(22,163,74,0.2)] transition-all duration-300 hover:-translate-y-0.5 ${["Healthcare", "Education & EdTech"].includes(industry.title) ? "industry-template-button-wide" : ""}`}
          >
            <span className="roll-content">
              <span className="roll-content-main whitespace-nowrap">{industry.cta}</span>
              <span className="roll-content-hover whitespace-nowrap">{industry.cta}</span>
            </span>
          </a>

          <a
            href={sitePath("/contact")}
            className="industry-template-demo roll-btn group inline-flex items-center justify-center gap-1 overflow-hidden rounded-[8px] border border-[#d6d9e6] bg-white px-4 font-extrabold text-[#111827] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#059669]"
          >
            <span className="roll-content">
              <span className="roll-content-main"><span>Demo</span><ArrowUpRight className="h-3 w-3" strokeWidth={2.5} /></span>
              <span className="roll-content-hover"><span>Demo</span><ArrowUpRight className="h-3 w-3" strokeWidth={2.5} /></span>
            </span>
          </a>
        </div>
      </article>
    );
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#f7f8fb] px-5 pb-16 pt-8 sm:px-8 lg:px-12 lg:pb-20 lg:pt-10 xl:px-16">
      <div className="relative z-10 mx-auto max-w-[1320px]">
        <div
          className="mx-auto max-w-[900px] text-center"
          style={{
            animation:
              "businessApiHeadingReveal 0.9s cubic-bezier(0.16,1,0.3,1) both",
          }}
        >
          <h2 className="mx-auto text-center text-[clamp(2rem,4.2vw,3rem)] font-black leading-[1.1] text-[#22106a]">
            Choose from our ready to use <span className="text-[#16A34A]">templates</span>
          </h2>

          <p className="mx-auto mt-2 max-w-[620px] text-center !text-[1rem] font-semibold leading-[1.7] text-[#7b7c88] max-md:!text-[0.95rem]">
            Create your form in a single-click from our curated templates
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-y-5 gap-x-4 sm:grid-cols-2 lg:mt-7 lg:grid-cols-4 xl:gap-x-5 xl:gap-y-6">
          {industries.map((industry, index) =>
            renderIndustryCard(industry, index),
          )}
        </div>
      </div>
    </section>
  );
}


function WhatsAppGlyph({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.317.652 4.482 1.782 6.325L4 29l7.86-1.744A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm6.98 16.545c-.29.816-1.44 1.5-2.36 1.694-.63.132-1.452.238-4.22-.907-3.542-1.467-5.822-5.062-5.998-5.298-.17-.235-1.437-1.914-1.437-3.652 0-1.737.902-2.593 1.223-2.95.29-.322.71-.47 1.114-.47.135 0 .256.007.365.012.32.014.482.033.694.54.29.688.984 2.425 1.07 2.602.086.177.144.383.028.618-.11.235-.166.383-.328.588-.164.206-.343.46-.49.617-.163.176-.334.368-.145.7.19.333.845 1.396 1.815 2.264 1.248 1.113 2.3 1.457 2.633 1.622.333.166.526.14.72-.084.194-.223.83-.968 1.05-1.3.222-.334.446-.28.75-.167.306.111 1.94.913 2.273 1.08.334.166.556.25.638.39.084.14.084.812-.207 1.626Z" />
    </svg>
  );
}

function FormDataDashboardSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const formMessages = [
    {
      name: "Rahul Sharma",
      note: "Service Enquiry",
      time: "11:45 AM",
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
    },
    {
      name: "Priya Patel",
      note: "Book Appointment",
      time: "11:43 AM",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
    },
    {
      name: "Amit Verma",
      note: "Quote Request",
      time: "11:41 AM",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
    },
    {
      name: "Neha Singh",
      note: "Product Information",
      time: "11:40 AM",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
    },
    {
      name: "Vikram Rao",
      note: "Support Request",
      time: "11:38 AM",
      avatar:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80",
    },
    {
      name: "Ananya Mehta",
      note: "Admission Query",
      time: "11:36 AM",
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
    },
    {
      name: "Karan Malhotra",
      note: "Site Visit Request",
      time: "11:34 AM",
      avatar:
        "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=120&q=80",
    },
  ];

  const dashStats = [
    { label: "Total Submissions", end: 12842, decimals: 0, separator: ",", suffix: "", delta: "13.5%", Icon: FileText },
    { label: "Converted Leads", end: 8624, decimals: 0, separator: ",", suffix: "", delta: "12.8%", Icon: Check, solid: true },
    { label: "Completion Rate", end: 96.4, decimals: 1, separator: "", suffix: "%", delta: "8.2%", Icon: Users },
  ];

  const submissionsChartValues = [420, 610, 540, 780, 690, 860, 940];
  const submissionsChartDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const recentSubmissions = [
    ["Rahul Sharma", "Completed", "#16a34a"],
    ["Priya Patel", "In Progress", "#3E8B7C"],
    ["Amit Verma", "Completed", "#16a34a"],
  ];

  const topFormTypes = [
    ["Service Enquiry", "40%"],
    ["Appointment Booking", "25%"],
    ["Quote Request", "20%"],
  ];

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#f7f8fb] px-5 pb-16 pt-8 sm:px-8 lg:px-12 lg:pb-20 lg:pt-10 xl:px-16"
    >
      <div className="relative z-10 mx-auto max-w-[1480px]">
        {/* Heading */}
        <div
          className="mx-auto max-w-[1100px] text-center"
          style={{
            animation: isVisible
              ? "businessApiHeadingReveal 0.9s cubic-bezier(0.16,1,0.3,1) both"
              : "none",
          }}
        >
          <h2 className="mx-auto max-w-[1000px] text-center text-[clamp(1.9rem,4.6vw,3.1rem)] font-extrabold leading-[1.1] tracking-tight text-[#0f2027]">
            From WhatsApp Form <span className="text-[#16A34A]">to Action</span>
          </h2>

          <p className="mx-auto mt-2 max-w-[720px] text-center !text-[1.05rem] font-medium leading-[1.7] text-[#5B667A] max-md:!text-[0.95rem]">
            Capture. Organise. Automate. Route. All from one platform.
          </p>
        </div>

        {/* Flow row */}
        <div className="relative mt-8 grid grid-cols-1 items-center gap-y-8 lg:mt-10 lg:grid-cols-[300px_86px_minmax(0,1fr)] lg:gap-x-0">
          {/* WhatsApp Forms message list */}
          <div className="mx-auto w-full max-w-[290px] rounded-[22px] border border-[#dff3eb] bg-[#f4fbf8] p-3 shadow-[0_24px_55px_rgba(15,118,87,0.10)]">
            <div className="overflow-hidden rounded-[16px] bg-white shadow-[0_12px_28px_rgba(15,23,42,0.06)] ring-1 ring-slate-100/80">
              <div className="flex items-center gap-3 px-3.5 pb-3 pt-3.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_5px_12px_rgba(37,211,102,0.28)]">
                  <WhatsAppGlyph className="h-[18px] w-[18px]" />
                </span>
                <span className="text-[14px] font-extrabold leading-none text-[#18a765]">
                  WhatsApp Forms
                </span>
              </div>

              <div className="flex flex-col gap-1.5 px-2.5 pb-2">
                {formMessages.map((message, index) => (
                  <div
                    key={message.name}
                    className="relative flex min-h-[44px] items-center gap-2 rounded-[11px] bg-white px-2 py-1.5 pr-7 shadow-[0_5px_14px_rgba(15,23,42,0.055)] ring-1 ring-slate-100"
                    style={{
                      animation: isVisible
                        ? `dashboardRowReveal 0.6s ease-out ${0.2 + index * 0.08}s both`
                        : "none",
                    }}
                  >
                    <span className="block h-8 w-8 shrink-0 overflow-hidden rounded-full bg-slate-100 ring-2 ring-white">
                      <img
                        src={message.avatar}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <div className="flex min-w-0 flex-1 translate-y-[9px] flex-col justify-center gap-0 self-center text-left">
                      <p className="m-0 whitespace-nowrap text-[10px] font-extrabold leading-[0.95] text-[#15252d]">
                        {message.name}
                      </p>
                      <p className="m-0 whitespace-nowrap text-[7.5px] font-semibold leading-[0.95] text-[#46545f]">
                        {message.note}
                      </p>
                    </div>
                    <div className="absolute right-2 top-1/2 flex -translate-y-1/2 flex-col items-end gap-1.5">
                      <span className="text-[6.5px] font-semibold leading-none text-slate-200">
                        {message.time}
                      </span>
                      <span className="grid h-4 w-4 place-items-center rounded-full bg-[#dff8e9] text-emerald-500">
                        <Check className="h-2.5 w-2.5" strokeWidth={3.4} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mx-2.5 mb-2.5 mt-1 flex min-h-[42px] items-center gap-3 rounded-[12px] bg-[#f6fbf8] px-2.5 shadow-[inset_0_0_0_1px_rgba(226,232,240,0.72)]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_5px_12px_rgba(37,211,102,0.22)]">
                  <WhatsAppGlyph className="h-[18px] w-[18px]" />
                </span>
                <span className="text-[11px] font-extrabold text-[#708077]">
                  New form submission
                </span>
              </div>
            </div>
          </div>

          {/* Connector: form list -> dashboard */}
          <svg
            className="mx-auto hidden h-8 w-20 shrink-0 lg:block"
            viewBox="0 0 80 32"
            fill="none"
          >
            <path
              d="M2 16 H62"
              stroke="#34d399"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <path
              d="M60 10 L72 16 L60 22"
              stroke="#34d399"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>

          {/* VertexSuite dashboard */}
          <motion.div
            className="relative mx-auto grid w-full max-w-[1080px] grid-cols-1 overflow-visible rounded-[22px] border border-[rgba(7,27,58,0.08)] bg-white shadow-[0_32px_90px_rgba(7,27,58,0.14)] min-[769px]:min-h-[520px] min-[769px]:grid-cols-[160px_1fr]"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1, ease: DASH_EASE, delay: 0.15 }}
          >
            {/* Sidebar */}
            <div className="hidden flex-col gap-4 rounded-l-[22px] bg-gradient-to-b from-[#3E8B7C] via-[#377d70] to-[#2c6a5e] px-3 py-4 min-[769px]:flex">
              <motion.div
                className="mb-3 flex items-center justify-center gap-2"
                initial={{ opacity: 0, y: 8 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, ease: DASH_EASE, delay: 0.3 }}
              >
                <span className="whitespace-nowrap text-[18px] font-extrabold leading-[1.25] text-white">
                  Vertex Suite
                </span>
              </motion.div>

              {[
                { label: "Overview", icon: LayoutDashboard, active: true },
                { label: "Submissions", icon: ClipboardCheck },
                { label: "Forms", icon: FileText },
                { label: "Contacts", icon: Users },
                { label: "Automations", icon: Workflow },
                { label: "Reports", icon: BarChart3 },
                { label: "Settings", icon: Settings },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  className={`flex items-center gap-2.5 rounded-lg px-2.5 py-[4px] text-[14px] font-semibold ${
                    item.active ? "-mt-2 bg-[#255a4f] text-white" : "text-white/80"
                  }`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={
                    isVisible
                      ? item.active
                        ? { opacity: 1, x: 0, boxShadow: [DASH_GLOW_SOFT, DASH_GLOW_BRIGHT, DASH_GLOW_SOFT] }
                        : { opacity: 1, x: 0 }
                      : {}
                  }
                  transition={
                    item.active
                      ? {
                          opacity: { duration: 0.4, ease: DASH_EASE, delay: 0.45 + i * 0.06 },
                          x: { duration: 0.4, ease: DASH_EASE, delay: 0.45 + i * 0.06 },
                          boxShadow: { duration: 3, ease: "easeInOut", repeat: Infinity, delay: 1.4 },
                        }
                      : { duration: 0.4, ease: DASH_EASE, delay: 0.45 + i * 0.06 }
                  }
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                    <item.icon className="h-[22px] w-[22px]" strokeWidth={2.45} />
                  </span>
                  <span>{item.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Main */}
            <div className="p-3 min-[1280px]:p-4">
              <motion.h3
                className="m-0 mb-2 !text-[22px] font-semibold leading-none text-[#071b3a]"
                initial={{ opacity: 0, y: 8 }}
                animate={isVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, ease: DASH_EASE, delay: 0.55 }}
              >
                Overview
              </motion.h3>

              <div className="flex flex-col gap-2">
                {/* Stat cards */}
                <div className="grid grid-cols-3 gap-2">
                  {dashStats.map(({ label, end, decimals, separator, suffix, delta, Icon, solid }, i) => (
                    <motion.div
                      key={label}
                      className="rounded-xl border border-[#eef1f5] p-2 shadow-[0_4px_14px_rgba(7,27,58,0.04)]"
                      initial={{ opacity: 0, y: 12 }}
                      animate={isVisible ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.5, ease: DASH_EASE, delay: 0.95 + i * 0.14 }}
                    >
                      <div className="flex items-center justify-between">
                        <p className="m-0 whitespace-nowrap text-[8px] font-semibold leading-none text-[#5b667a]">
                          {label}
                        </p>
                        <span
                          className={`hidden h-8 w-8 place-items-center rounded-full min-[769px]:grid ${
                            solid ? "bg-[#16a34a] text-white" : "bg-[#e4f3ee] text-[#3E8B7C]"
                          }`}
                        >
                          <Icon size={18} strokeWidth={2.4} />
                        </span>
                      </div>
                      <h4 className="m-0 mt-1 text-[13px] font-extrabold leading-none text-[#071b3a]">
                        <CountUp
                          start={0}
                          end={end}
                          duration={1.8}
                          separator={separator}
                          decimals={decimals}
                          suffix={suffix}
                          delay={1.05 + i * 0.14}
                        />
                      </h4>
                      <motion.p
                        className="m-0 mt-1 whitespace-nowrap text-[7px]"
                        initial={{ opacity: 0, y: 6 }}
                        animate={isVisible ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.45, ease: DASH_EASE, delay: 1.5 + i * 0.14 }}
                      >
                        <span className="font-bold text-[#16a34a]">↑ {delta}</span>{" "}
                        <span className="text-[#8a94a6]">vs last month</span>
                      </motion.p>
                    </motion.div>
                  ))}
                </div>

                {/* Chart */}
                <motion.div
                  className="box-border flex min-h-[200px] w-full flex-col overflow-hidden rounded-[16px] border border-[#dfe4ea] bg-white py-2 shadow-[0_4px_14px_rgba(7,27,58,0.04)]"
                  initial={{ opacity: 0, y: 14 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, ease: DASH_EASE, delay: 1.35 }}
                >
                  <div className="mb-2 flex w-full items-center justify-between gap-3 px-3">
                    <h6 className="m-0 whitespace-nowrap text-[12px] font-semibold text-[#20242b]">
                      Submissions Overview
                    </h6>
                    <span className="hidden shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-[#cfe4de] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#3E8B7C] min-[769px]:flex">
                      7 Days <ChevronDown size={14} strokeWidth={2.2} className="text-[#667085]" />
                    </span>
                  </div>

                  <svg viewBox="0 0 380 140" className="mx-auto block h-auto w-full shrink-0 overflow-visible">
                    <defs>
                      <linearGradient id="formsDashArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3E8B7C" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#3E8B7C" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {(() => {
                      const left = 20;
                      const right = 360;
                      const top = 15;
                      const base = 115;
                      const max = Math.max(...submissionsChartValues);
                      const points = submissionsChartValues.map((v, i) => [
                        left + (i * (right - left)) / (submissionsChartValues.length - 1),
                        base - (v / max) * (base - top),
                      ]);
                      const path = points
                        .map(([x, y], i) => {
                          if (i === 0) return `M${x} ${y}`;
                          const [px, py] = points[i - 1];
                          const mid = (px + x) / 2;
                          return `C${mid} ${py} ${mid} ${y} ${x} ${y}`;
                        })
                        .join(" ");
                      const areaPath = `${path} L${right} ${base} L${left} ${base} Z`;

                      return (
                        <>
                          <path d={areaPath} fill="url(#formsDashArea)" stroke="none" />
                          <motion.path
                            d={path}
                            fill="none"
                            stroke="#3E8B7C"
                            strokeWidth="0.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={isVisible ? { pathLength: 1 } : {}}
                            transition={{ duration: 1.1, ease: "easeInOut", delay: 1.6 }}
                          />
                          {points.map(([cx, cy], i) => (
                            <motion.circle
                              key={i}
                              cx={cx}
                              cy={cy}
                              r="2.25"
                              fill="#ffffff"
                              stroke="#3E8B7C"
                              strokeWidth="0.9"
                              initial={{ opacity: 0, scale: 0 }}
                              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                              transition={{ duration: 0.35, ease: DASH_EASE, delay: 2.2 + i * 0.1 }}
                              style={{ transformBox: "fill-box", transformOrigin: "center" }}
                            />
                          ))}
                          {submissionsChartDays.map((day, i) => (
                            <text
                              key={day}
                              x={points[i][0]}
                              y="132"
                              textAnchor="middle"
                              fontSize="9"
                              fontWeight="500"
                              fill="#8a94a6"
                            >
                              {day}
                            </text>
                          ))}
                        </>
                      );
                    })()}
                  </svg>
                </motion.div>

                {/* Recent Submissions + Top Form Types side by side */}
                <div className="grid grid-cols-2 gap-2">
                  <motion.div
                    className="rounded-xl border border-[#eef1f5] p-2.5 shadow-[0_4px_14px_rgba(7,27,58,0.04)]"
                    initial={{ opacity: 0 }}
                    animate={isVisible ? { opacity: 1 } : {}}
                    transition={{ duration: 0.55, ease: DASH_EASE, delay: 2.0 }}
                  >
                    <div className="mb-1 flex items-center gap-2">
                      <span className="hidden h-7 w-7 place-items-center rounded-full bg-[#e4f3ee] text-[#3E8B7C] min-[769px]:grid">
                        <Radio size={16} strokeWidth={2.2} />
                      </span>
                      <h6 className="m-0 whitespace-nowrap text-[9px] font-extrabold text-[#071b3a]">
                        Recent Submissions
                      </h6>
                    </div>

                    {recentSubmissions.map(([name, status, color], i) => (
                      <motion.div
                        key={name}
                        className="flex items-center justify-between border-t border-[#f1f4f8] py-[6px] text-[12px] first:border-t-0"
                        initial={{ opacity: 0 }}
                        animate={isVisible ? { opacity: 1 } : {}}
                        transition={{ duration: 0.45, ease: DASH_EASE, delay: 1.9 + i * 0.1 }}
                      >
                        <span className="font-semibold text-[#071b3a]">{name}</span>
                        <span className="font-bold" style={{ color }}>
                          {status}
                        </span>
                      </motion.div>
                    ))}

                    <motion.button
                      className="mt-1 flex w-full items-center justify-center gap-1 !rounded-[8px] bg-[#e4f3ee] py-[6px] !text-[11px] font-semibold leading-none text-[#3E8B7C]"
                      initial={{ opacity: 0 }}
                      animate={isVisible ? { opacity: 1 } : {}}
                      transition={{ duration: 0.45, ease: DASH_EASE, delay: 2.25 }}
                    >
                      View All Submissions <ChevronRight size={10} strokeWidth={2.2} />
                    </motion.button>
                  </motion.div>

                  <motion.div
                    className="h-full rounded-xl border border-[#eef1f5] p-2.5 shadow-[0_4px_14px_rgba(7,27,58,0.04)]"
                    initial={{ opacity: 0, x: 24 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.55, ease: DASH_EASE, delay: 1.5 }}
                  >
                    <div className="mb-1 flex items-center gap-2">
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-[#e4f3ee] text-[#3E8B7C]">
                        <Trophy size={16} strokeWidth={2.2} />
                      </span>
                      <h6 className="m-0 whitespace-nowrap text-[9px] font-extrabold text-[#071b3a]">
                        Top Form Types
                      </h6>
                    </div>

                    {topFormTypes.map(([name, pct], i) => (
                      <motion.div
                        key={name}
                        className="flex items-center justify-between border-t border-[#f1f4f8] py-[6px] text-[12px] first:border-t-0"
                        initial={{ opacity: 0 }}
                        animate={isVisible ? { opacity: 1 } : {}}
                        transition={{ duration: 0.45, ease: DASH_EASE, delay: 1.7 + i * 0.1 }}
                      >
                        <span className="font-semibold text-[#071b3a]">{name}</span>
                        <span className="font-bold text-[#16a34a]">{pct}</span>
                      </motion.div>
                    ))}

                    <motion.button
                      className="mt-1 flex w-full items-center justify-center gap-1 !rounded-[8px] bg-[#e4f3ee] py-[6px] !text-[11px] font-semibold leading-none text-[#3E8B7C]"
                      initial={{ opacity: 0 }}
                      animate={isVisible ? { opacity: 1 } : {}}
                      transition={{ duration: 0.45, ease: DASH_EASE, delay: 2.05 }}
                    >
                      View All Forms <ChevronRight size={10} strokeWidth={2.2} />
                    </motion.button>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

function BackgroundDecorations() {
  return (
    <>
      <div className="absolute -left-40 -top-40 h-[430px] w-[430px] rounded-full bg-emerald-100/40 blur-[90px]" />

      <div className="absolute -bottom-44 right-[-100px] h-[430px] w-[430px] rounded-full bg-sky-100/70 blur-[100px]" />

      <div className="absolute left-[42%] top-[12%] h-40 w-40 rounded-full bg-cyan-100/50 blur-[60px]" />

      <div className="absolute right-10 top-10 hidden grid-cols-8 gap-3 opacity-60 lg:grid">
        {Array.from({ length: 56 }).map((_, index) => (
          <span
            key={index}
            className="h-1.5 w-1.5 rounded-full bg-sky-200"
            style={{
              animation: "dotMove 3s ease-in-out infinite",
              animationDelay: `${(index % 8) * 0.12}s`,
            }}
          />
        ))}
      </div>

      <div className="absolute bottom-16 left-[47%] hidden lg:block">
        <div
          className="relative h-12 w-12"
          style={{
            animation: "plusFloat 6s ease-in-out infinite",
          }}
        >
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-emerald-400 to-transparent" />

          <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />
        </div>
      </div>

      <div className="absolute bottom-[10%] left-0 h-px w-full overflow-hidden opacity-40">
        <div
          className="h-full w-1/3 bg-gradient-to-r from-transparent via-emerald-300 to-transparent"
          style={{
            animation: "lineMove 8s linear infinite",
          }}
        />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0)_95%,rgba(148,163,184,0.06)_100%)] bg-[length:100%_28px]" />
    </>
  );
}
