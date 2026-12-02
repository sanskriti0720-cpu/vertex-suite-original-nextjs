"use client";

import { sitePath, siteBackground } from "../../utils/sitePath.js";
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Reveal from "../../components/Reveal";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "../../components/AppLink";
import AnimatedFeatureSection from "../../components/AnimatedFeatureSection/AnimatedFeatureSection";
import {
  ArrowRight,
  BarChart3,
  Bell,
  CalendarDays,
  Check,
  ClipboardCheck,
  Clock,
  CreditCard,
  Database,
  FileText,
  Filter,
  Folder,
  Globe2,
  Headset,
  Image as ImageIcon,
  LayoutGrid,
  Mail,
  Megaphone,
  MessageCircle,
  MessageSquare,
  MousePointerClick,
  Plus,
  Puzzle,
  RotateCcw,
  Search,
  Share2,
  Shield,
  ShieldCheck,
  Smartphone,
  Star,
  Truck,
  User,
  UserCheck,
  UserPlus,
  Users,
  Workflow,
  X,
  Zap,
} from "lucide-react";

// Per-card content: har card sirf apni template image dikhata hai.
const cardData = [
  { title: "Concert Booking", image: sitePath("/assets/images/AT1.png") },
  { title: "QR-Based Service Journey", image: sitePath("/assets/images/AT2.png") },
  { title: "Click to WhatsApp Admission Flow", image: sitePath("/assets/images/AT3.png") },
  { title: "Smart Multi-Language Service Flow", image: sitePath("/assets/images/AT4.png") },
  { title: "Carousel Flow On WhatsApp", image: sitePath("/assets/images/AT5.png") },
  { title: "AI Agent Support", image: sitePath("/assets/images/AT6.png") },
  { title: "Card 7", image: sitePath("/assets/images/AT7.png") },
  { title: "Card 8", image: sitePath("/assets/images/AT8.png") },
  { title: "Card 9", image: sitePath("/assets/images/AT9.png") },
  { title: "Card 10", image: sitePath("/assets/images/AT10.png") },
  { title: "Card 11", image: sitePath("/assets/images/AT11.png") },
  { title: "Card 12", image: sitePath("/assets/images/AT12.png") },
];

// One workflow card — same size/layout, content driven by props.
function WorkflowCard({ title, image }) {
  return (
    <article className="flex aspect-[37/55] w-full flex-col overflow-hidden bg-transparent">
      <img
        src={image}
        alt={title}
        className="block h-full w-full rounded-[12px] object-contain"
      />
    </article>
  );
}

function WhatsAppWorkflowCard() {
  return (
    <>
      <section className="bg-[#fafcff] px-4 pt-24 pb-4 text-center">
        <Reveal>
          <h2 className="mx-auto max-w-[1320px] text-[clamp(1.15rem,3.4vw,2rem)] font-extrabold leading-[1.15] tracking-tight text-[#111827]">
            Explore Pre-built <span className="text-green-600">WhatsApp</span> Templates for Every Business Scenario
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-2 max-w-[998px] whitespace-nowrap !text-[1.12rem] font-bold leading-[1.7] text-[#5B667A] xl:!text-[1.2rem] max-md:!text-[1rem] max-md:whitespace-normal">
             Pick the right message format for each conversation, and deliver clear, consistent messages on WhatsApp.
            </p>
        </Reveal>
      </section>

      <section
        className="wbapi-templates-section relative overflow-hidden bg-[#fafcff] px-4 py-8"
      >
        <div className="group/cards mx-auto grid w-full max-w-[1520px] gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {cardData.map((card, cardIndex) => (
            <Reveal
              key={card.title}
              /* Fade + lift only — a horizontal slide on a grid item fights
                 the grid's own column tracks and shows as a gap that closes
                 once the animation settles, so keep this axis-safe. */
              direction="up"
              strength={0.5}
              delay={(cardIndex % 4) * 0.09}
              duration={0.6}
              className="group/card relative min-w-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover/cards:blur-[6px] group-hover/cards:scale-[0.96] group-hover/cards:opacity-70 hover:z-10 hover:!scale-[1.06] hover:!opacity-100 hover:!blur-none hover:-translate-y-2"
            >
              <WorkflowCard title={card.title} image={card.image} />
            </Reveal>
          ))}
        </div>

        <div className="mx-auto mt-10 flex w-full max-w-[1520px] items-center justify-between gap-5 rounded-[16px] border border-[#E7ECF5] bg-white px-8 py-4 text-center shadow-[0_14px_38px_rgba(15,23,42,0.05)] max-md:flex-col max-md:px-5">
          <h4 className="!mb-0 text-[clamp(1rem,1.7vw,1.3rem)] font-semibold leading-tight tracking-tight text-[#0A0A0A] max-md:!text-center md:!text-left">
            Get Your Business Live on <span className="text-green-600">WhatsApp</span>
          </h4>
          <div className="flex shrink-0 items-center justify-center gap-3 max-sm:w-full max-sm:flex-col">
            <Link
              to="/signup"
              className="roll-btn group inline-flex items-center justify-center overflow-hidden rounded-[10px] border-2 border-green-600 bg-green-600 px-11 py-2.5 text-[1rem] font-semibold text-white transition-all duration-300 hover:border-green-600 hover:bg-green-600 hover:text-white max-sm:w-full"
            >
              <span className="roll-content">
                <span className="roll-content-main">
                  <span>Start Setup</span>
                  <ArrowRight size={20} strokeWidth={2.2} />
                </span>
                <span className="roll-content-hover">
                  <span>Start Setup</span>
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
                  <span>Book a Demo</span>
                </span>
                <span className="roll-content-hover">
                  <CalendarDays size={26} strokeWidth={1.6} />
                  <span>Book a Demo</span>
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}


function SystemColumnCard({ column, bgClass = "bg-transparent", borderColor = "#22C55E", borderWidth = 1 }) {
  const cardBorder = `${borderWidth}px solid ${borderColor}`;

  return (
    <article
      style={{
        border: cardBorder,
      }}
      className={`h-full min-h-[520px] rounded-[16px] ${bgClass} px-3 pb-5 pt-5 text-left shadow-[0_10px_24px_rgba(34,197,94,0.08)]`}
    >
      <div
        className={`flex flex-col items-center justify-start gap-2 text-[#2F8F79] ${
          column.key === "conversation" ? "mb-4" : "h-[160px]"
        }`}
      >
        <span
          style={{ backgroundColor: "#FFFFFF" }}
          className="-mt-8 flex h-[88px] w-[88px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-[#2F8F79] shadow-sm"
        >
          <img
            src={
              column.key === "business"
                ? sitePath("/assets/images/BS.webp")
                : column.key === "whatsapp"
                ? sitePath("/assets/images/whatsapp.webp")
                : column.key === "conversation"
                ? sitePath("/assets/images/C4.webp")
                : sitePath("/assets/images/logo.png")
            }
            alt={
              column.key === "business"
                ? "Business Systems"
                : column.key === "whatsapp"
                ? "WhatsApp Business API"
                : column.key === "conversation"
                ? "Customer Conversation"
                : "Vertex Suite"
            }
            className={column.key === "platform" ? "h-14 w-14 object-contain" : "h-16 w-16 object-contain"}
          />
        </span>
        <div className="text-center">
          <h4
            ref={(el) => {
              if (!el) return;
              if (column.key === "business")
                el.style.setProperty("color", "#00A63E", "important");
              else if (column.key === "platform")
                el.style.setProperty("color", "#3B8CFF", "important");
              else if (column.key === "whatsapp")
                el.style.setProperty("color", "#00A63E", "important");
              else if (column.key === "conversation")
                el.style.setProperty("color", "#3B8CFF", "important");
            }}
            className="mb-0 whitespace-nowrap font-extrabold leading-tight"
            style={{ fontSize: "16px" }}
          >
            {column.title}
          </h4>
          {column.subtitle && (
            <p
              ref={(el) => {
                if (el) el.style.setProperty("color", "#8FAED1", "important");
              }}
              className="mb-0 mt-0 text-center text-[0.74rem]! font-bold leading-tight text-[#059670]"
            >
              {column.subtitle}
            </p>
          )}
        </div>
      </div>

      <div className={`grid ${column.key === "conversation" ? "gap-1" : "gap-3"} ${column.cols === 2 ? "grid-cols-2" : "grid-cols-1"}`}>
        {column.items.map((item, index) => {
          const ItemIcon = item.icon;
          const status =
            column.key === "conversation" && index === 0
              ? "New Lead"
              : column.key === "conversation" && index === 4
              ? "Paid"
              : column.key === "conversation" && index === 5
              ? "In Transit"
              : column.key === "conversation" && index === 7
              ? "Completed"
              : null;
          const isComplete = column.key === "conversation" && [1, 2, 3, 6].includes(index);

          return (
            <div
              key={item.label}
              style={{
                background: "#ffffff",
                ...(column.key === "business"
                  ? { border: "1px solid #00A63E" }
                  : column.key === "platform"
                  ? { border: "1px solid #3B8CFF" }
                  : column.key === "whatsapp"
                  ? { border: "1px solid #00A63E" }
                  : column.key === "conversation"
                  ? { border: "1px solid #3B8CFF" }
                  : {}),
              }}
              className={`flex items-center gap-2 rounded-[8px] px-2 shadow-[0_4px_10px_rgba(15,23,42,0.04)] ${
                column.key === "conversation" ? "min-h-[36px] py-1" : "min-h-[64px] py-3"
              }`}
            >
              <span
                className={`flex shrink-0 items-center justify-center rounded-full bg-transparent text-[#3D9A8A] ${
                  column.key === "conversation" ? "h-8 w-8" : "h-9 w-9"
                }`}
                style={
                  column.key === "business"
                    ? { color: "#00A63E" }
                    : column.key === "platform"
                    ? { color: "#3B8CFF" }
                    : column.key === "whatsapp"
                    ? { color: "#00A63E" }
                    : column.key === "conversation"
                    ? { color: "#3B8CFF" }
                    : undefined
                }
              >
                <ItemIcon className="h-5 w-5" strokeWidth={2.1} />
              </span>

              <span className="min-w-0 flex-1 text-[0.85rem] font-semibold leading-tight text-[#4B5563]">
                {item.label}
              </span>

              {item.value && (
                <span className="flex shrink-0 items-center gap-1 whitespace-nowrap text-[0.74rem] font-medium text-[#7C838C]">
                  <span className="text-[#BDC5CD]">--&gt;</span>
                  {item.value}
                </span>
              )}

              {status && (
                <span className="shrink-0 rounded-full bg-transparent px-2 py-0.5 text-[0.68rem] font-bold text-[#16A34A]">
                  {status}
                </span>
              )}

              {isComplete && (
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#16A34A] text-[0.62rem] font-black text-white">
                  ✓
                </span>
              )}
            </div>
          );
        })}
      </div>
    </article>
  );
}
// renders a card description, splitting on blank lines into blocks with a small gap
function renderCardDescription(text) {
  return String(text)
    .split("\n\n")
    .map((para, i) => (
      <span key={i} className={`block whitespace-pre-line${i > 0 ? " mt-2" : ""}`}>
        {para}
      </span>
    ));
}
// function help comp
function WhatsAppApiPinnedShowcase({ cards, header }) {
  const containerRef = useRef(null);
  const scrollerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!containerRef.current || !scrollerRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    // Keep the pinned two-column experience for roomy laptop screens only.
    // At tablet and compact-laptop widths the stacked cards are easier to read
    // and avoid squeezing the artwork/text into narrow columns.
    const mediaQuery = window.matchMedia("(min-width: 1280px)");
    let ctx;

    const setupScrollTrigger = () => {
      if (ctx) ctx.revert();

      if (!mediaQuery.matches) return;

      ctx = gsap.context(() => {
        gsap.set(scrollerRef.current, { yPercent: 0 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            id: "whatsapp-api-showcase-trigger",
           start: "top 72px",
            end: "+=360%",
            scrub: 1.15,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: () => {
              // Active card ko actual scroll position (yPercent) se derive karo,
              // taaki jaise hi card physically top par settle ho wo full opacity ho jaaye.
              const yp = gsap.getProperty(scrollerRef.current, "yPercent");
              const raw = -yp / (100 / cards.length);
              // Switch tab ho jab card center par pahunche (scroll transition ka halfway).
              const step = Math.round(raw);
              const index = Math.min(cards.length - 1, Math.max(0, step));
              setActiveStep(index);
            },
          },
        });

        cards.slice(1).forEach((_, index) => {
          tl.to(scrollerRef.current, {
            yPercent: -((index + 1) * 100) / cards.length,
            duration: 1,
            ease: "power1.inOut",
          }).to({}, { duration: 0.35 });
        });
      }, containerRef);

      ScrollTrigger.refresh();
    };

    setupScrollTrigger();

    const handleResize = () => ScrollTrigger.refresh();

    mediaQuery.addEventListener("change", setupScrollTrigger);
    window.addEventListener("resize", handleResize);

    return () => {
      if (ctx) ctx.revert();
      mediaQuery.removeEventListener("change", setupScrollTrigger);
      window.removeEventListener("resize", handleResize);
    };
  }, [cards.length]);

  return (
    <section
  ref={containerRef}
  className="relative mt-0 w-full overflow-hidden bg-[#fafcff] xl:min-h-[calc(100vh-72px)]"
  id="whatsapp-api-pinned-showcase"
>
      {/* soft background */}

      {/* HEADING (pinned ke saath fixed rehta hai) */}
      {header ? (
        <div className="relative z-20 mx-auto w-full max-w-[1100px] px-4 pt-6 text-center xl:pt-8">
          {header}
        </div>
      ) : null}

      {/* DESKTOP PINNED LAYOUT */}
      <div className="relative mx-auto hidden w-full max-w-[1280px] items-start gap-10 px-6 pt-10 pb-16 xl:flex 2xl:gap-16">
        {/* LEFT IMAGE AREA */}
        <div className="relative flex h-[600px] w-1/2 items-center justify-center rounded-[28px]">

          {cards.map((card, index) => (
            <div
              key={card.number}
              className="absolute inset-0 z-10 flex items-center justify-center transition-all duration-700 ease-in-out"
              style={{
                opacity: activeStep === index ? 1 : 0,
                transform: activeStep === index ? "scale(1)" : "scale(0.94)",
                pointerEvents: activeStep === index ? "auto" : "none",
              }}
            >
              <div
                className={`relative flex h-full w-full items-center justify-center rounded-[28px] ${
                  card.number === "01" || card.number === "02" || card.number === "03" ? "overflow-visible p-2" : card.number === "05" ? "overflow-visible p-8" : "overflow-hidden p-8"
                }`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(#E5E7EB_1.4px,transparent_1.4px)] [background-size:18px_18px] opacity-45" />

                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className={`relative z-10 h-auto object-contain ${
                    card.number === "02"
                      ? "max-h-[920px] w-full scale-[1.12]"
                      : card.number === "03"
                      ? "max-h-[620px] w-full"
                      : card.number === "01"
                      ? "max-h-[820px] w-full"
                      : card.number === "05"
                      ? "-translate-x-10 max-h-[680px] w-[96%]"
                      : "-translate-x-10 max-h-[560px] w-[88%]"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT TEXT SCROLLER */}
        <div className="relative h-[600px] w-1/2 overflow-hidden [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_7%,#000_80%,transparent_100%)] [mask-image:linear-gradient(to_bottom,transparent_0%,#000_7%,#000_80%,transparent_100%)] 2xl:translate-x-10">
          <div
            ref={scrollerRef}
            className="absolute inset-0 flex w-full flex-col"
            style={{ height: `${cards.length * 330}px` }}
          >
            {cards.map((card, index) => (
              <div
                key={card.number}
                className="flex w-full flex-col items-start justify-start gap-2 pr-6 pt-3 text-left transition-all duration-700 ease-out"
                style={{
                  height: "330px",
                  opacity: activeStep === index ? 1 : 0.35,
                  transform:
                    activeStep === index
                      ? "scale(1) translateY(0)"
                      : "scale(0.96) translateY(14px)",
                }}
              >
                <div className="w-full max-w-[560px] rounded-[24px] border border-slate-200/90 bg-white p-7 shadow-[0_15px_45px_rgba(15,23,42,0.08)] transition-all duration-500">
                  <h3 className="!mb-0 text-[clamp(1.8rem,2.8vw,3.2rem)] font-extrabold leading-[1.1] tracking-tight text-[#07122B]">
                    {card.title}
                  </h3>

                  <p className="!mb-0 mt-3 text-[1.05rem] font-medium leading-[1.7] text-[#5B6B84]">
                    {renderCardDescription(card.description)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* end of desktop pinned layout */}

      {/* MOBILE / TABLET STACKED LAYOUT */}
      <div className="relative mx-auto flex w-full max-w-[900px] flex-col gap-8 px-4 pt-8 pb-10 sm:px-6 md:gap-10 xl:hidden">
        {cards.map((card) => (
          <article
            key={card.number}
            className="overflow-hidden rounded-[28px] border border-[#D1FAE5] bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]"
          >
            <div className="flex flex-col">
              <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden bg-[#F0FDF4] p-6">
                <div className="absolute inset-0 bg-[radial-gradient(#BBF7D0_1.4px,transparent_1.4px)] [background-size:18px_18px] opacity-40" />

                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className={`relative z-10 h-auto object-contain drop-shadow-[0_20px_40px_rgba(16,185,129,0.18)] ${
                    card.number === "01" || card.number === "02" || card.number === "03"
                      ? "max-h-[470px] w-full"
                      : "max-h-[310px] w-[88%]"
                  }`}
                />
              </div>

              <div className="flex flex-col gap-4 p-7 text-left">
                <h3 className="text-[1.9rem] font-extrabold leading-[1.1] tracking-tight text-[#07122B]">
                  {card.title}
                </h3>

                <p className="mt-2 text-[1rem] font-medium leading-[1.7] text-[#5B6B84]">
                  {renderCardDescription(card.description)}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function OmnichannelStackedSection({ omnichannelCards }) {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const mobileScrollRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleMobileScroll = (e) => {
    const el = e.currentTarget;
    const first = el.children[0];
    if (!first) return;
    const gap = parseFloat(window.getComputedStyle(el).columnGap || "0") || 0;
    const slideW = first.getBoundingClientRect().width + gap;
    if (slideW <= 0) return;
    setActiveSlide(Math.round(el.scrollLeft / slideW));
  };

  const goToSlide = (i) => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const first = el.children[0];
    if (!first) return;
    const gap = parseFloat(window.getComputedStyle(el).columnGap || "0") || 0;
    const slideW = first.getBoundingClientRect().width + gap;
    el.scrollTo({ left: i * slideW, behavior: "smooth" });
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    if (!mediaQuery.matches) return;

    gsap.registerPlugin(ScrollTrigger);

    let ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);
      if (cards.length === 0) return;

      // Initial card stack positions
      cards.forEach((card, i) => {
        gsap.set(card, {
          y: i === 0 ? 0 : -30 * i,
          scale: 1 - i * 0.05,
          opacity: i === 0 ? 1 : Math.max(0.2, 1 - i * 0.18),
          zIndex: cards.length - i,
          transformOrigin: "top center",
        });
      });

      const totalCards = cards.length;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top+=60",
          end: `+=${totalCards * 90}%`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Animate card transitions step by step
      for (let step = 0; step < totalCards - 1; step++) {
        const currentActive = cards[step];

        // Active card slides downward out of the viewport
        tl.to(
          currentActive,
          {
            y: "115vh",
            opacity: 0,
            duration: 1,
            ease: "power1.inOut",
          },
          step * 1.2
        );

        // Cards behind move forward one position in the stack
        for (let j = step + 1; j < totalCards; j++) {
          const card = cards[j];
          const posInStack = j - (step + 1);
          tl.to(
            card,
            {
              y: -30 * posInStack,
              scale: 1 - posInStack * 0.05,
              opacity: posInStack === 0 ? 1 : Math.max(0.2, 1 - posInStack * 0.18),
              duration: 1,
              ease: "power1.inOut",
            },
            step * 1.2
          );
        }
      }
    }, containerRef);

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleResize);

    return () => {
      if (ctx) ctx.revert();
      window.removeEventListener("resize", handleResize);
    };
  }, [omnichannelCards.length]);

  return (
    <section
      ref={containerRef}
      className="relative bg-white px-4 pb-[90px] pt-[60px] md:px-6 md:pt-[70px] min-h-screen flex flex-col justify-start"
    >
      <div className="container relative z-10 mx-auto">
        <Reveal>
          <h2 className="text-center text-[clamp(2.05rem,5.5vw,4.5rem)] font-extrabold leading-[1.1] tracking-tight text-[#111827]">
            <span className="text-green-600">Conversations</span> That Stay Fast, Connected, and Relevant
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-4 max-w-[1120px] text-center !text-[1.12rem] leading-[1.7] text-[#5B667A] xl:!text-[1.2rem] max-md:!text-[1rem]">
            It’s not just about sending messages anymore. It’s about keeping every interaction connected through one omnichannel experience.
          </p>
        </Reveal>

        {/* DESKTOP / TABLET STACKED CARDS VIEWPORT */}
        <div className="relative mx-auto mt-8 hidden h-[570px] w-full max-w-[440px] items-center justify-center md:flex">
          {/* Cards 1 to 5 */}
          {omnichannelCards.map((card, index) => (
            <div
              key={card.number}
              ref={(el) => (cardRefs.current[index] = el)}
              className="absolute left-1/2 top-0 h-[550px] w-full max-w-[420px] -translate-x-1/2 will-change-transform group [perspective:1600px]"
            >
              <div className="relative h-full w-full rounded-[22px] shadow-[0_20px_50px_rgba(15,23,42,0.12)] transition-transform duration-[900ms] ease-[cubic-bezier(0.4,0,0.2,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Back panel */}
                <div
                  className="absolute inset-0 overflow-hidden rounded-[22px] border border-white/20 bg-cover bg-center p-6 [transform:rotateY(180deg)] [backface-visibility:hidden]"
                  style={{ backgroundImage: siteBackground('url("/assets/images/download%20(1).jpeg")') }}
                >
                  <div className="relative z-10 flex h-full flex-col">
                    <p className="mx-auto mt-1 w-full max-w-[340px] text-[clamp(0.95rem,1.05vw,1.05rem)] font-medium leading-relaxed text-white">
                      {card.subtitle}
                    </p>

                    <div className="mx-auto mt-8 flex w-full max-w-[340px] flex-col items-center">
                      {card.steps.map(({ icon: Icon, label, text }, sIdx, items) => (
                        <React.Fragment key={label}>
                          <div className="flex w-full items-center gap-3 rounded-[8px] border border-white/40 bg-white px-3 py-2 text-[#0F172A]">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-[#F1F5F9] text-[#0F172A]">
                              <Icon className="h-[18px] w-[18px]" strokeWidth={2.35} />
                            </div>
                            <p className="!mb-0 !text-[clamp(0.82rem,0.92vw,0.92rem)] font-semibold leading-[1.3] text-[#0F172A]">
                              {text}
                            </p>
                          </div>
                          {sIdx < items.length - 1 && (
                            <div className="flex h-10 items-center justify-center text-white/80">
                              <svg
                                aria-hidden="true"
                                className="h-full w-8 overflow-visible"
                                viewBox="0 0 28 48"
                                fill="none"
                              >
                                <path
                                  d="M14 2V42M14 42L5 33M14 42L23 33"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    <div className="relative mx-auto mt-10 w-full max-w-[340px] overflow-hidden rounded-[18px] border border-white/30 bg-white px-5 py-3.5 text-center text-[clamp(0.9rem,1.15vw,1.08rem)] font-normal leading-none text-[#0F172A]">
                      <span className="absolute left-0 top-0 h-full w-4 rounded-r-[14px] bg-[linear-gradient(180deg,#16A34A,#0B7A38)]" />
                      <span className="relative block w-full text-center tracking-tight">{card.cta}</span>
                    </div>
                  </div>
                </div>

                {/* Front image */}
                <div className="absolute inset-0 overflow-hidden rounded-[22px] [backface-visibility:hidden]">
                  <img
                    src={
                      card.number === "01"
                        ? sitePath("/assets/images/Group%2010.webp")
                        : card.number === "02"
                        ? sitePath("/assets/images/Group%2020.webp")
                        : card.number === "03"
                        ? sitePath("/assets/images/Group%2030.webp")
                        : card.number === "04"
                        ? sitePath("/assets/images/Group%2040.webp")
                        : sitePath("/assets/images/Group%2050.webp")
                    }
                    alt={card.title}
                    className={`h-full w-full ${card.number === "04" ? "object-contain" : "object-cover"}`}
                  />
                </div>
              </div>
            </div>
          ))}

          {/* 6th Card (CTA Card) */}
          <div
            ref={(el) => (cardRefs.current[omnichannelCards.length] = el)}
            className="absolute left-1/2 top-0 h-[550px] w-full max-w-[420px] -translate-x-1/2 will-change-transform overflow-hidden rounded-[22px] border border-white/20 bg-cover bg-center shadow-[0_20px_50px_rgba(15,23,42,0.15)]"
            style={{ backgroundImage: siteBackground('url("/assets/images/download%20(1).jpeg")') }}
          >
            <div className="relative z-10 h-full px-8">
              <div className="absolute left-1/2 top-[25%] flex h-[100px] w-[100px] -translate-x-1/2 items-center justify-center rounded-full border border-[rgba(22,163,74,0.35)] bg-white">
                <Zap className="h-14 w-14 text-[#16A34A]" strokeWidth={2.5} />
              </div>

              <h3 className="absolute left-1/2 top-[55%] w-full -translate-x-1/2 -translate-y-1/2 text-center text-[2rem] font-extrabold leading-tight tracking-tight text-white">
                Ready to Transform?
              </h3>

              <Link
                to="/contact"
                className="roll-btn group absolute left-1/2 top-[66%] inline-flex -translate-x-1/2 items-center justify-center overflow-hidden rounded-[100px] border-2 border-green-600 bg-white px-7 py-2.5 text-[1rem] font-semibold !text-green-600 transition-all duration-300 hover:bg-green-600 hover:!text-green-600"
              >
                <span className="roll-content">
                  <span className="roll-content-main">
                    <span>Book a Demo</span>
                  </span>
                  <span className="roll-content-hover">
                    <span>Book a Demo</span>
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* MOBILE — horizontal scroll */}
        <div className="md:hidden">
          <div
            ref={mobileScrollRef}
            onScroll={handleMobileScroll}
            className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {omnichannelCards.map((card) => {
              const imgSrc =
                card.number === "01"
                  ? sitePath("/assets/images/Group%2010.webp")
                  : card.number === "02"
                  ? sitePath("/assets/images/Group%2020.webp")
                  : card.number === "03"
                  ? sitePath("/assets/images/Group%2030.webp")
                  : card.number === "04"
                  ? sitePath("/assets/images/Group%2040.webp")
                  : sitePath("/assets/images/Group%2050.webp");
              return (
                <React.Fragment key={card.number}>
                  {/* Image panel */}
                  <div className="relative aspect-[1920/2520] w-[82vw] max-w-[420px] shrink-0 snap-start overflow-hidden rounded-[22px]">
                    <img
                      src={imgSrc}
                      alt={card.title}
                      className={`h-full w-full ${card.number === "04" ? "object-contain" : "object-cover"}`}
                    />
                  </div>

                  {/* Back panel */}
                  <div
                    className="relative aspect-[1920/2520] w-[82vw] max-w-[420px] shrink-0 snap-start overflow-hidden rounded-[22px] border border-white/20 bg-cover bg-center p-6"
                    style={{ backgroundImage: siteBackground('url("/assets/images/download%20(1).jpeg")') }}
                  >
                    <div className="relative z-10 flex h-full flex-col">
                      <p className="mx-auto mt-1 w-full max-w-[340px] text-[0.98rem] font-medium leading-relaxed text-white">
                        {card.subtitle}
                      </p>

                      <div className="mx-auto mt-6 flex w-full max-w-[340px] flex-col items-center">
                        {card.steps.map(({ icon: Icon, text }, index, items) => (
                          <React.Fragment key={text}>
                            <div className="flex w-full items-center gap-3 rounded-[8px] border border-white/40 bg-white px-3 py-2 text-[#0F172A]">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-[#F1F5F9] text-[#0F172A]">
                                <Icon className="h-[18px] w-[18px]" strokeWidth={2.35} />
                              </div>
                              <p className="!mb-0 !text-[0.86rem] font-semibold leading-[1.3] text-[#0F172A]">
                                {text}
                              </p>
                            </div>
                            {index < items.length - 1 && (
                              <div className="flex h-8 items-center justify-center text-white/80">
                                <svg
                                  aria-hidden="true"
                                  className="h-full w-8 overflow-visible"
                                  viewBox="0 0 28 48"
                                  fill="none"
                                >
                                  <path
                                    d="M14 2V42M14 42L5 33M14 42L23 33"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </div>
                            )}
                          </React.Fragment>
                        ))}
                      </div>

                      <div className="relative mx-auto mt-auto w-full max-w-[340px] overflow-hidden rounded-[18px] border border-white/30 bg-white px-4 py-3 text-center text-[0.8rem] font-normal leading-none text-[#0F172A]">
                        <span className="absolute left-0 top-0 h-full w-4 rounded-r-[14px] bg-[linear-gradient(180deg,#16A34A,#0B7A38)]" />
                        <span className="relative block w-full text-center tracking-tight">
                          {card.cta}
                        </span>
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              );
            })}

            {/* CTA card */}
            <div
              className="relative aspect-[1920/2520] w-[82vw] max-w-[420px] shrink-0 snap-start overflow-hidden rounded-[22px] border border-white/20 bg-cover bg-center"
              style={{ backgroundImage: siteBackground('url("/assets/images/download%20(1).jpeg")') }}
            >
              <div className="relative z-10 h-full px-8">
                <div className="absolute left-1/2 top-[25%] flex h-[100px] w-[100px] -translate-x-1/2 items-center justify-center rounded-full border border-[rgba(22,163,74,0.35)] bg-white">
                  <Zap className="h-14 w-14 text-[#16A34A]" strokeWidth={2.5} />
                </div>
                <h3 className="absolute left-1/2 top-[55%] w-full -translate-x-1/2 -translate-y-1/2 text-center text-[2rem] font-extrabold leading-tight tracking-tight text-white">
                  Ready to Transform?
                </h3>
                <Link
                  to="/contact"
                  className="absolute left-1/2 top-[66%] inline-flex -translate-x-1/2 items-center justify-center overflow-hidden rounded-[100px] border-2 border-green-600 bg-white px-7 py-2.5 text-[1rem] font-semibold !text-green-600"
                >
                  Book a Demo
                </Link>
              </div>
            </div>
          </div>

          {/* Swipe dots */}
          {(() => {
            const total = omnichannelCards.length * 2 + 1;
            const DOT = 6;
            const GAP = 8;
            const STEP = DOT + GAP;
            const WINDOW = 4;
            const start = Math.max(0, Math.min(activeSlide - 1, total - WINDOW));
            const firstVisible = start - 1;
            return (
              <div className="mt-5 flex justify-center">
                <div
                  className="overflow-hidden"
                  style={{ width: (WINDOW + 2) * STEP - GAP }}
                >
                  <div
                    className="flex transition-transform duration-300 ease-out"
                    style={{ gap: GAP, transform: `translateX(${-firstVisible * STEP}px)` }}
                  >
                    {Array.from({ length: total }).map((_, i) => {
                      const inWindow = i >= start && i < start + WINDOW;
                      const isEdge = i === firstVisible || i === start + WINDOW;
                      const isActive = i === activeSlide;
                      return (
                        <button
                          key={i}
                          type="button"
                          aria-label={`Go to slide ${i + 1}`}
                          onClick={() => goToSlide(i)}
                          style={{ width: DOT, height: DOT }}
                          className={`shrink-0 rounded-full transition-all duration-300 ${
                            isActive ? "bg-green-600" : "bg-slate-300"
                          } ${
                            inWindow
                              ? "scale-100 opacity-100"
                              : isEdge
                              ? "scale-[0.5] opacity-100"
                              : "scale-0 opacity-0"
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  );
}

function SaaSWebviewStackedFeatures() {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    if (!mediaQuery.matches) return;

    gsap.registerPlugin(ScrollTrigger);

    let ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);
      if (cards.length === 0) return;

      const totalCards = cards.length;

      // Set initial stack deck positions:
      // Front card (index 0) at y:0, scale:1
      // Cards behind stacked with distinct downward offset & scaling
      cards.forEach((card, i) => {
        gsap.set(card, {
          y: i * 26,
          scale: 1 - i * 0.035,
          opacity: 1 - i * 0.1,
          zIndex: totalCards - i,
          transformOrigin: "top center",
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top+=50",
          end: `+=${totalCards * 90}%`,
          pin: true,
          pinSpacing: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              totalCards - 1,
              Math.floor(self.progress * totalCards)
            );
            setActiveCardIndex(idx);
          },
        },
      });

      // Scroll down -> current card moves DOWN -> next card becomes active
      for (let step = 0; step < totalCards - 1; step++) {
        const currentActive = cards[step];

        // Active card moves DOWN out of the stack
        tl.to(
          currentActive,
          {
            y: "115vh",
            opacity: 0,
            duration: 1,
            ease: "power1.inOut",
          },
          step * 1.2
        );

        // Cards behind advance forward one level in stack
        for (let j = step + 1; j < totalCards; j++) {
          const card = cards[j];
          const posInStack = j - (step + 1);
          tl.to(
            card,
            {
              y: posInStack * 26,
              scale: 1 - posInStack * 0.035,
              opacity: 1 - posInStack * 0.1,
              duration: 1,
              ease: "power1.inOut",
            },
            step * 1.2
          );
        }
      }
    }, containerRef);

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleResize);

    return () => {
      if (ctx) ctx.revert();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const featureCards = [
    {
      id: "zero-wait-time",
      headingTitle: "Zero",
      headingHighlight: "Wait Time",
      subtitle: "Customers get instant replies without queues, delays, or manual follow-ups.",
      cta: "Faster response times",
      image: sitePath("/assets/images/Group%2010.webp"),
      bgColor: "#F4EFF3",
      steps: [
        {
          icon: Zap,
          text: "Common questions are answered instantly",
        },
        {
          icon: ClipboardCheck,
          text: "Order and booking updates are shared in real time",
        },
        {
          icon: RotateCcw,
          text: "24/7 response automation",
        },
      ],
    },
    {
      id: "connected-journey",
      headingTitle: "Connected",
      headingHighlight: "Journey",
      subtitle: "Customers can discover you anywhere and continue the conversation on WhatsApp.",
      cta: "Higher lead conversion",
      image: sitePath("/assets/images/Group%2020.webp"),
      bgColor: "#EAF2FB",
      steps: [
        {
          icon: Share2,
          text: "Starts from ads, website, QR or social media",
        },
        {
          icon: MessageCircle,
          text: "Conversation continues on WhatsApp",
        },
        {
          icon: UserCheck,
          text: "Lead capture happens without drop-offs",
        },
      ],
    },
    {
      id: "smart-routing",
      headingTitle: "Smart",
      headingHighlight: "Routing",
      subtitle: "Customers reach the right team faster with intelligent flows.",
      cta: "Better team efficiency",
      image: sitePath("/assets/images/Group%2030.webp"),
      bgColor: "#FFF3E0",
      steps: [
        {
          icon: Workflow,
          text: "Incoming chats sorted automatically",
        },
        {
          icon: Users,
          text: "Priority requests move to right agent",
        },
        {
          icon: Clock,
          text: "Follow-ups continue without manual tracking",
        },
      ],
    },
    {
      id: "rich-engagement",
      headingTitle: "Rich",
      headingHighlight: "Engagement",
      subtitle: "Interactive conversations help customers take action quickly.",
      cta: "Higher customer engagement",
      image: sitePath("/assets/images/Group%2040.webp"),
      bgColor: "#E8F5E9",
      steps: [
        {
          icon: MousePointerClick,
          text: "Buttons guide users to next step",
        },
        {
          icon: ImageIcon,
          text: "Media & templates make replies clearer",
        },
        {
          icon: BarChart3,
          text: "Campaign responses stay easy to manage",
        },
      ],
    },
    {
      id: "always-on-scale",
      headingTitle: "Always-On",
      headingHighlight: "Scale",
      subtitle: "Automation keeps your business responsive after hours.",
      cta: "Consistent support quality",
      image: sitePath("/assets/images/Group%2050.webp"),
      bgColor: "#EDE7F6",
      steps: [
        {
          icon: Zap,
          text: "Automated journeys run around clock",
        },
        {
          icon: Bell,
          text: "Important updates delivered instantly",
        },
        {
          icon: ShieldCheck,
          text: "Teams get clean context before handoff",
        },
      ],
    },
  ];

  return (
    <section
      ref={containerRef}
      className="relative bg-[#FAFCFF] px-4 pt-12 pb-24 md:px-8 min-h-screen border-t border-slate-100"
    >
      <div className="container relative z-10 mx-auto max-w-[1320px]">
        {/* Section Heading */}
        <div className="mb-20 text-center">
          <Reveal>
            <h2 className="text-center text-[clamp(2.1rem,4.5vw,3.8rem)] font-extrabold leading-[1.12] tracking-tight text-[#0F172A]">
              <span className="text-green-600">Conversations</span> That Stay Fast, Connected, and Relevant
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-3 max-w-full text-center !text-[1.08rem] font-semibold leading-[1.65] text-[#5B667A] xl:!text-[1.15rem] lg:whitespace-nowrap">
              It’s not just about sending messages anymore. It’s about keeping every interaction connected through one omnichannel experience.
            </p>
          </Reveal>
        </div>

        {/* STACKED CARDS CONTAINER */}
        <div className="relative mx-auto mt-20 md:mt-28 h-[650px] w-full max-w-[1240px]">
          {featureCards.map((card, index) => (
            <div
              key={card.id}
              ref={(el) => (cardRefs.current[index] = el)}
              className="absolute left-1/2 top-0 w-full max-w-[1240px] -translate-x-1/2 will-change-transform"
            >
              <div className="mx-auto w-full rounded-[28px] border border-slate-200/90 bg-white p-6 md:p-10 shadow-[0_25px_65px_rgba(15,23,42,0.12)]">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
                  
                  {/* LEFT SIDE — EXACT HEADING & DESCRIPTION STYLING FROM SCREENSHOT */}
                  <div className="flex flex-col items-start text-left">
                    <div className="flex items-center gap-3">
                      <span className="h-7 w-1.5 shrink-0 rounded-full bg-[#0B4B94]" />
                      <h3 className="!mb-0 text-[clamp(1.6rem,2.6vw,2.2rem)] font-extrabold leading-tight tracking-tight">
                        <span className="text-[#0B4B94]">{card.headingTitle}</span>{" "}
                        <span className="text-green-600">{card.headingHighlight}</span>
                      </h3>
                    </div>

                    <div
                      className="mt-4 w-full rounded-[14px] px-4 py-3.5 text-[0.96rem] font-medium leading-relaxed text-[#5B667A]"
                      style={{ backgroundColor: card.bgColor }}
                    >
                      {card.subtitle}
                    </div>

                    {/* Step-by-step boxes with icons & down arrows */}
                    <div className="mt-5 flex w-full flex-col items-center">
                      {card.steps.map(({ icon: Icon, text }, sIdx, items) => (
                        <React.Fragment key={text}>
                          <div className="flex w-full items-center gap-3.5 rounded-[14px] border border-slate-200 bg-white px-4 py-3 shadow-sm">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-[#F1F5F9] text-[#0F172A]">
                              <Icon className="h-5 w-5" strokeWidth={2.2} />
                            </div>
                            <p className="!mb-0 text-[0.93rem] font-semibold leading-snug text-[#0F172A]">
                              {text}
                            </p>
                          </div>
                          {sIdx < items.length - 1 && (
                            <div className="flex h-7 items-center justify-center text-slate-400">
                              <svg
                                aria-hidden="true"
                                className="h-full w-6 overflow-visible"
                                viewBox="0 0 28 48"
                                fill="none"
                              >
                                <path
                                  d="M14 2V42M14 42L5 33M14 42L23 33"
                                  stroke="currentColor"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    {/* Bottom CTA Pill matching reference image */}
                    <div className="relative mx-auto mt-6 w-full overflow-hidden rounded-[18px] border border-slate-200 bg-white px-5 py-3.5 text-center text-[0.98rem] font-bold leading-none text-[#0F172A] shadow-sm">
                      <span className="absolute left-0 top-0 h-full w-3.5 rounded-r-[12px] bg-[linear-gradient(180deg,#16A34A,#0B7A38)]" />
                      <span className="relative block w-full text-center tracking-tight">{card.cta}</span>
                    </div>
                  </div>

                  {/* RIGHT SIDE — IMAGE / VISUAL MOCKUP AREA */}
                  <div
                    className="relative flex h-full min-h-[440px] w-full items-center justify-center overflow-hidden rounded-[20px] p-5 md:p-7"
                    style={{ backgroundColor: card.bgColor }}
                  >
                    <img
                      src={card.image}
                      alt={card.id}
                      className={`max-h-[480px] w-auto object-contain drop-shadow-md rounded-[16px] ${card.id === "rich-engagement" ? "object-contain" : "object-cover"}`}
                    />
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= COMPLETE 4-STEP SYSTEM FLOW DIAGRAM ================= */
function WhatsAppSystemFlowDiagramComponent() {
  return (
    <div className="wbapi-flow-diagram mx-auto mt-10 w-fit max-w-none px-0 pb-6">
      <div className="flex w-fit items-center justify-start gap-0 text-left">
        
        {/* 1. DATA SOURCES WITH SVG CONNECTORS */}
        <Reveal direction="up" delay={0} duration={0.9} amount={0.15} className="flex flex-col items-center">
          <div className="flex items-center gap-0">
          {/* 4 Source Cards */}
          <div className="relative flex flex-col items-stretch gap-5 z-10">
            {/* CRM Card */}
            <div className="flex h-[68px] w-[210px] items-center gap-3 rounded-xl border border-green-200/80 bg-white p-3 shadow-2xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1B5E20] text-white">
                <Users className="h-5.5 w-5.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[1rem] font-bold text-[#07122B] leading-tight">CRM</span>
                <span className="text-[0.82rem] text-gray-500 leading-tight">Customer data</span>
              </div>
            </div>

            {/* Website Card */}
            <div className="flex h-[68px] w-[210px] items-center gap-3 rounded-xl border border-green-200/80 bg-white p-3 shadow-2xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1B5E20] text-white">
                <Globe2 className="h-5.5 w-5.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[1rem] font-bold text-[#07122B] leading-tight">Website</span>
                <span className="text-[0.82rem] text-gray-500 leading-tight">Forms</span>
              </div>
            </div>

            {/* Mobile App Card */}
            <div className="flex h-[68px] w-[210px] items-center gap-3 rounded-xl border border-green-200/80 bg-white p-3 shadow-2xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1B5E20] text-white">
                <Smartphone className="h-5.5 w-5.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[1rem] font-bold text-[#07122B] leading-tight">Mobile App</span>
                <span className="text-[0.82rem] text-gray-500 leading-tight">Traffic</span>
              </div>
            </div>

            {/* Ads / Lead Sources Card */}
            <div className="flex h-[68px] w-[210px] items-center gap-3 rounded-xl border border-green-200/80 bg-white p-3 shadow-2xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1B5E20] text-white">
                <Megaphone className="h-5.5 w-5.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[1rem] font-bold text-[#07122B] leading-tight">Ads / Lead Sources</span>
                <span className="text-[0.82rem] text-gray-500 leading-tight">Lead Generation</span>
              </div>
            </div>
          </div>

          {/* SVG Connector Lines: 4 lines merge into 1 arrow */}
          <div className="relative w-[65px] h-[352px] -ml-3">
            <svg className="w-full h-full" viewBox="0 0 65 352" fill="none">
              {/* Line from Card 1 → right, down to merge */}
              <path d="M 3 34 L 38 34 L 38 176" stroke="#4CAF50" strokeWidth="1.5" />
              {/* Line from Card 2 → right, down to merge */}
              <path d="M 3 122 L 28 122 L 28 176" stroke="#4CAF50" strokeWidth="1.5" />
              {/* Line from Card 3 → right, up to merge */}
              <path d="M 3 230 L 28 230 L 28 176" stroke="#4CAF50" strokeWidth="1.5" />
              {/* Line from Card 4 → right, up to merge */}
              <path d="M 3 318 L 38 318 L 38 176" stroke="#4CAF50" strokeWidth="1.5" />
              {/* Merged horizontal arrow line */}
              <path d="M 28 176 L 58 176" stroke="#4CAF50" strokeWidth="1.5" />
              {/* Arrow head */}
              <polygon points="56,170 65,176 56,182" fill="#4CAF50" />
            </svg>
          </div>
          </div>
          <span className="-ml-12 mt-3 text-center text-[1rem] font-black text-[#07122B]">
            Scattered Data Sources
          </span>
        </Reveal>

        {/* 2. VERTEX SUITE PLATFORM BOX */}
        <Reveal direction="up" delay={0.5} duration={0.9} amount={0.15} className="flex flex-col items-center text-center">
          <div className="relative h-[390px] w-[450px]">

            {/* Background SVG Dashed Orbit Circle */}
            <svg className="absolute inset-0 h-full w-full pointer-events-none z-0" viewBox="0 0 450 390" fill="none">
              <circle cx="225" cy="195" r="175" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="3 3" />
            </svg>

            {/* CENTER DOUBLE-RING CIRCULAR HUB */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex h-44 w-44 flex-col items-center justify-center rounded-full border border-blue-200 bg-white p-3 text-center shadow-md ring-4 ring-blue-100/80">
              <div className="flex flex-col items-center justify-center rounded-full p-4 h-full w-full bg-white">
                <img src={sitePath("/assets/images/logo.png")} alt="Vertex Suite" className="h-6 w-auto object-contain mb-0.5" />
                <span className="text-[0.85rem] font-black text-[#004CE8] leading-none">Vertex Suite</span>
                <span className="text-[0.8rem] font-bold text-[#07122B] leading-tight mt-0.5">Platform</span>
              </div>
            </div>

            {/* 8 RADIAL SURROUNDING FEATURE CARDS (z-20 white bg covers orbit line passing through them) — each reveals one by one, position stays fixed */}
            {/* 1. Top Left: Conversation Inbox */}
            <Reveal direction="center" delay={0.9} duration={0.5} amount={0.15} className="absolute top-[15px] left-[55px] z-20 flex h-[50px] w-[136px] items-center gap-1.5 rounded-[14px] border border-blue-200/90 bg-white p-2 shadow-2xs text-left">
              <MessageSquare className="h-6 w-6 text-blue-600 shrink-0 stroke-[2]" />
              <span className="text-[0.85rem] font-bold leading-tight text-slate-800">Conversation<br />Inbox</span>
            </Reveal>

            {/* 2. Top Right: Workflow Automation */}
            <Reveal direction="center" delay={1.05} duration={0.5} amount={0.15} className="absolute top-[15px] right-[55px] z-20 flex h-[50px] w-[136px] items-center gap-1.5 rounded-[14px] border border-blue-200/90 bg-white p-2 shadow-2xs text-left">
              <Workflow className="h-6 w-6 text-blue-600 shrink-0 stroke-[2]" />
              <span className="text-[0.85rem] font-bold leading-tight text-slate-800">Workflow<br />Automation</span>
            </Reveal>

            {/* 3. Upper Middle Left: Campaign Manager */}
            <Reveal direction="center" delay={1.2} duration={0.5} amount={0.15} className="absolute top-[115px] left-[2px] z-20 flex h-[50px] w-[136px] items-center gap-2.5 rounded-[14px] border border-blue-200/90 bg-white p-2 shadow-2xs text-left">
              <Megaphone className="h-6 w-6 text-blue-600 shrink-0 stroke-[2]" />
              <span className="text-[0.85rem] font-bold leading-tight text-slate-800">Campaign<br />Manager</span>
            </Reveal>

            {/* 4. Upper Middle Right: Lead Routing */}
            <Reveal direction="center" delay={1.35} duration={0.5} amount={0.15} className="absolute top-[115px] right-[2px] z-20 flex h-[50px] w-[136px] items-center gap-2.5 rounded-[14px] border border-blue-200/90 bg-white p-2 shadow-2xs text-left">
              <Share2 className="h-6 w-6 text-blue-600 shrink-0 stroke-[2]" />
              <span className="text-[0.85rem] font-bold leading-tight text-slate-800">Lead<br />Routing</span>
            </Reveal>

            {/* 5. Lower Middle Left: Integrations Layer */}
            <Reveal direction="center" delay={1.5} duration={0.5} amount={0.15} className="absolute top-[225px] left-[2px] z-20 flex h-[50px] w-[136px] items-center gap-2.5 rounded-[14px] border border-blue-200/90 bg-white p-2 shadow-2xs text-left">
              <Puzzle className="h-6 w-6 text-blue-600 shrink-0 stroke-[2]" />
              <span className="text-[0.85rem] font-bold leading-tight text-slate-800">Integrations<br />Layer</span>
            </Reveal>

            {/* 6. Lower Middle Right: Analytics Dashboard */}
            <Reveal direction="center" delay={1.65} duration={0.5} amount={0.15} className="absolute top-[225px] right-[2px] z-20 flex h-[50px] w-[136px] items-center gap-2.5 rounded-[14px] border border-blue-200/90 bg-white p-2 shadow-2xs text-left">
              <BarChart3 className="h-6 w-6 text-blue-600 shrink-0 stroke-[2]" />
              <span className="text-[0.85rem] font-bold leading-tight text-slate-800">Analytics<br />Dashboard</span>
            </Reveal>

            {/* 7. Bottom Left: Team Collaboration */}
            <Reveal direction="center" delay={1.8} duration={0.5} amount={0.15} className="absolute bottom-[15px] left-[55px] z-20 flex h-[50px] w-[136px] items-center gap-1.5 rounded-[14px] border border-blue-200/90 bg-white p-2 shadow-2xs text-left">
              <Users className="h-6 w-6 text-blue-600 shrink-0 stroke-[2]" />
              <span className="text-[0.85rem] font-bold leading-tight text-slate-800">Team<br />Collaboration</span>
            </Reveal>

            {/* 8. Bottom Right: Role-based Access */}
            <Reveal direction="center" delay={1.95} duration={0.5} amount={0.15} className="absolute bottom-[15px] right-[55px] z-20 flex h-[50px] w-[136px] items-center gap-1.5 rounded-[14px] border border-blue-200/90 bg-white p-2 shadow-2xs text-left">
              <Shield className="h-6 w-6 text-blue-600 shrink-0 stroke-[2]" />
              <span className="text-[0.85rem] font-bold leading-tight text-slate-800">Role-based<br />Access</span>
            </Reveal>

          </div>
          <span className="mt-3 max-w-[280px] text-center text-[1rem] font-black text-[#07122B]">
            AI-powered automation & conversational platform
          </span>
        </Reveal>

        {/* CONNECTOR ARROW 2 -> 3 */}
        <Reveal direction="up" delay={2.1} duration={0.6} amount={0.15} className="flex items-center gap-0 mx-0.5">
          <div className="w-8 h-[2px] bg-[#2563EB] border-t-2 border-dashed border-[#2563EB]"></div>
          <ArrowRight className="h-9 w-9 text-[#2563EB] stroke-[2.5] -ml-1" />
        </Reveal>

        {/* 3. WHATSAPP BUSINESS API GREEN BOX */}
        <Reveal direction="up" delay={2.3} duration={0.9} amount={0.15} className="flex flex-col items-center text-center">
          <div className="relative flex h-[350px] w-[340px] flex-col items-center justify-between rounded-[28px] border-2 border-emerald-400 bg-white p-3.5 shadow-[0_12px_36px_rgba(16,185,129,0.1)]">
            
            {/* Background SVG Dashed Connector Lines (Circle dots sitting right next to card outer edges) */}
            <svg className="absolute inset-0 h-full w-full pointer-events-none z-0" viewBox="0 0 340 350" fill="none">
              {/* Top Left: Messaging */}
              <path d="M 122 54 L 140 54 L 140 130" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="122" cy="54" r="3.5" fill="#10B981" />

              {/* Top Right: Templates */}
              <path d="M 218 54 L 200 54 L 200 130" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="218" cy="54" r="3.5" fill="#10B981" />

              {/* Middle Left: Buttons & Flows */}
              <path d="M 122 132 L 145 132" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="122" cy="132" r="3.5" fill="#10B981" />

              {/* Middle Right: Notifications */}
              <path d="M 218 132 L 195 132" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="218" cy="132" r="3.5" fill="#10B981" />

              {/* Bottom Left: Media */}
              <path d="M 62 242 L 62 205 L 155 205 L 155 155" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="62" cy="242" r="3.5" fill="#10B981" />

              {/* Bottom Center: Verification */}
              <path d="M 170 242 L 170 155" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="170" cy="242" r="3.5" fill="#10B981" />

              {/* Bottom Right: Payments */}
              <path d="M 278 242 L 278 205 L 185 205 L 185 155" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="278" cy="242" r="3.5" fill="#10B981" />
            </svg>

            {/* TOP ROW: Messaging & Templates */}
            <div className="relative z-10 flex w-full justify-between px-1">
              <div className="flex h-20 w-24 flex-col items-center justify-center rounded-[16px] border border-emerald-200 bg-white p-2 shadow-xs">
                <MessageSquare className="h-6 w-6 text-emerald-600 stroke-[2]" />
                <span className="mt-1 text-[0.82rem] font-bold text-slate-800">Messaging</span>
              </div>

              <div className="flex h-20 w-24 flex-col items-center justify-center rounded-[16px] border border-emerald-200 bg-white p-2 shadow-xs">
                <FileText className="h-6 w-6 text-emerald-600 stroke-[2]" />
                <span className="mt-1 text-[0.82rem] font-bold text-slate-800">Templates</span>
              </div>
            </div>

            {/* MIDDLE ROW: Buttons & Flows | CENTER API HUB | Notifications */}
            <div className="relative z-10 flex w-full items-center justify-between px-1">
              <div className="flex h-20 w-24 -translate-y-7 flex-col items-center justify-center rounded-[16px] border border-emerald-200 bg-white p-1.5 shadow-xs text-center">
                <MousePointerClick className="h-5.5 w-5.5 text-emerald-600 stroke-[2]" />
                <span className="mt-1 text-[0.77rem] font-bold leading-tight text-slate-800">Buttons & Flows</span>
              </div>

              {/* CENTER HUB WITH WHATSAPP LOGO ONLY */}
              <div className="relative z-10 flex -translate-y-7 flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-emerald-600 bg-white text-emerald-600 shadow-md">
                  <MessageCircle className="h-8 w-8 stroke-[2.4]" />
                </div>
              </div>

              <div className="flex h-20 w-24 -translate-y-7 flex-col items-center justify-center rounded-[16px] border border-emerald-200 bg-white p-1.5 shadow-xs text-center">
                <div className="relative">
                  <Bell className="h-5.5 w-5.5 text-emerald-600 stroke-[2]" />
                  <span className="absolute -right-1.5 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-600 text-[0.65rem] font-black text-white">1</span>
                </div>
                <span className="mt-1 text-[0.77rem] font-bold leading-tight text-slate-800">Notifications</span>
              </div>
            </div>

            {/* BOTTOM ROW: Media | Verification (Center) | Payments */}
            <div className="relative z-10 flex w-full items-end justify-between px-1">
              <div className="flex h-20 w-24 flex-col items-center justify-center rounded-[16px] border border-emerald-200 bg-white p-2 shadow-xs">
                <ImageIcon className="h-6 w-6 text-emerald-600 stroke-[2]" />
                <span className="mt-1 text-[0.82rem] font-bold text-slate-800">Media</span>
              </div>

              <div className="flex h-20 w-24 flex-col items-center justify-center rounded-[16px] border border-emerald-200 bg-white p-2 shadow-xs">
                <ShieldCheck className="h-6 w-6 text-emerald-600 stroke-[2]" />
                <span className="mt-1 text-[0.82rem] font-bold text-slate-800">Verification</span>
              </div>

              <div className="flex h-20 w-24 flex-col items-center justify-center rounded-[16px] border border-emerald-200 bg-white p-2 shadow-xs">
                <CreditCard className="h-6 w-6 text-emerald-600 stroke-[2]" />
                <span className="mt-1 text-[0.82rem] font-bold text-slate-800">Payments</span>
              </div>
            </div>

          </div>
          <span className="mt-3 text-center text-[1rem] font-black text-[#07122B]">
            Official WhatsApp API Engine
          </span>
        </Reveal>

        {/* CONNECTOR ARROW 3 -> 4 */}
        <Reveal direction="up" delay={2.9} duration={0.6} amount={0.15} className="flex items-center gap-0 mx-0.5">
          <div className="w-8 h-[2px] bg-[#10B981] border-t-2 border-dashed border-[#10B981]"></div>
          <ArrowRight className="h-9 w-9 text-[#10B981] stroke-[2.5] -ml-1" />
        </Reveal>

        {/* 4. CUSTOMER CONVERSATION RIGHT BOX */}
        <Reveal direction="up" delay={3.1} duration={0.9} amount={0.15} className="flex flex-col items-center text-center">
          <div className="relative flex h-[380px] w-[340px] flex-col items-center justify-between rounded-[28px] border-2 border-blue-300 bg-white p-3.5 shadow-[0_12px_36px_rgba(15,23,42,0.06)] overflow-hidden">
            
            {/* Header */}
            <h4
              className="relative z-10 mt-1 !text-[1.45rem] font-bold !text-[#004CE8] tracking-tight"
              style={{ color: "#004CE8" }}
            >
              Customer Conversation
            </h4>

            {/* Background SVG Journey Track Dashed Line with Blue Dots */}
            <svg className="absolute inset-0 h-full w-full pointer-events-none z-0" viewBox="0 0 340 350" fill="none">
              {/* Complete Symmetrical Loop Track Line */}
              <path d="M 30 78 L 310 78 Q 324 78 324 92 L 324 206 Q 324 220 310 220 L 30 220 Q 16 220 16 206 L 16 92 Q 16 78 30 78 Z" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="3 3" />
              
              {/* Blue Connecting Dot Nodes */}
              <circle cx="95" cy="78" r="3.5" fill="#2563EB" />
              <circle cx="170" cy="78" r="3.5" fill="#2563EB" />
              <circle cx="245" cy="78" r="3.5" fill="#2563EB" />

              <circle cx="95" cy="220" r="3.5" fill="#2563EB" />
              <circle cx="170" cy="220" r="3.5" fill="#2563EB" />
              <circle cx="245" cy="220" r="3.5" fill="#2563EB" />
            </svg>

            {/* ROW 1: 4 Nodes */}
            <div className="relative z-10 grid grid-cols-4 gap-1 w-full px-1 items-start text-center">
              {/* Node 1: Lead Capture */}
              <div className="flex flex-col items-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-2xs">
                  <UserPlus className="h-5.5 w-5.5 stroke-[1.8]" />
                </div>
                <span className="mt-1 text-[0.77rem] font-bold leading-tight text-slate-800">Lead Capture</span>
                <span className="mt-3 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-0.5 text-[0.7rem] font-extrabold text-emerald-700 whitespace-nowrap">New Lead</span>
              </div>

              {/* Node 2: Product Discovery */}
              <div className="flex flex-col items-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-2xs">
                  <Search className="h-5.5 w-5.5 stroke-[1.8]" />
                </div>
                <span className="mt-1 text-[0.77rem] font-bold leading-tight text-slate-800">Product Discovery</span>
                <div className="mt-3 flex h-5.5 w-5.5 items-center justify-center rounded-full border border-emerald-300 bg-emerald-50 text-[0.7rem] font-black text-emerald-600">✓</div>
              </div>

              {/* Node 3: Bookings */}
              <div className="flex flex-col items-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-2xs">
                  <CalendarDays className="h-5.5 w-5.5 stroke-[1.8]" />
                </div>
                <span className="mt-1 text-[0.77rem] font-bold leading-tight text-slate-800">Bookings</span>
                <div className="mt-3 flex h-5.5 w-5.5 items-center justify-center rounded-full border border-emerald-300 bg-emerald-50 text-[0.7rem] font-black text-emerald-600">✓</div>
              </div>

              {/* Node 4: Support Resolution */}
              <div className="flex flex-col items-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-2xs">
                  <Headset className="h-5.5 w-5.5 stroke-[1.8]" />
                </div>
                <span className="mt-1 text-[0.77rem] font-bold leading-tight text-slate-800">Support Resolution</span>
                <div className="mt-3 flex h-5.5 w-5.5 items-center justify-center rounded-full border border-emerald-300 bg-emerald-50 text-[0.7rem] font-black text-emerald-600">✓</div>
              </div>
            </div>

            {/* ROW 2: 4 Nodes */}
            <div className="relative z-10 grid grid-cols-4 gap-1 w-full px-1 items-start text-center mb-1">
              {/* Node 5: Payments Completed */}
              <div className="flex flex-col items-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-2xs">
                  <CreditCard className="h-5.5 w-5.5 stroke-[1.8]" />
                </div>
                <span className="mt-1 text-[0.77rem] font-bold leading-tight text-slate-800">Payments Completed</span>
                <span className="mt-3 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-0.5 text-[0.7rem] font-extrabold text-emerald-700 whitespace-nowrap">Paid</span>
              </div>

              {/* Node 6: Order Updates */}
              <div className="flex flex-col items-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-2xs">
                  <Truck className="h-5.5 w-5.5 stroke-[1.8]" />
                </div>
                <span className="mt-1 text-[0.77rem] font-bold leading-tight text-slate-800">Order Updates</span>
                <span className="mt-3 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-0.5 text-[0.7rem] font-extrabold text-emerald-700 whitespace-nowrap">In Transit</span>
              </div>

              {/* Node 7: Onboarding / Verification */}
              <div className="flex flex-col items-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-2xs">
                  <ShieldCheck className="h-5.5 w-5.5 stroke-[1.8]" />
                </div>
                <span className="mt-1 text-[0.77rem] font-bold leading-tight text-slate-800">Onboarding / Verification</span>
                <div className="mt-3 flex h-5.5 w-5.5 items-center justify-center rounded-full border border-emerald-300 bg-emerald-50 text-[0.7rem] font-black text-emerald-600">✓</div>
              </div>

              {/* Node 8: Feedback Collection */}
              <div className="flex flex-col items-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-200 bg-white text-blue-600 shadow-2xs">
                  <Star className="h-5.5 w-5.5 stroke-[1.8]" />
                </div>
                <span className="mt-1 text-[0.77rem] font-bold leading-tight text-slate-800">Feedback Collection</span>
                <span className="mt-3 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-0.5 text-[0.7rem] font-extrabold text-emerald-700 whitespace-nowrap">Completed</span>
              </div>
            </div>

          </div>
          <span className="mt-3 text-center text-[1rem] font-black text-[#07122B]">
            Automated Customer Journey
          </span>
        </Reveal>

      </div>
    </div>
  );
}

export default function WhatsAppBusinessApi() {


  const [hoveredCard, setHoveredCard] = useState(null);
  const [showStickyCta, setShowStickyCta] = useState(true);

  /* Phone: the hero CTAs live in a fixed bar at the bottom of the screen. It
     slides away near the end of the page so it never sits over the footer. */
  useEffect(() => {
    const update = () => {
      const scrolledToEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 260;
      setShowStickyCta(!scrolledToEnd);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Typewriter effect for hero heading rotating word.
  // The leading "C" stays static; only the suffix types/deletes.
  const typewriterWords = ["onversations", "ampaigns", "licks"];
  const [twText, setTwText] = useState(typewriterWords[0]);
  const [twWordIndex, setTwWordIndex] = useState(0);
  const [twDeleting, setTwDeleting] = useState(false);

  useEffect(() => {
    const currentWord = typewriterWords[twWordIndex];
    let delay;

    if (!twDeleting && twText === currentWord) {
      // Finished typing → pause before deleting
      delay = 1600;
      const t = setTimeout(() => setTwDeleting(true), delay);
      return () => clearTimeout(t);
    }

    if (twDeleting && twText === "") {
      // Finished deleting → move to next word
      const t = setTimeout(() => {
        setTwDeleting(false);
        setTwWordIndex((i) => (i + 1) % typewriterWords.length);
      }, 350);
      return () => clearTimeout(t);
    }

    // Typing or deleting one character
    delay = twDeleting ? 60 : 110;
    const t = setTimeout(() => {
      setTwText((prev) =>
        twDeleting
          ? currentWord.slice(0, prev.length - 1)
          : currentWord.slice(0, prev.length + 1)
      );
    }, delay);
    return () => clearTimeout(t);
  }, [twText, twDeleting, twWordIndex]);

  const mobileScrollRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleMobileScroll = (e) => {
    const el = e.currentTarget;
    const first = el.children[0];
    if (!first) return;
    const gap = parseFloat(window.getComputedStyle(el).columnGap || "0") || 0;
    const slideW = first.getBoundingClientRect().width + gap;
    if (slideW <= 0) return;
    setActiveSlide(Math.round(el.scrollLeft / slideW));
  };

  const goToSlide = (i) => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const first = el.children[0];
    if (!first) return;
    const gap = parseFloat(window.getComputedStyle(el).columnGap || "0") || 0;
    const slideW = first.getBoundingClientRect().width + gap;
    el.scrollTo({ left: i * slideW, behavior: "smooth" });
  };

  const shiballFlowRef = useRef(null);
  const shiballAnimationHasPlayedRef = useRef(false);
  const [shiballCardsFlipped, setShiballCardsFlipped] = useState(false);

  useEffect(() => {
    const section = shiballFlowRef.current;
    if (!section || shiballAnimationHasPlayedRef.current) return;

    const playShiballAnimation = () => {
      if (shiballAnimationHasPlayedRef.current) return;

      shiballAnimationHasPlayedRef.current = true;
      setShiballCardsFlipped(true);
    };

    const isSectionVisible = () => {
      const rect = section.getBoundingClientRect();
      const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
      const visibleRatio = visibleHeight / rect.height;
      return visibleRatio >= 0.35;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          !entry.isIntersecting ||
          entry.intersectionRatio < 0.35 ||
          shiballAnimationHasPlayedRef.current
        ) {
          return;
        }

        playShiballAnimation();
        observer.disconnect();
      },
      {
        threshold: 0.35,
      }
    );

    observer.observe(section);

    let rafId = null;
    const handleScroll = () => {
      if (rafId || shiballAnimationHasPlayedRef.current) return;

      rafId = requestAnimationFrame(() => {
        rafId = null;
        if (!isSectionVisible()) return;

        playShiballAnimation();
        observer.disconnect();
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", handleScroll);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const omnichannelCards = [
    {
      number: "01",
      title: "Zero Wait Time",
      subtitle: "Customers get instant replies without queues, delays, or manual follow-ups.",
      cta: "Faster response times",
      steps: [
        {
          icon: Zap,
          label: "Common questions are answered instantly",
          text: "Common questions are answered instantly",
        },
        {
          icon: ClipboardCheck,
          label: "Order and booking updates are shared in real time",
          text: "Order and booking updates are shared in real time",
        },
        {
          icon: RotateCcw,
          label: "24/7 response automation",
          text: "24/7 response automation",
        },
      ],
    },
    {
      number: "02",
      title: "Connected Journey",
      subtitle: "Customers can discover you anywhere and continue the conversation on WhatsApp.",
      cta: "Higher lead conversion",
      steps: [
        {
          icon: Globe2,
          label: "Starts from ads, website, QR or social media",
          text: "Starts from ads, website, QR or social media",
        },
        {
          icon: MessageCircle,
          label: "Conversation continues on WhatsApp",
          text: "Conversation continues on WhatsApp",
        },
        {
          icon: UserCheck,
          label: "Lead capture happens without drop-offs",
          text: "Lead capture happens without drop-offs",
        },
      ],
    },
    {
      number: "03",
      title: "Smart Routing",
      subtitle: "Customers reach the right team faster with intelligent flows.",
      cta: "Better team efficiency",
      steps: [
        {
          icon: Zap,
          label: "Incoming chats are sorted automatically",
          text: "Incoming chats are sorted automatically",
        },
        {
          icon: ClipboardCheck,
          label: "Priority requests move to the right agent",
          text: "Priority requests move to the right agent",
        },
        {
          icon: RotateCcw,
          label: "Follow-ups continue without manual tracking",
          text: "Follow-ups continue without manual tracking",
        },
      ],
    },
    {
      number: "04",
      title: "Rich Engagement",
      subtitle: "Interactive conversations help customers take action quickly.",
      cta: "Higher customer engagement",
      steps: [
        {
          icon: Zap,
          label: "Buttons guide users to the next step",
          text: "Buttons guide users to the next step",
        },
        {
          icon: ClipboardCheck,
          label: "Media and templates make replies clearer",
          text: "Media and templates make replies clearer",
        },
        {
          icon: RotateCcw,
          label: "Campaign responses stay easy to manage",
          text: "Campaign responses stay easy to manage",
        },
      ],
    },
    {
      number: "05",
      title: "Always-On Scale",
      subtitle: "Automation keeps your business responsive after hours.",
      cta: "Consistent support quality",
      steps: [
        {
          icon: RotateCcw,
          label: "Automated journeys run around the clock",
          text: "Automated journeys run around the clock",
        },
        {
          icon: Zap,
          label: "Important updates are delivered instantly",
          text: "Important updates are delivered instantly",
        },
        {
          icon: ClipboardCheck,
          label: "Teams get clean context before handoff",
          text: "Teams get clean context before handoff",
        },
      ],
    },
  ];

  const apiFeatureCards = [
    {
      number: "01",
      title: (
        <>
          Talk <span className="text-green-600">Beyond</span> Text
        </>
      ),
    description:
  "Customers don’t just type anymore.\n\nThey can connect instantly through voice or video interactions,\nmaking support, consultation, and communication more human and direct.",
think: "support call inside chat",
image: sitePath("/assets/images/first.webp"),
imageAlt: "WhatsApp voice and video calling experience",
    },
    {
      number: "02",
      title: (
        <>
          Pay <span className="text-green-600">Without Leaving</span>
          <br />
          the Conversation
        </>
      ),
      description:
        "No redirects. No friction.\n\nCustomers can complete payments directly inside WhatsApp,\nturning conversations into instant transactions.",
      think: "order → pay → confirm → done",
      image: sitePath("/assets/images/02 (3).png"),
      imageAlt: "WhatsApp payment workflow",
    },
    {
      number: "03",
      title: (
        <>
          <span className="text-green-600">Fill, Submit, Complete</span>
          <br />- Inside Chat
        </>
      ),
      description:
        "Forms are no longer separate pages.\n\nCollect details, bookings, feedback, or applications\nthrough interactive flows directly within WhatsApp conversations.",
      think: "lead capture inside chat",
      image: sitePath("/assets/images/03.png"),
      imageAlt: "WhatsApp form workflow",
    },
    {
      number: "04",
      title: (
        <>
          Launch Experiences
          <br />
          <span className="text-green-600">Beyond the Chat</span>
        </>
      ),
      description:
        "Some journeys need more than messages.\n\nOpen websites, storefronts, booking systems, or service portals directly inside WhatsApp - without forcing customers to switch apps.",
      think: "No app switching",
      image: sitePath("/assets/images/medicare%20(1).webp"),
      imageAlt: "WhatsApp interactive shopping workflow",
    },
    {
      number: "05",
      title: (
        <>
          Conversations Powered by AI
          <br />
          <span className="text-green-600">Inside WhatsApp</span>
        </>
      ),
      description:
        "Customers expect instant answers, any time of the day.\n\nAI-powered assistants can understand intent, answer questions, guide users, and complete tasks through natural conversations that feel human, not scripted.",
      think: "a virtual team member available 24/7",
      image: sitePath("/assets/images/05.png"),
      imageAlt: "WhatsApp AI conversation workflow",
    },
  ];

  const businessSystemsFlow = [
    { icon: User, label: "CRM", value: "Customer data" },
    { icon: Globe2, label: "Website", value: "Forms" },
    { icon: Smartphone, label: "Mobile App", value: "Traffic" },
    { icon: Megaphone, label: "Ads / Lead Sources", value: "Lead Generation" },
  ];

  const vertexPlatformFlow = [
    { icon: MessageSquare, label: "Conversation Inbox" },
    { icon: Workflow, label: "Workflow Automation" },
    { icon: Megaphone, label: "Campaign Manager" },
    { icon: Share2, label: "Lead Routing" },
    { icon: Puzzle, label: "Integrations Layer" },
    { icon: BarChart3, label: "Analytics Dashboard" },
    { icon: Users, label: "Team Collaboration" },
    { icon: Shield, label: "Role-based Access" },
  ];

  const whatsappApiFlow = [
    { icon: MessageSquare, label: "Messaging" },
    { icon: ClipboardCheck, label: "Templates" },
    { icon: MousePointerClick, label: "Interactive Buttons" },
    { icon: Workflow, label: "Flow / Forms" },
    { icon: Bell, label: "Notifications" },
    { icon: ImageIcon, label: "Media & Documents" },
    { icon: CreditCard, label: "Payments" },
    { icon: ShieldCheck, label: "Verification" },
  ];

  const customerConversationFlow = [
    { icon: UserPlus, label: "Lead Capture" },
    { icon: Search, label: "Product Discovery" },
    { icon: CalendarDays, label: "Bookings" },
    { icon: UserCheck, label: "Support Resolution" },
    { icon: CreditCard, label: "Payments Completed" },
    { icon: Truck, label: "Order Updates" },
    { icon: ShieldCheck, label: "Onboarding / Verification" },
    { icon: Star, label: "Feedback Collection" },
  ];

  const systemFlowColumns = [
    {
      key: "business",
      title: "Business Systems",
      cols: 1,
      items: businessSystemsFlow,
    },
    {
      key: "platform",
      title: "Vertex Suite Platform",
      subtitle: "(Automation + Campaigns + Routing + Analytics)",
      cols: 2,
      items: vertexPlatformFlow,
    },
    {
      key: "whatsapp",
      title: "WhatsApp Business API",
      cols: 2,
      items: whatsappApiFlow,
    },
    {
      key: "conversation",
      title: "Customer Conversation",
      cols: 1,
      items: customerConversationFlow,
    },
  ];

  return (
    <>
    <main className="whatsapp-business-api-page w-full overflow-x-clip bg-white">
      {/* ================= SECTION 1: HERO ================= */}
      <section
        className="relative flex min-h-screen items-center overflow-hidden bg-[#f7faf7] px-4 pb-[70px] pt-[35px] sm:px-8 lg:px-12 xl:px-20 xl:pt-[90px] max-md:pb-[50px] max-md:min-h-0"
      >
        <div className="relative z-10 mx-auto w-full max-w-[1600px]">
          <div className="grid grid-cols-1 items-center gap-6 text-left md:gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 2xl:gap-12">
            {/* Left Content Column */}
            <div className="mx-auto flex w-full max-w-[760px] flex-col items-start gap-7 max-md:order-2 max-md:gap-5 lg:mx-0 lg:max-w-[720px] lg:translate-x-10 lg:-translate-y-16">
              <div className="inline-flex w-fit items-center gap-2 rounded-[10px] border border-white/50 bg-white/25 px-3 py-2 text-[0.72rem] font-semibold tracking-[0.04em] text-green-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_10px_28px_rgba(15,23,42,0.10)] ring-1 ring-white/30 backdrop-blur-lg sm:text-[0.9rem]">
                <img
                  src={sitePath("/assets/images/whatsapp-icon.png")}
                  alt="WhatsApp"
                  className="h-5 w-5 object-contain"
                />
                WhatsApp Business API
              </div>

              <div className="mt-6 flex w-full flex-col gap-1 max-md:mt-3">
                <h1 className="mb-0 flex w-full min-h-[1.05em] items-center justify-start whitespace-nowrap pt-0 text-left !text-[clamp(2.25rem,4vw,2.986rem)] font-extrabold leading-[1.05] tracking-tight text-[#292929]">
                  <span className="font-extrabold" style={{ fontFamily: '"Manrope", sans-serif' }}>
                    C{twText}
                  </span>
                  <span
                    aria-hidden="true"
                    className="tw-caret ml-1 inline-block w-[3px] self-stretch rounded-full bg-[#292929] md:w-[4px]"
                  />
                </h1>

                <h1 className="mb-0 w-full whitespace-nowrap text-left !text-[clamp(2.25rem,4vw,2.986rem)] font-extrabold leading-[1.05] tracking-tight text-[#292929]">
                  That Convert on <span className="text-green-600">WhatsApp</span>
                </h1>
                  </div>
                  <div className="flex max-w-[690px] flex-col gap-1 text-left">
                    <p className="block max-w-[690px] text-left !text-[1.12rem] font-normal leading-[1.65] text-[#5B667A] xl:!text-[1.2rem] max-md:!text-[1rem] max-md:leading-[1.6]">
                      Keep every customer step connected, from enquiry to action, without channel drop-offs. Automate chats, support, and customer journeys with{" "}
                      <span className="whitespace-nowrap">WhatsApp Business API.</span>
                    </p>
                  </div>

              {/* Hero stats */}
              <div className="mt-2 grid w-full max-w-[640px] grid-cols-2 gap-3.5 max-md:gap-2">
                {[
                  { value: "5M+", label: "Users Engaged", color: "#059669" },
                  { value: "3M+", label: "Citizens Served Last Year", color: "#059669" },
                  { value: "95%", label: "Message Delivery", color: "#059669" },
                  { value: "3X", label: "Faster Response", color: "#059669" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="flex min-h-[96px] w-full flex-col items-start justify-center gap-1.5 rounded-[8px] border border-white/15 bg-white pl-7 pr-2 max-md:min-h-0 max-md:items-start max-md:justify-center max-md:gap-0.5 max-md:rounded-[14px] max-md:border-[#E4E9EE] max-md:bg-white max-md:px-4 max-md:py-4 max-md:text-left max-md:shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
                  >
                    <div className="flex translate-y-2 flex-col gap-1.5 max-md:translate-y-0 max-md:items-start max-md:gap-0.5 max-md:text-left">
                      <span
                        className="mt-1 text-[2.15rem] font-extrabold leading-none max-md:mt-0 max-md:text-[1.55rem]"
                        style={{ color: s.color }}
                      >
                        {s.value}
                      </span>
                      <span className="min-h-[2.1em] !text-[1.06rem] font-medium leading-tight text-[#5B667A] xl:!text-[1.14rem] max-md:min-h-0 max-md:!text-[0.86rem] max-md:leading-snug">
                        {s.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Phone shows these as a fixed bar at the bottom of the page instead. */}
              <div className="mt-6 flex items-center justify-start gap-3 max-md:hidden">
                {/* BUTTON 1 */}
                <Link
                  to="/signup"
                  className="roll-btn group inline-flex items-center justify-center overflow-hidden rounded-[10px] border-2 border-green-600 bg-green-600 px-11 py-2.5 text-[1rem] font-semibold text-white transition-all duration-300 hover:border-green-600 hover:bg-green-600 hover:text-white max-sm:w-full"
                >
                  <span className="roll-content">
                    <span className="roll-content-main">
                      <span>Start Free Trial</span>
                      <ArrowRight size={20} strokeWidth={2.2} />
                    </span>

                    <span className="roll-content-hover">
                      <span>Start Free Trial</span>
                      <ArrowRight size={20} strokeWidth={2.2} />
                    </span>
                  </span>
                </Link>

                {/* BUTTON 2 */}
                <Link
                  to="/contact"
                  className="roll-btn group inline-flex items-center justify-center overflow-hidden rounded-[10px] border-2 border-green-600 bg-white px-7 py-2.5 text-[1rem] font-semibold !text-green-600 transition-all duration-300 hover:bg-green-600 hover:!text-green-600 max-sm:w-full"
                >
                  <span className="roll-content">
                    <span className="roll-content-main">
                      <span>Book a Demo</span>
                      <CalendarDays size={26} strokeWidth={1.6} />
                    </span>

                    <span className="roll-content-hover">
                      <span>Book a Demo</span>
                      <CalendarDays size={26} strokeWidth={1.6} />
                    </span>
                  </span>
                </Link>

                <style>
                  {`
      .tw-caret {
        animation: twBlink 1s steps(1) infinite;
      }
      @keyframes twBlink {
        0%, 50% { opacity: 1; }
        50.01%, 100% { opacity: 0; }
      }
    `}
                </style>
              </div>
            </div>

            {/* Right Hero Images - Animated feature section */}
            <div className="wbapi-hero-visual-static relative flex min-h-[420px] w-full items-center justify-center max-md:order-1 sm:min-h-[480px] md:min-h-[540px] xl:min-h-[620px]">
              <AnimatedFeatureSection />
            </div>
            {/* legacy hero visual removed — replaced by AnimatedFeatureSection */}
            {false && (
            <div className="relative flex min-h-[620px] w-full items-center justify-center">
              {/* Main Big Image */}
              <img
                src={sitePath("/assets/images/1 (1).png")}
                alt="WhatsApp hero visual"
                className="absolute max-w-none object-contain"
                style={{
                  width: "650px",
                  minWidth: "800px",
                  height: "auto",
                  top: "30px",
                  left: "30px",
                  zIndex: 2,
                  transform: "scale(1.15)",
                  transformOrigin: "center",
                }}
              />

              <svg
                aria-hidden="true"
                className="absolute max-w-none overflow-hidden"
                viewBox="0 0 4046 2832"
                style={{
                  width: "650px",
                  minWidth: "800px",
                  height: "auto",
                  top: "30px",
                  left: "30px",
                  zIndex: 4,
                  transform: "scale(1.15)",
                  transformOrigin: "center",
                  pointerEvents: "none",
                }}
              >
                <defs>
                  <radialGradient id="whatsappHeroPulseGradient" cx="38%" cy="34%" r="65%">
                    <stop offset="0%" stopColor="#F0FFF6" />
                    <stop offset="42%" stopColor="#44FF99" />
                    <stop offset="100%" stopColor="#25D366" />
                  </radialGradient>

                  <filter id="whatsappHeroPulseGlow" x="-180%" y="-180%" width="460%" height="460%">
                    <feGaussianBlur stdDeviation="10" result="blur" />
                    <feColorMatrix
                      in="blur"
                      type="matrix"
                      values="0 0 0 0 0.08 0 0 0 0 0.85 0 0 0 0 0.36 0 0 0 0.7 0"
                      result="greenBlur"
                    />
                    <feMerge>
                      <feMergeNode in="greenBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  <path
                    id="whatsappHeroPulsePath"
                    d="M1810 260 L1810 160 Q1810 118 1852 118 C2130 118 2350 130 2530 184 C2350 130 2130 118 1852 118 Q1810 118 1810 160 L1810 760 Q1810 800 1770 800 L70 800 Q18 800 18 852 L18 1180 Q18 1228 66 1228 L490 1228 Q540 1228 540 1278 L540 2028 Q540 2078 590 2078 L742 2078 Q792 2078 792 2128 L792 2470 Q792 2670 992 2670 L3588 2670 Q3638 2670 3638 2620 L3638 1512 Q3638 1462 3588 1462 L3020 1462"
                    fill="none"
                  />

                  <mask
                    id="whatsappHeroPulseVisibleMask"
                    maskUnits="userSpaceOnUse"
                    x="0"
                    y="0"
                    width="4046"
                    height="2832"
                  >
                    <path
                      d="M2530 184 C2350 130 2130 118 1852 118 Q1810 118 1810 160 L1810 260"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="96"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M70 800 Q18 800 18 852 L18 1180 Q18 1228 66 1228 L490 1228 Q540 1228 540 1278 L540 1480"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="96"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M540 2028 Q540 2078 590 2078 L742 2078 Q792 2078 792 2128 L792 2470 Q792 2670 992 2670 L3588 2670 Q3638 2670 3638 2620 L3638 1512 Q3638 1462 3588 1462 L3020 1462"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="96"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </mask>
                </defs>

                <g filter="url(#whatsappHeroPulseGlow)">
                  <animateMotion dur="9s" repeatCount="indefinite" rotate="0">
                    <mpath href="#whatsappHeroPulsePath" />
                  </animateMotion>
                  <circle r="34" fill="#25D366" opacity="0.18" />
                  <circle r="24" fill="#25D366" opacity="0.36" />
                  <circle r="16" fill="#13C65B" />
                  <circle r="9" fill="url(#whatsappHeroPulseGradient)" />
                  <circle r="4" fill="#FFFFFF" opacity="0.92" />
                </g>
              </svg>

              <div
                className="whatsapp-logo-pulse absolute"
                style={{
                  width: "80px",
                  height: "80px",
                  top: "0px",
                  left: "230px",
                  zIndex: 5,
                }}
              >
                <span className="pulse-circle pulse-1"></span>
                <span className="pulse-circle pulse-2"></span>
                <span className="pulse-circle pulse-3"></span>

                <img
                  src={sitePath("/assets/images/ki.png")}
                  alt="WhatsApp"
                  className="relative z-10 h-full w-full max-w-none object-contain"
                />
              </div>
              <style>
                {`
    .whatsapp-logo-pulse {
      position: absolute;
      display: flex;
      align-items: center;
      justify-content: center;
      isolation: isolate;
      overflow: visible;
    }

    .whatsapp-logo-pulse .pulse-circle {
      position: absolute;
      inset: -8px;
      border-radius: 999px;
      background: rgba(37, 211, 102, 0.22);
      border: 1px solid rgba(37, 211, 102, 0.18);
      z-index: 1;
      animation: whatsappLogoPulse 2.7s ease-out infinite;
      filter: blur(0.2px);
    }

    .whatsapp-logo-pulse .pulse-1 {
      animation-delay: 0s;
      background: rgba(37, 211, 102, 0.28);
    }

    .whatsapp-logo-pulse .pulse-2 {
      animation-delay: 0.9s;
      background: rgba(37, 211, 102, 0.20);
    }

    .whatsapp-logo-pulse .pulse-3 {
      animation-delay: 1.8s;
      background: rgba(37, 211, 102, 0.14);
    }

    .whatsapp-logo-pulse img {
      position: relative;
      z-index: 5;
      filter: drop-shadow(0 10px 20px rgba(37, 211, 102, 0.25));
    }

    @keyframes whatsappLogoPulse {
      0% {
        transform: scale(0.7);
        opacity: 0.8;
      }

      45% {
        opacity: 0.38;
      }

      100% {
        transform: scale(2.05);
        opacity: 0;
      }
    }
  `}
              </style>
              {/* Small Image 2 */}
            </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= STACKED CARDS SECTION ================= */}
      <SaaSWebviewStackedFeatures />

      {/* ================= SECTION 4 ================= */}
  <section className="relative bg-[#fafcff] px-4 pt-20 pb-0">
  <div className="container relative z-10 text-center">

    <WhatsAppApiPinnedShowcase
      cards={apiFeatureCards}
      header={
        <>
          <Reveal>
            <h2 className="mx-auto w-full max-w-[1500px] text-center text-[clamp(2rem,4.2vw,4.2rem)] font-extrabold leading-[1.08] tracking-tight text-black 2xl:whitespace-nowrap">
              <span className="text-green-600">WhatsApp Business API </span> - The Engine Behind Scalable Conversation
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mx-auto mt-2 max-w-[920px] !text-[1.12rem] font-bold leading-[1.7] text-[#5B667A] xl:!text-[1.2rem] max-md:!text-[1rem]">
              Extend WhatsApp into a fully integrated business system - enabling voice, video, payments, forms and interactive workflows through powerful APIs.
            </p>
          </Reveal>
        </>
      }
    />
  </div>
</section>

    

      <section
        ref={shiballFlowRef}
        className="relative overflow-hidden bg-white px-4 py-24 text-center"
      >
        <div className="mx-auto w-full max-w-[1500px]">
          <Reveal>
            <h2 className="mx-auto w-full max-w-[1500px] text-center text-[clamp(2rem,4.2vw,4.2rem)] font-extrabold leading-[1.08] tracking-tight text-black 2xl:whitespace-nowrap">
              Connect Every Business System to{" "}
              <span className="text-green-600">WhatsApp Conversations</span>
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mx-auto mt-7 max-w-[1100px] !text-[1.12rem] font-medium leading-[1.75] text-[#5B6B84] xl:!text-[1.2rem] max-md:!text-[1rem]">
              Connect your internal systems with WhatsApp Business API so every lead, query, update, and payment can move through a clear customer journey.
            </p>
          </Reveal>

          <div className="mt-16 md:mt-20">
            <WhatsAppSystemFlowDiagramComponent />
          </div>
        </div>
      </section>

    

      <WhatsAppWorkflowCard />

      <WhatsAppFaqSection />

    </main>

    {/* Phone: sticky CTA bar. Sits outside <main> so the page's overflow
        clipping can never trap it. */}
    <div
      className={`fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-[#D7E8E1] bg-white/95 px-3 py-2.5 shadow-[0_-8px_24px_rgba(7,27,77,0.14)] backdrop-blur-md transition-transform duration-300 md:hidden ${
        showStickyCta ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <Link
        to="/signup"
        className="inline-flex flex-1 items-center justify-center gap-2 rounded-[9px]! border-2 border-green-600 bg-green-600 px-3 py-2.5 text-[0.9rem] font-semibold !text-white no-underline!"
      >
        <span>Start Free Trial</span>
        <ArrowRight size={16} />
      </Link>

      <Link
        to="/contact"
        className="inline-flex flex-1 items-center justify-center gap-2 rounded-[9px]! border-2 border-green-600 bg-white px-3 py-2.5 text-[0.9rem] font-semibold !text-green-600 no-underline!"
      >
        <span>Book a Demo</span>
        <CalendarDays size={18} strokeWidth={1.6} />
      </Link>
    </div>
    </>
  );


}

const whatsappFaqs = [
  {
    q: "Do I need approval to use WhatsApp Business API?",
    a: "Yes. WhatsApp requires businesses to apply and get approval before using the API. Vertex Suite helps streamline this entire process.",
  },
  {
    q: "Can I send marketing messages on WhatsApp?",
    a: "Yes, but only to users who have opted in. Messages must follow WhatsApp’s guidelines and approved templates.",
  },
  {
    q: "How is this different from the WhatsApp Business App?",
    a: "The app is designed for small-scale manual use. The API allows automation, integrations, and high-volume communication for growing businesses.",
  },
  {
    q: "How long does it take to get started?",
    a: "With Vertex Suite, businesses can get onboarded and start messaging within a few days, depending on approval timelines.",
  },
  {
    q: "Can I integrate this with my existing systems?",
    a: "Yes. Vertex Suite connects with CRMs, apps, websites, and backend systems to create a unified communication flow.",
  },
  {
    q: "Is customer data secure?",
    a: "Yes. WhatsApp uses end-to-end encryption, and Vertex Suite ensures secure handling of data and workflows.",
  },
  {
    q: "Can multiple team members handle conversations?",
    a: "Yes. Vertex Suite supports multi-agent access with roles, permissions, and collaboration features.",
  },
  {
    q: "Is this suitable for government or enterprise use?",
    a: "Yes. Vertex Suite is designed to support large-scale communication needs across enterprises, PSUs, and government services.",
  },
];

function WhatsAppFaqSection() {
  const [activeFaq, setActiveFaq] = useState(null);

  return (
    <section className="relative overflow-hidden bg-white pt-[90px] pb-[90px] max-md:pt-[35px] max-md:pb-[60px]">
      <div className="mx-auto w-full max-w-[1450px] px-2">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-[1200px] text-center">
          <Reveal>
           <h2 className="mx-auto max-w-[1320px] text-[clamp(1.15rem,3.4vw,2rem)] font-extrabold leading-[1.15] tracking-tight text-[#111827]">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mx-auto mt-4 max-w-none text-center !text-[1.12rem] font-medium leading-[1.75] text-[#5B6B84] xl:whitespace-nowrap xl:!text-[1.2rem] max-md:!text-[1rem]">
              Can’t find what you’re looking for? Our team is here to help you understand WhatsApp Business API and Vertex Suite better.
            </p>
          </Reveal>
        </div>

        {/* FAQ Accordion */}
        <div className="mx-auto flex w-full max-w-[1250px] flex-col gap-1">
          {whatsappFaqs.map((item, index) => {
            const isOpen = activeFaq === index;

            return (
              <Reveal
                key={index}
                direction="center"
                strength={0.6}
                delay={index * 0.07}
                duration={0.5}
                amount={0.3}
                className={`faq-moving-border group relative overflow-hidden rounded-[16px] border-none transition-all duration-300 ${
                  isOpen
                    ? "bg-white shadow-[0_14px_38px_rgba(15,23,42,0.055)]"
                    : "bg-[#EEFBF3]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  className="relative z-10 flex w-full items-center justify-between gap-5 px-8 py-3.5 text-left max-md:px-5 max-md:py-3.5"
                >
                  <span
                    className="flex-1 text-left text-[1.05rem] font-medium text-[#111827] max-md:text-[0.95rem]"
                  >
                    {item.q}
                  </span>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#111827] transition-all duration-300 max-md:h-9 max-md:w-9">
                    {isOpen ? <X size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="relative z-10 px-8 pb-[26px] max-md:px-5">
                    <p className="!mb-0 max-w-[1050px] text-left text-[0.95rem] leading-[1.6] text-[#4B5563] max-md:text-[0.86rem]">
                      {item.a}
                    </p>
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>

      </div>

      <style>
        {`
          .faq-moving-border::before {
            content: "";
            position: absolute;
            inset: 0;
            border-radius: 22px;
            padding: 2px;
            background: linear-gradient(
              90deg,
              transparent 0%,
              transparent 30%,
              rgba(255, 255, 255, 0.95) 50%,
              transparent 70%,
              transparent 100%
            );
            background-size: 220% 100%;
            opacity: 0;
            pointer-events: none;
            -webkit-mask:
              linear-gradient(#fff 0 0) content-box,
              linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            mask-composite: exclude;
          }

          .faq-moving-border:hover::before {
            opacity: 1;
            animation: faqBorderMove 1.4s linear infinite;
          }

          @keyframes faqBorderMove {
            0% {
              background-position: 220% 0;
            }
            100% {
              background-position: -220% 0;
            }
          }
        `}
      </style>
    </section>
  );
}
