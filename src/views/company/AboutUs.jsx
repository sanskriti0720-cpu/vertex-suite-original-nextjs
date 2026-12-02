"use client";

/* About Us — same green theme as Contact.jsx.
   Hero: pulsing rings at the center with the Vertex Suite logo, and
   social/messaging platform icons orbiting around it (the reference's
   girl replaced by the logo). Below: everything the platform does on
   those channels — marketing, commerce, support, reconciliation,
   reviews, leads, appointments, AI agents, ads — then mission, stats
   and a closing CTA.

   Wire as "/about" in the slug router. Put the logo at
   /public/assets/images/vertex-logo.png — a "V" monogram renders if
   the file is missing. */

import { sitePath } from "../../utils/sitePath.js";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Reveal from "../../components/Reveal";
import Link from "../../components/AppLink";
import {
  ArrowRight,
  Award,
  Bot,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  ClipboardList,
  Cloud,
  Eye,
  FileUp,
  Headphones,
  Headset,
  HeartPulse,
  GraduationCap,
  Landmark,
  Cpu,
  AlertTriangle,
  Loader2,
  Mail,
  Megaphone,
  MessageSquareText,
  Monitor,
  MousePointerClick,
  Package,
  ReceiptText,
  Send,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Share2,
  Smartphone,
  Sparkle,
  Sparkles,
  Star,
  Target,
  ThumbsUp,
  UploadCloud,
  Users,
  X,
  Zap,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaMicrosoft,
  FaSlack,
  FaWhatsapp,
} from "react-icons/fa6";

/* ── Layout shell — same rhythm as Contact.jsx / the navbar ────── */
const SHELL =
  "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20";

/* Keyframes for the hero: pulsing rings, slow orbit, gentle float. */
const ABOUT_CSS = `
@keyframes vs-pulse {
  0% { transform: scale(0.55); opacity: 0.9; }
  100% { transform: scale(1.25); opacity: 0; }
}
@keyframes vs-ring-pulse {
  0% {
    transform: scale(1);
    opacity: 0.72;
    filter: blur(0px) saturate(1.08);
  }
  58% {
    opacity: 0.26;
    filter: blur(0.8px) saturate(1.14);
  }
  100% {
    transform: scale(1.22);
    opacity: 0;
    filter: blur(2px) saturate(1.2);
  }
}

/* Frosted glass treatment for the rotary platform rings. */
.vs-frosted-ring {
  background:
    radial-gradient(circle at 50% 5%, rgba(255,255,255,0.62), rgba(255,255,255,0.16) 34%, rgba(255,255,255,0.06) 64%, rgba(255,255,255,0.12) 100%);
  backdrop-filter: blur(24px) saturate(155%);
  -webkit-backdrop-filter: blur(24px) saturate(155%);
}

.vs-frosted-ring::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 34;
  pointer-events: none;
  border-radius: inherit;
  background:
    linear-gradient(180deg, rgba(255,255,255,0.58) 0%, rgba(255,255,255,0.12) 16%, transparent 38%),
    radial-gradient(ellipse 70% 30% at 50% 3%, rgba(255,255,255,0.72), transparent 72%);
  opacity: 0.76;
}

.vs-frosted-ring::after {
  content: "";
  position: absolute;
  inset: 1px;
  z-index: 35;
  pointer-events: none;
  border-radius: inherit;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.92),
    inset 0 -1px 0 rgba(255,255,255,0.20),
    inset 0 0 28px 12px rgba(255,255,255,0.18);
}

.vs-glass-pulse {
  border: 1px solid rgba(255,255,255,0.48);
  backdrop-filter: blur(13px) saturate(145%);
  -webkit-backdrop-filter: blur(13px) saturate(145%);
  box-shadow:
    0 18px 48px rgba(15,23,42,0.08),
    inset 0 1px 0 rgba(255,255,255,0.72),
    inset 0 -1px 0 rgba(255,255,255,0.16),
    inset 0 0 24px 8px rgba(255,255,255,0.13);
}
@keyframes vs-orbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes vs-orbit-rev {
  from { transform: rotate(0deg); }
  to { transform: rotate(-360deg); }
}
@keyframes vs-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}
@keyframes vs-marquee-up {
  from { transform: translateY(0); } to { transform: translateY(-50%); }
}
@keyframes vs-marquee-down {
  from { transform: translateY(-50%); } to { transform: translateY(0); }
}
@keyframes vs-marquee-x {
  from { transform: translateX(0); } to { transform: translateX(-50%); }
}
@keyframes client-logo-marquee-left {
  from { transform: translateX(0); } to { transform: translateX(-50%); }
}
@keyframes vs-marquee-x-reverse {
  from { transform: translateX(-50%); } to { transform: translateX(0); }
}
@keyframes vs-core-capsules-ltr {
  from { transform: translate3d(-50%, 0, 0); }
  to { transform: translate3d(0, 0, 0); }
}
@keyframes vs-core-capsules-rtl {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-50%, 0, 0); }
}
@keyframes rating-thumb-float {
  0% { opacity: 0; transform: translateY(0) scale(0.72); }
  18% { opacity: var(--bubble-opacity, 0.72); transform: translateY(-40px) scale(0.96); }
  72% { opacity: var(--bubble-opacity, 0.72); transform: translateY(calc(var(--bubble-rise, -360px) * 0.72)) scale(1.04); }
  100% { opacity: 0; transform: translateY(var(--bubble-rise, -360px)) scale(1.12); }
}
@keyframes vs-progress {
  from { width: 0%; } to { width: 100%; }
}
.vs-marquee-zone:hover .vs-marquee-track,
.vs-marquee-paused .vs-marquee-track { animation-play-state: paused; }
.client-logo-marquee-track { animation-play-state: running; }
.review-marquee-zone:hover .review-marquee-track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .vs-anim { animation: none !important; }
}
.about-page .ps-section-heading {
  font-family: "Manrope", sans-serif;
}
@media (max-width: 768px) {
  .about-page .ps-section-heading {
    white-space: normal !important;
    font-size: clamp(1.45rem, 6.4vw, 2rem) !important;
    line-height: 1.2 !important;
  }
}
`;

/* Integration-diagram data: platform nodes around the centre pill,
   and three pillar cards below with mini UI mockups. */
const platformNodes = {
  left: [
    { icon: FaWhatsapp, label: "WhatsApp", color: "#25D366" },
    { icon: FaInstagram, label: "Instagram", color: "#E1306C" },
  ],
  right: [
    { icon: Mail, label: "Email", color: "#047857" },
    { icon: MessageSquareText, label: "SMS & RCS", color: "#0B4EA2" },
  ],
};

const pillars = [
  {
    icon: Megaphone,
    title: "Grow",
    copy: "Campaigns, click-to-chat ads and lead flows that fill the top of your funnel.",
    chips: [
      { icon: Megaphone, label: "Marketing" },
      { icon: MousePointerClick, label: "Ads & Attribution" },
      { icon: Users, label: "Lead Generation" },
    ],
    mock: "campaign",
  },
  {
    icon: ShoppingBag,
    title: "Sell & Collect",
    copy: "Catalogues, bookings and payment links — checkout happens inside the chat.",
    chips: [
      { icon: ShoppingBag, label: "Commerce" },
      { icon: ReceiptText, label: "Payments" },
      { icon: CalendarCheck, label: "Appointments" },
    ],
    mock: "payment",
  },
  {
    icon: Headset,
    title: "Support & Automate",
    copy: "AI agents answer first, humans take over with context, reviews close the loop.",
    chips: [
      { icon: Headset, label: "Support" },
      { icon: Bot, label: "AI Agents" },
      { icon: Star, label: "Reviews" },
    ],
    mock: "support",
  },
];

/* Why Vertex Suite — expandable vertical panels (fruits-accordion
   style). `word` is the giant background word on the open panel. */
const whyCards = [
  {
    title: "One inbox",
    word: "Unified",
    copy: "WhatsApp, Instagram, email, SMS and web chat land in a single shared inbox — one context, one history, no tab-hopping between five dashboards.",
    icon: Users,
    bg: "#EAFBF1",
    soft: "rgba(7,27,77,0.08)",
    text: "#071B4D",
    sub: "rgba(7,27,77,0.72)",
    word_color: "rgba(7,27,77,0.1)",
  },
  {
    title: "Meta Partner",
    word: "Official",
    copy: "Verified APIs, priority template approvals and early access to platform features — you build on official rails, not workarounds.",
    icon: ShieldCheck,
    bg: "#EAF3FF",
    soft: "rgba(7,27,77,0.1)",
    text: "#071B4D",
    sub: "rgba(7,27,77,0.72)",
    word_color: "rgba(7,27,77,0.12)",
  },
  {
    title: "AI that acts",
    word: "Agents",
    copy: "Agents that qualify leads, book slots, take payments and hand off to humans with full context — trained on your own data.",
    icon: Bot,
    bg: "#FFF4E5",
    soft: "rgba(7,27,77,0.1)",
    text: "#071B4D",
    sub: "rgba(7,27,77,0.72)",
    word_color: "rgba(7,27,77,0.12)",
  },
  {
    title: "Live in days",
    word: "Fast",
    copy: "Approvals, migration and templates handled end to end by a named specialist. Most teams send their first campaign within a week.",
    icon: Zap,
    bg: "#F3EFFF",
    soft: "rgba(7,27,77,0.1)",
    text: "#071B4D",
    sub: "rgba(7,27,77,0.72)",
    word_color: "rgba(7,27,77,0.12)",
  },
  {
    title: "Gov-grade",
    word: "Reliable",
    copy: "The same stack runs state helplines through festival-season peaks — India-hosted, audit-logged, DPA-backed.",
    icon: Award,
    bg: "#E8FAF8",
    soft: "rgba(7,27,77,0.12)",
    text: "#071B4D",
    sub: "rgba(7,27,77,0.75)",
    word_color: "rgba(7,27,77,0.14)",
  },
];

/* Trusted client logos. The SVG files include the full logo artwork/name. */
const achievements = [
  { title: "Government of Chhattisgarh", detail: "Government client", logo: sitePath("/assets/images/contactlogo1.svg"), fallbackLogo: sitePath("/assets/images/contactlogo1.webp") },
  { title: "Balmer Lawrie & Co. Ltd.", detail: "Enterprise client", logo: sitePath("/assets/images/contactlogo2.svg"), fallbackLogo: sitePath("/assets/images/contactlogo2.webp") },
  { title: "CHiPS", detail: "Government technology client", logo: sitePath("/assets/images/contactlogo3.svg"), fallbackLogo: sitePath("/assets/images/contactlogo3.webp") },
  { title: "CGPSC", detail: "Public sector client", logo: sitePath("/assets/images/contactlogo4.svg"), fallbackLogo: sitePath("/assets/images/contactlogo4.webp") },
  { title: "IFMIS, Finance Dept. CG", detail: "Finance department client", logo: sitePath("/assets/images/contactlogo5.svg"), fallbackLogo: sitePath("/assets/images/contactlogo5.webp") },
  ...Array.from({ length: 14 }, (_, index) => {
    const logoNumber = index + 6;
    return {
      title: "Trusted client",
      detail: "Trusted client",
      logo: sitePath(`/assets/images/contactlogo${logoNumber}.svg`),
      fallbackLogo: sitePath(`/assets/images/contactlogo${logoNumber}.webp`),
      logoOnly: true,
    };
  }),
];

/* Reviews — replace with signed-off quotes before go-live.
   Left column scrolls up, right column scrolls down; no repeats. */
const reviewsLeft = [
  {
    rating: 5,
    quote: "Approval, template setup and migration were handled end to end. We were sending live campaigns in under a week instead of the month we had budgeted.",
    name: "Operations Lead",
    role: "Travel & logistics enterprise",
  },
  {
    rating: 5,
    quote: "Our citizen helpline runs on their chatbot. Uptime has held through festival-season peak load, and the team ships changes the same week.",
    name: "Project Officer",
    role: "State government department",
  },
  {
    rating: 4,
    quote: "Template approvals took one round longer than promised, but campaign delivery has been flawless since we went live.",
    name: "Growth Manager",
    role: "EdTech startup",
  },
  {
    rating: 5,
    quote: "The chatbot now handles two-thirds of our guest queries before they reach the front desk.",
    name: "Support Head",
    role: "Hospitality chain",
  },
  {
    rating: 5,
    quote: "OTP and transaction alerts land in seconds, every time — even during month-end load.",
    name: "Digital Officer",
    role: "Co-operative bank",
  },
];

const reviewsRight = [
  {
    rating: 5,
    quote: "Delivery reports are accurate and support actually picks up the phone when something looks off. Rare with messaging vendors in India.",
    name: "Marketing Head",
    role: "D2C retail brand",
  },
  {
    rating: 5,
    quote: "Migrated our number from another BSP with zero downtime. Quality rating and messaging limits carried over exactly as promised.",
    name: "CRM Lead",
    role: "NBFC",
  },
  {
    rating: 5,
    quote: "Straightforward pricing with no markup games on Meta rates. The invoice matches the quote, every single month.",
    name: "Founder",
    role: "Healthcare D2C",
  },
  {
    rating: 5,
    quote: "The API docs are clean and the webhooks just work. Staging to production in three days flat.",
    name: "IT Manager",
    role: "Manufacturing exporter",
  },
  {
    rating: 4,
    quote: "Abandoned-cart reminders on WhatsApp paid for the platform in the first month.",
    name: "E-commerce Manager",
    role: "Fashion brand",
  },
];

/* Rating summary card (same as Contact). Audit before go-live. */
const ratingSummary = { average: "4.9", basedOn: "Based on 500+ ratings" };
const ratingCategories = [
  { label: "Delivery reliability", score: 4.9, icon: ShieldCheck },
  { label: "Support quality", score: 4.8, icon: Headphones },
  { label: "Ease of setup", score: 4.7, icon: Settings },
  { label: "Value for money", score: 4.6, icon: CircleDollarSign },
];

const ratingThumbBubbles = [
  { left: "68%", top: "118px", size: 34, icon: 19, opacity: 0.5, delay: "0s", duration: "4.4s", rise: "-92px" },
  { left: "79%", top: "122px", size: 42, icon: 23, opacity: 0.66, delay: "0.75s", duration: "4.8s", rise: "-104px" },
  { left: "90%", top: "118px", size: 30, icon: 16, opacity: 0.42, delay: "1.5s", duration: "4.2s", rise: "-88px" },
];

const avatarPalette = [
  { bg: "#EAFBF1", fg: "#0E7A46" },
  { bg: "#EAF3FF", fg: "#0B4EA2" },
  { bg: "#FFF4E5", fg: "#8A4B00" },
  { bg: "#F3EFFF", fg: "#6D28D9" },
  { bg: "#E8FAF8", fg: "#0F766E" },
  { bg: "#FDEEF4", fg: "#9D174D" },
];

const careerRoles = [
  "Frontend Engineer",
  "Backend Engineer",
  "Full-stack Engineer",
  "AI / ML Engineer",
  "Sales & Partnerships",
  "Customer Success",
  "Other",
];

const initialsOf = (name) =>
  name.split(" ").map((w) => w[0]).filter(Boolean).slice(0, 2).join("").toUpperCase();

function Stars({ count = 5 }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`Rated ${count} out of 5`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={13}
          strokeWidth={0}
          className={index < count ? "fill-[#F5A524]" : "fill-[#DCE3EF]"}
        />
      ))}
    </span>
  );
}

function ReviewCard({ review, paletteIndex = 0, horizontal = false }) {
  const palette = avatarPalette[paletteIndex % avatarPalette.length];

  return (
    <figure
      className={`!mb-0 flex flex-col rounded-[16px] border p-5 ${
        horizontal ? "h-[312px] min-h-[312px] max-h-[312px]" : ""
      }`}
      style={{ backgroundColor: palette.bg, borderColor: palette.bg }}
    >
      <Stars count={review.rating} />
      <blockquote
        className={`!mb-0 mt-3 text-[0.9rem] font-normal leading-[1.68] text-[#46536B] ${
          horizontal ? "min-h-0 flex-1 overflow-hidden" : ""
        }`}
      >
        &ldquo;{review.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-auto flex shrink-0 items-center gap-3 border-t border-[#EDF1F8] pt-3.5">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[0.74rem] font-extrabold tracking-[0.02em]"
          style={{ backgroundColor: "#FFFFFF", border: `1px solid ${palette.fg}`, color: palette.fg }}
        >
          {initialsOf(review.name)}
        </span>
        <span className="min-w-0">
          <span className="block text-[0.86rem] font-bold leading-[1.3] text-[#071B4D]">
            {review.name}
          </span>
          <span className="mt-0.5 block text-[0.76rem] font-medium leading-[1.35] text-[#8494AD]">
            {review.role}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/* Marquee track: vertical on sm+, horizontal rows on mobile. The list
   is rendered twice so a -50% translate loops seamlessly. */
function ReviewTrack({
  items,
  direction = "up",
  duration = 40,
  className = "",
  paletteOffset = 0,
  orientation = "vertical",
  paused = false,
}) {
  const isHorizontal = orientation === "horizontal";

  return (
    <div className={`relative h-full overflow-hidden ${className}`}>
      <div
        className={`review-marquee-track flex ${isHorizontal ? "w-max flex-row items-stretch" : "h-max flex-col"}`}
        style={{
          animation: isHorizontal
            ? `${direction === "right" ? "vs-marquee-x-reverse" : "vs-marquee-x"} ${duration}s linear infinite`
            : `${direction === "up" ? "vs-marquee-up" : "vs-marquee-down"} ${duration}s linear infinite`,
          animationPlayState: paused ? "paused" : "running",
          willChange: "transform",
        }}
      >
        {[...items, ...items].map((review, index) => (
          <div
            key={`${review.name}-${index}`}
            className={
              isHorizontal
                ? "mr-4 h-[312px] min-h-[312px] max-h-[312px] w-[82vw] min-w-[278px] max-w-[340px] shrink-0"
                : "mb-4"
            }
          >
            <ReviewCard
              review={review}
              paletteIndex={(index % items.length) + paletteOffset}
              horizontal={isHorizontal}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

/* Collage photo — green-tinted placeholder until the image exists. */
function AboutPhoto({ src, alt = "", className = "" }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[16px] ${className}`}
    >
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-contain"
        />
      )}
    </div>
  );
}

/* Founder headshot with initials fallback if the photo fails to load. */
function FounderAvatar({ src, name, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`flex aspect-square h-20 w-20 min-w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#10b957] to-[#047857] text-[1.05rem] font-extrabold text-white shadow-[0_10px_26px_rgba(16,185,87,0.3)] ${className}`}
      >
        {initialsOf(name)}
      </span>
    );
  }

  return (
    <img
      src={encodeURI(src)}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`aspect-square h-20 w-20 min-w-20 shrink-0 rounded-full object-cover object-top shadow-[0_10px_26px_rgba(16,185,87,0.3)] ${className}`}
    />
  );
}

/* Client logo with fallback. */
function AchievementLogo({ logo, fallbackLogo, title, className = "" }) {
  const [failed, setFailed] = useState(false);
  const [src, setSrc] = useState(logo);

  useEffect(() => {
    setSrc(logo);
    setFailed(false);
  }, [logo]);

  if (failed || !src) {
    return (
      <span className="flex h-11 min-w-28 items-center justify-center rounded-[12px] bg-[#EAFBF1] px-3 text-center text-[0.76rem] font-bold leading-[1.25] text-green-700 ring-4 ring-[#F3FCF7]">
        Client logo
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={title}
      loading="lazy"
      onError={() => {
        if (fallbackLogo && src !== fallbackLogo) {
          setSrc(fallbackLogo);
          return;
        }
        setFailed(true);
      }}
      className={`h-auto w-auto object-contain ${className || "max-h-16 max-w-[220px]"}`}
    />
  );
}

/* Careers form — name, email, role, resume upload. POSTs FormData to
   /api/careers (wire the route); shows a mail fallback if it fails. */
function CareersForm() {
  const [form, setForm] = useState({ name: "", email: "", role: "" });
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const inputRef = useRef(null);

  const ready =
    form.name.trim() &&
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()) &&
    form.role &&
    file;

  const pickFile = (picked) => {
    setFileError("");
    if (!picked) return;

    const okType = /\.(pdf|doc|docx)$/i.test(picked.name);
    if (!okType) {
      setFileError("PDF or Word files only (.pdf, .doc, .docx).");
      return;
    }
    if (picked.size > 5 * 1024 * 1024) {
      setFileError("File must be under 5 MB.");
      return;
    }
    setFile(picked);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!ready || submitting) return;

    setSubmitting(true);
    setSubmitError("");

    try {
      const body = new FormData();
      body.append("name", form.name.trim());
      body.append("email", form.email.trim());
      body.append("role", form.role);
      body.append("resume", file);

      const response = await fetch("/api/careers", { method: "POST", body });
      if (!response.ok) throw new Error();

      setSubmitted(true);
    } catch {
      setSubmitError(
        "Could not upload right now — email your resume to careers@vertexsuite.in instead."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center rounded-[18px] border border-[#BDEFD0] bg-white p-8 text-center shadow-[0_16px_40px_rgba(16,185,87,0.1)]">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EAFBF1] text-green-600">
          <CheckCircle2 size={28} strokeWidth={2} />
        </span>
        <span className="mt-5 block text-[1.15rem] font-extrabold tracking-tight text-[#071B4D]">
          Resume received!
        </span>
        <span className="mt-2 block max-w-[320px] text-[0.9rem] font-normal leading-[1.6] text-[#5B667A]">
          Thanks {form.name.split(" ")[0]} — if there is a fit for the {form.role} role,
          we will write back within a week.
        </span>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[18px] border border-[#E2E8F3] bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.06)] sm:p-7"
    >
      <span className="block text-[1.1rem] font-extrabold tracking-tight text-[#071B4D]">
        Submit your resume
      </span>
      <span className="mt-1 block text-[0.85rem] font-normal leading-[1.55] text-[#5B667A]">
        No open role listed? Send it anyway — we hire ahead of need.
      </span>

      <div className="mt-5 flex flex-col gap-4">
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          placeholder="Full name"
          maxLength={80}
          className="w-full rounded-[10px] border border-[#94A1B8] bg-white px-3.5 py-3 text-[0.92rem] font-normal text-[#111827] outline-none transition-all duration-200 placeholder:text-[#B3BAC7] focus:border-green-600 focus:ring-2 focus:ring-green-600/12"
        />
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          placeholder="Email address"
          maxLength={120}
          className="w-full rounded-[10px] border border-[#94A1B8] bg-white px-3.5 py-3 text-[0.92rem] font-normal text-[#111827] outline-none transition-all duration-200 placeholder:text-[#B3BAC7] focus:border-green-600 focus:ring-2 focus:ring-green-600/12"
        />
        <select
          value={form.role}
          onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
          className={`w-full cursor-pointer appearance-none rounded-[10px] border border-[#94A1B8] bg-white px-3.5 py-3 text-[0.92rem] outline-none transition-all duration-200 focus:border-green-600 focus:ring-2 focus:ring-green-600/12 ${
            form.role ? "text-[#111827]" : "text-[#B3BAC7]"
          }`}
        >
          <option value="" disabled>
            Role you are interested in
          </option>
          {careerRoles.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>

        {/* Resume upload */}
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          className="hidden"
          onChange={(e) => pickFile(e.target.files?.[0])}
        />
        {file ? (
          <div className="flex items-center gap-3 rounded-[12px] border border-[#BDEFD0] bg-[#EAFBF1] px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] bg-white text-green-600">
              <FileUp size={17} strokeWidth={2.2} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[0.86rem] font-bold text-[#071B4D]">
                {file.name}
              </span>
              <span className="block text-[0.72rem] font-medium text-[#3E6B52]">
                {(file.size / 1024).toFixed(0)} KB
              </span>
            </span>
            <button
              type="button"
              aria-label="Remove file"
              onClick={() => {
                setFile(null);
                if (inputRef.current) inputRef.current.value = "";
              }}
              className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#46536B] transition-colors duration-200 hover:text-[#D93A36]"
            >
              <X size={13} strokeWidth={2.4} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              pickFile(e.dataTransfer.files?.[0]);
            }}
            className="flex cursor-pointer flex-col items-center gap-2 rounded-[12px] border-2 border-dashed border-[#C7D0E0] bg-[#FAFCFF] px-4 py-6 transition-colors duration-200 hover:border-green-600/60 hover:bg-[#F6FDF9]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAFBF1] text-green-600">
              <UploadCloud size={19} strokeWidth={2.1} />
            </span>
            <span className="text-[0.86rem] font-semibold text-[#071B4D]">
              Upload resume <span className="font-normal text-[#8494AD]">or drag it here</span>
            </span>
            <span className="text-[0.72rem] font-medium text-[#A3AEC2]">
              PDF / DOC / DOCX · up to 5 MB
            </span>
          </button>
        )}
        {fileError && (
          <p className="!mb-0 !mt-0 text-[0.76rem]! font-medium! text-[#D93A36]!">{fileError}</p>
        )}
        {submitError && (
          <p className="!mb-0 !mt-0 rounded-[10px] border border-[#F2C7C5] bg-[#FFF6F6] px-3.5 py-2.5 text-[0.8rem]! font-medium! leading-[1.5]! text-[#B3312D]!">
            {submitError}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className={`inline-flex items-center justify-center gap-2 rounded-[10px]! border-2 border-green-600 px-6 py-3 text-[0.9rem] font-semibold transition-all duration-300 ${
            ready || submitting
              ? "bg-green-600 text-white shadow-[0_8px_20px_rgba(16,185,87,0.22)] hover:opacity-90"
              : "bg-white text-green-600 hover:bg-[#EAFBF1]"
          } ${submitting ? "cursor-wait opacity-90" : ""}`}
        >
          {submitting && <Loader2 size={15} strokeWidth={2.4} className="animate-spin" />}
          {submitting ? "Uploading…" : "Submit application"}
        </button>
      </div>
    </form>
  );
}

/* Fruits-accordion: horizontally arranged vertical panels. The open
   panel grows wide and shows a giant word + copy; collapsed panels are
   slim strips with a rotated label. Hover (or tap) a strip to open it;
   auto-advances until the user interacts. Mobile stacks the panels
   vertically with the same grow animation. */
function WhyExpandable() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % whyCards.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div
      className="flex h-[640px] flex-col gap-3 sm:h-[560px] sm:flex-row"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      {whyCards.map((card, index) => {
        const isActive = index === active;
        const Icon = card.icon;

        return (
          <button
            key={card.title}
            type="button"
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            onClick={() => setActive(index)}
            aria-expanded={isActive}
            style={{
              backgroundColor: card.bg,
              flexGrow: isActive ? 8 : 1,
              flexBasis: 0,
            }}
            className="relative min-h-[56px] cursor-pointer overflow-hidden rounded-[20px] text-left transition-[flex-grow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] sm:min-h-0 sm:min-w-[64px]"
          >
            {/* Giant word — open panel only */}
            <AnimatePresence>
              {isActive && (
                <motion.span
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center text-[clamp(3.4rem,10vw,7.5rem)] font-extrabold uppercase leading-none tracking-tight"
                  style={{ color: card.word_color }}
                >
                  {card.word}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Icon — pinned top-left always */}
            <span
              className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-[11px] sm:left-1/2 sm:-translate-x-1/2 sm:data-[open=true]:left-5 sm:data-[open=true]:translate-x-0"
              data-open={isActive}
              style={{ backgroundColor: card.soft, color: card.text }}
            >
              <Icon size={19} strokeWidth={2.2} />
            </span>

            {/* Collapsed label — rotated on desktop, inline on mobile */}
            {!isActive && (
              <>
                <span
                  className="absolute left-[68px] top-1/2 -translate-y-1/2 text-[0.95rem] font-extrabold uppercase tracking-[0.1em] sm:hidden"
                  style={{ color: card.text }}
                >
                  {card.title}
                </span>
                <span
                  className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[0.95rem] font-extrabold uppercase tracking-[0.14em] sm:block"
                  style={{
                    color: card.text,
                    writingMode: "vertical-rl",
                    transform: "translate(-50%, -50%) rotate(180deg)",
                  }}
                >
                  {card.title}
                </span>
              </>
            )}

            {/* Open content */}
            <AnimatePresence>
              {isActive && (
                <motion.span
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.4, delay: 0.22, ease: "easeOut" }}
                  className="absolute inset-x-0 bottom-0 block p-5 sm:p-7"
                >
                  <span
                    className="block text-[clamp(1.3rem,2.2vw,1.8rem)] font-extrabold leading-[1.2] tracking-tight"
                    style={{ color: card.text }}
                  >
                    {card.title}
                  </span>
                  <span
                    className="mt-2.5 block max-w-[520px] text-[0.9rem] font-medium leading-[1.65]"
                    style={{ color: card.sub }}
                  >
                    {card.copy}
                  </span>
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        );
      })}
    </div>
  );
}

/* Mini mockups inside the pillar cards — layered cards like the
   reference's dashboard previews. */
function PillarMock({ kind }) {
  if (kind === "campaign") {
    return (
      <div className="relative mt-5 h-[150px] overflow-hidden rounded-[14px] border border-[#EDF1F8] bg-[#FAFCFF]">
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(rgba(16,185,87,0.14) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />
        <div className="absolute left-4 top-4 w-[78%] rounded-[12px] bg-white p-3.5 shadow-[0_10px_28px_rgba(15,23,42,0.1)]">
          <span className="block text-[0.74rem] font-extrabold text-[#071B4D]">
            Diwali Broadcast
          </span>
          {[
            { label: "Delivered", value: 98, color: "#10b957" },
            { label: "Read", value: 74, color: "#0B4EA2" },
          ].map(({ label, value, color }) => (
            <span key={label} className="mt-2 block">
              <span className="flex items-center justify-between text-[0.62rem] font-semibold text-[#8494AD]">
                {label}
                <span className="font-extrabold text-[#071B4D]">{value}%</span>
              </span>
              <span className="mt-1 block h-[5px] rounded-full bg-[#EDF1F8]">
                <span
                  className="block h-full rounded-full"
                  style={{ width: `${value}%`, backgroundColor: color }}
                />
              </span>
            </span>
          ))}
        </div>
        <span className="absolute bottom-3 right-3 rounded-full bg-[#071B4D] px-3 py-1.5 text-[0.64rem] font-bold text-white shadow-[0_8px_20px_rgba(7,27,77,0.3)]">
          ₹12,400 attributed
        </span>
      </div>
    );
  }

  if (kind === "payment") {
    return (
      <div className="relative mt-5 h-[150px] overflow-hidden rounded-[14px] border border-[#EDF1F8] bg-[#FAFCFF]">
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(rgba(16,185,87,0.14) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />
        <div className="absolute left-4 top-4 w-[62%] -rotate-1 rounded-[12px] bg-white p-3.5 shadow-[0_10px_28px_rgba(15,23,42,0.1)]">
          <span className="block text-[0.62rem] font-bold uppercase tracking-[0.06em] text-[#8494AD]">
            Invoice #218
          </span>
          <span className="mt-0.5 block text-[1.15rem] font-extrabold tracking-tight text-[#071B4D]">
            ₹4,500
          </span>
          <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#EAFBF1] px-2.5 py-1 text-[0.62rem] font-bold text-[#047857]">
            <CheckCircle2 size={11} strokeWidth={2.6} />
            Paid · reconciled
          </span>
        </div>
        <div className="absolute bottom-3 right-3 rotate-1 rounded-[12px] bg-white p-3 shadow-[0_10px_28px_rgba(15,23,42,0.1)]">
          <span className="block text-[0.62rem] font-bold text-[#8494AD]">Demo slot</span>
          <span className="mt-1 block rounded-full bg-green-600 px-3 py-1 text-[0.64rem] font-bold text-white">
            Tue 10:00 AM ✓
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mt-5 h-[150px] overflow-hidden rounded-[14px] border border-[#EDF1F8] bg-[#FAFCFF]">
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: "radial-gradient(rgba(16,185,87,0.14) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      />
      <div className="absolute left-4 top-4 max-w-[72%] rounded-[12px] rounded-bl-[4px] bg-white px-3 py-2 text-[0.68rem] font-medium text-[#1F2937] shadow-[0_8px_22px_rgba(15,23,42,0.08)]">
        Where is my order?
      </div>
      <div className="absolute right-4 top-[52px] max-w-[76%] rounded-[12px] rounded-br-[4px] bg-green-600 px-3 py-2 text-[0.68rem] font-medium text-white shadow-[0_8px_22px_rgba(16,185,87,0.25)]">
        Out for delivery — arriving by 6 PM 🚚
      </div>
      <div className="absolute bottom-3 left-4 flex items-center gap-2">
        <span className="rounded-full bg-[#071B4D]/[0.06] px-2.5 py-1 text-[0.6rem] font-semibold text-[#46536B]">
          AI resolved · no handoff
        </span>
        <span className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} size={10} strokeWidth={0} className="fill-[#F5A524]" />
          ))}
        </span>
      </div>
    </div>
  );
}

/* Integration diagram: platform cards left/right wired into the centre
   Vertex Suite pill, a spine down to three pillar cards with mockups.
   Connector lines render from lg up; below that it stacks cleanly. */
function CapabilityDiagram() {
  return (
    <div>
      {/* ── Top: platforms ⟶ centre pill ── */}
      <div className="grid grid-cols-2 items-center gap-4 lg:grid-cols-[minmax(0,1fr)_72px_auto_72px_minmax(0,1fr)] lg:gap-0">
        {/* Left cards */}
        <div className="flex flex-col gap-4 sm:gap-6 lg:items-end">
          {platformNodes.left.map(({ icon: Icon, label, color }) => (
            <div
              key={label}
              className="flex w-full items-center gap-3 rounded-[16px] border border-[#E2E8F3] bg-white px-4 py-3.5 shadow-[0_12px_32px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(15,23,42,0.1)] lg:w-[220px] lg:px-5 lg:py-4"
            >
              <span className="text-[1.35rem]" style={{ color }}>
                <Icon />
              </span>
              <span className="text-[0.98rem] font-extrabold tracking-tight text-[#071B4D]">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Left connectors (lg+) */}
        <div className="relative hidden h-[150px] lg:block" aria-hidden="true">
          <span className="absolute left-0 top-[25%] h-px w-1/2 bg-[#D9E1EE]" />
          <span className="absolute left-0 top-[75%] h-px w-1/2 bg-[#D9E1EE]" />
          <span className="absolute left-1/2 top-[25%] h-1/2 w-px bg-[#D9E1EE]" />
          <span className="absolute left-1/2 top-1/2 h-px w-1/2 bg-[#D9E1EE]" />
        </div>

        {/* Centre pill */}
        <div className="col-span-2 order-first flex justify-center lg:order-none lg:col-span-1">
          <div className="relative">
            {/* Orbit swoosh */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 rotate-[-14deg] rounded-[50%] border border-[#C7D2E4]"
            />
            <div className="relative flex items-center gap-3 rounded-full bg-[#071B4D] py-4 pl-5 pr-7 shadow-[0_24px_60px_rgba(7,27,77,0.35)]">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-[1rem] font-extrabold text-white">
                V
              </span>
              <span className="text-[1.3rem] font-extrabold tracking-tight text-white">
                Vertex Suite
              </span>
            </div>
          </div>
        </div>

        {/* Right connectors (lg+) */}
        <div className="relative hidden h-[150px] lg:block" aria-hidden="true">
          <span className="absolute right-0 top-[25%] h-px w-1/2 bg-[#D9E1EE]" />
          <span className="absolute right-0 top-[75%] h-px w-1/2 bg-[#D9E1EE]" />
          <span className="absolute right-1/2 top-[25%] h-1/2 w-px bg-[#D9E1EE]" />
          <span className="absolute right-1/2 top-1/2 h-px w-1/2 bg-[#D9E1EE]" />
        </div>

        {/* Right cards */}
        <div className="flex flex-col gap-4 sm:gap-6 lg:items-start">
          {platformNodes.right.map(({ icon: Icon, label, color }) => (
            <div
              key={label}
              className="flex w-full items-center gap-3 rounded-[16px] border border-[#E2E8F3] bg-white px-4 py-3.5 shadow-[0_12px_32px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(15,23,42,0.1)] lg:w-[220px] lg:px-5 lg:py-4"
            >
              <span className="text-[1.35rem]" style={{ color }}>
                <Icon />
              </span>
              <span className="text-[0.98rem] font-extrabold tracking-tight text-[#071B4D]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Spine + distributor down to the pillar cards (lg+) ── */}
      <div className="relative hidden h-16 lg:block" aria-hidden="true">
        <span className="absolute left-1/2 top-0 h-1/2 w-px bg-[#D9E1EE]" />
        <span className="absolute left-[16.66%] right-[16.66%] top-1/2 h-px bg-[#D9E1EE]" />
        <span className="absolute left-[16.66%] top-1/2 h-1/2 w-px bg-[#D9E1EE]" />
        <span className="absolute left-1/2 top-1/2 h-1/2 w-px bg-[#D9E1EE]" />
        <span className="absolute right-[16.66%] top-1/2 h-1/2 w-px bg-[#D9E1EE]" />
      </div>

      {/* ── Pillar cards ── */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-0 lg:grid-cols-3 lg:gap-6">
        {pillars.map(({ icon: Icon, title, copy, chips, mock }, index) => (
          <Reveal key={title} delay={index * 0.07} className="h-full sm:last:col-span-2 lg:last:col-span-1">
            <div className="flex h-full flex-col rounded-[20px] border border-[#E2E8F3] bg-white p-5 shadow-[0_14px_36px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-green-600/30 hover:shadow-[0_22px_48px_rgba(16,185,87,0.12)] sm:p-6">
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] bg-[#EAFBF1] text-green-600">
                  <Icon size={19} strokeWidth={2.1} />
                </span>
                <span className="text-[1.08rem] font-extrabold tracking-tight text-[#071B4D]">
                  {title}
                </span>
              </span>
              <span className="mt-3 block text-[0.88rem] font-normal leading-[1.65] text-[#5B667A]">
                {copy}
              </span>

              {/* Included capabilities */}
              <span className="mt-3.5 flex flex-wrap gap-1.5">
                {chips.map(({ icon: ChipIcon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F3] bg-[#FAFCFF] px-2.5 py-1 text-[0.7rem] font-bold text-[#46536B]"
                  >
                    <ChipIcon size={11} strokeWidth={2.4} className="text-green-600" />
                    {label}
                  </span>
                ))}
              </span>

              <PillarMock kind={mock} />
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

const INCIDENT_CANVAS_WIDTH = 1693;
const INCIDENT_CANVAS_HEIGHT = 560;

/* WhatsApp-style palette used across this section */
const WA = {
  green: "#25D366",
  greenDark: "#128C7E",
  teal: "#075E54",
  greenSoft: "#EAFBF1",
  alert: "#C91E1E",
  amber: "#F59E0B",
};

/* Badge ("Inbox overflowing" / "All conversations handled") geometry.
   Kept in one place so the connector routing below can reference the
   exact same rect the pill is actually rendered at — no magic numbers
   duplicated between the two. */
const BADGE_RECT = { left: 814, top: 208, width: 200, height: 44 };
const PROBLEM_BADGE_RECT = { left: 610, top: 250, width: 475, height: 44 };

const problemSolutionCopy = {
  problem: {
    eyebrow: "Problem",
    title: (
      <>
        <span className="ps-section-heading !text-[#10b957]" style={{ color: "#10b957" }}>Incidents</span> are slowing you down
      </>
    ),
    body:
      "The real cost of an incident isn't just the downtime. It's the engineers who dropped everything, the customers who were impacted, and the product roadmap that keeps slipping. The teams that win break the cycle.",
    status: "Different Systems - No Single Flow.",
    statusTone: "bg-gradient-to-r from-[#F52635] via-[#E11128] to-[#D10B22] text-white",
    statusIcon: AlertTriangle,
    cards: [
      {
        label: "PRODUCT LISTING",
        text: "Product updates repeated across channels.",
        icon: ShoppingBag,
        iconTone: "bg-[#EAF7FF] text-[#0B8AD9]",
        position: { left: 150, top: 106, width: 305, height: 118 },
      },
      {
        label: "PAYMENTS",
        text: "Payments and settlements are harder to manage together.",
        icon: ReceiptText,
        iconTone: "bg-[#F3EEFF] text-[#8B5CF6]",
        position: { left: 150, top: 327, width: 305, height: 118 },
      },
      {
        label: "BROADCASTING",
        text: "Campaign performance is split across platforms.",
        icon: Megaphone,
        iconTone: "bg-[#EAFBF1] text-[#16A34A]",
        position: { left: 686, top: 30, width: 320, height: 118 },
      },
      {
        label: "INVENTORY",
        text: "Stock mismatches cause incorrect availability.",
        icon: Package,
        iconTone: "bg-[#FFF1E7] text-[#F97316]",
        position: { left: 530, top: 405, width: 300, height: 118 },
      },
      {
        label: "SHIPPING / TRACKING",
        text: "Orders from multiple platforms make tracking harder to manage.",
        icon: Send,
        iconTone: "bg-[#EAFBFF] text-[#0891B2]",
        position: { left: 900, top: 405, width: 330, height: 118 },
      },
      {
        label: "CRM",
        text: "Customer history is spread across different systems.",
        icon: Building2,
        iconTone: "bg-[#FFF7E6] text-[#F59E0B]",
        position: { left: 1305, top: 106, width: 305, height: 118 },
      },
      {
        label: "ERP",
        text: "Orders and operations need manual coordination.",
        icon: Settings,
        iconTone: "bg-[#E9FBFF] text-[#06B6D4]",
        position: { left: 1305, top: 327, width: 305, height: 118 },
      },
    ],
  },
  solution: {
    eyebrow: "Solution",
    title: "Humans and agents, working in lockstep.",
    body:
      "Our goal is to support humans and an agent working together, from the moment an alert fires all the way through to resolution.",
    status: "All systems operational",
    statusTone: `bg-[${WA.teal}] text-white`,
    statusIcon: CheckCircle2,
    cards: [
      {
        label: "Resolved",
        text: "Found the failing PR — #4128",
        icon: CheckCircle2,
        iconTone: "bg-[#EAFBF1] text-[#075E54]",
        labelTone: "text-[#075E54]",
        owner: "incident.io",
        ownerTone: "bg-[#E34F32] text-white",
        ownerIcon: MessageSquareText,
        position: { left: 75, top: 240, width: 330, height: 82 },
      },
      {
        label: "Resolved",
        text: "Rolled back deploy '465313f8a08'",
        icon: CheckCircle2,
        iconTone: "bg-[#EAFBF1] text-[#075E54]",
        labelTone: "text-[#075E54]",
        owner: "Ryan",
        ownerTone: "bg-[#F59E0B] text-white",
        ownerIcon: Users,
        position: { left: 480, top: 240, width: 330, height: 82 },
      },
      {
        label: "Resolved",
        text: "Fix drafted → PR opened",
        icon: CheckCircle2,
        iconTone: "bg-[#EAFBF1] text-[#075E54]",
        labelTone: "text-[#075E54]",
        owner: "incident.io",
        ownerTone: "bg-[#E34F32] text-white",
        ownerIcon: MessageSquareText,
        position: { left: 885, top: 240, width: 330, height: 82 },
      },
      {
        label: "Resolved",
        text: "Status page updated",
        icon: CheckCircle2,
        iconTone: "bg-[#EAFBF1] text-[#075E54]",
        labelTone: "text-[#075E54]",
        owner: "Nia",
        ownerTone: "bg-[#3B82F6] text-white",
        ownerIcon: Users,
        position: { left: 1290, top: 240, width: 330, height: 82 },
      },
    ],
  },
};

/* ── Connector routing ──────────────────────────────────────────
   Builds a rounded orthogonal (right-angle) SVG path from a list of
   waypoints. Every corner gets the same radius, so every connector in
   the diagram — problem side or solution side — reads as one
   consistent, deliberate line style instead of hand-tuned Q/H/V
   strings with mismatched curves. */
function roundedElbow(points, radius = 10) {
  if (points.length < 2) return "";
  if (points.length === 2) {
    return `M ${points[0][0]} ${points[0][1]} L ${points[1][0]} ${points[1][1]}`;
  }

  let d = `M ${points[0][0]} ${points[0][1]}`;

  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1];
    const [cx, cy] = points[i];
    const [nx, ny] = points[i + 1];

    const inX = Math.sign(cx - px);
    const inY = Math.sign(cy - py);
    const outX = Math.sign(nx - cx);
    const outY = Math.sign(ny - cy);

    const segIn = Math.hypot(cx - px, cy - py);
    const segOut = Math.hypot(nx - cx, ny - cy);
    const r = Math.min(radius, segIn / 2, segOut / 2);

    const preX = cx - inX * r;
    const preY = cy - inY * r;
    const postX = cx + outX * r;
    const postY = cy + outY * r;

    d += ` L ${preX} ${preY} Q ${cx} ${cy} ${postX} ${postY}`;
  }

  const last = points[points.length - 1];
  d += ` L ${last[0]} ${last[1]}`;
  return d;
}

const PROBLEM_PATHS = [
  // Main centre split
  [[455, 165], [548, 165], [548, 272], [610, 272]],
  [[455, 386], [548, 386], [548, 272], [610, 272]],
  [[846, 148], [846, 250]],
  [[1085, 272], [1200, 272], [1200, 165], [1305, 165]],
  [[1085, 272], [1200, 272], [1200, 386], [1305, 386]],
  [[848, 294], [848, 364], [680, 364], [680, 405]],
  [[848, 294], [848, 364], [1016, 364], [1016, 405]],

  // Outer connector rails from the reference diagram
  [[455, 165], [455, 76], [686, 76]],
  [[1006, 89], [1460, 89], [1460, 165], [1610, 165]],
  [[302, 445], [302, 492], [530, 492], [530, 464]],
  [[1230, 464], [1460, 464], [1460, 386], [1610, 386]],
  [[150, 165], [82, 165], [82, 386], [150, 386]],
  [[1610, 165], [1660, 165], [1660, 386], [1610, 386]],
].map((pts) => roundedElbow(pts, 14));

const PROBLEM_CONNECTOR_DOTS = [
  [455, 165],
  [455, 386],
  [686, 76],
  [846, 148],
  [846, 250],
  [610, 272],
  [1085, 272],
  [1305, 165],
  [1305, 386],
  [680, 405],
  [1016, 405],
  [530, 492],
  [1460, 464],
  [82, 165],
  [82, 386],
  [1660, 165],
  [1660, 386],
];

const SOLUTION_PATHS = [
  "M 860 90 V 160 Q 860 170 850 170 H 250 Q 240 170 240 180 V 280",
  "M 860 90 V 160 Q 860 170 850 170 H 655 Q 645 170 645 180 V 280",
  "M 860 90 V 160 Q 860 170 870 170 H 1040 Q 1050 170 1050 180 V 280",
  "M 860 90 V 160 Q 860 170 870 170 H 1445 Q 1455 170 1455 180 V 280",
];

function FlowLines({ mode }) {
  const isSolution = mode === "solution";
  const lineColor = isSolution ? "#BFE3CE" : "#DCC8A8";
  const flowColor = isSolution ? "#25D366" : "#C2410C";
  const paths = isSolution ? SOLUTION_PATHS : PROBLEM_PATHS;

  return (
    <svg
      width={INCIDENT_CANVAS_WIDTH}
      height={INCIDENT_CANVAS_HEIGHT}
      viewBox={`0 0 ${INCIDENT_CANVAS_WIDTH} ${INCIDENT_CANVAS_HEIGHT}`}
      className="workflow-lines pointer-events-none absolute inset-0 z-0"
      fill="none"
      aria-hidden="true"
    >
      {paths.map((d, index) => (
        <motion.path
          key={`${mode}-${d}`}
          d={d}
          stroke={lineColor}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity={1}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.75, delay: index * 0.09, ease: "easeInOut" }}
        />
      ))}

      {/* Flowing "signal" — one small dot travels along each connector on a
          loop, after the line has drawn in. Subtle on purpose: this reads as
          "live" without cluttering the diagram the way a dashed overlay does. */}
      {isSolution
        ? paths.map((d, index) => (
            <motion.circle
              key={`${mode}-dot-${d}`}
              r={3.5}
              fill={flowColor}
              style={{ offsetPath: `path('${d}')`, offsetRotate: "0deg" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.9, 0.9, 0], offsetDistance: ["0%", "0%", "100%", "100%"] }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: "linear",
                delay: 0.85 + index * 0.16,
                times: [0, 0.05, 0.9, 1],
              }}
            />
          ))
        : PROBLEM_CONNECTOR_DOTS.map(([cx, cy], index) => (
            <motion.circle
              key={`${mode}-static-dot-${index}`}
              cx={cx}
              cy={cy}
              r={4.2}
              fill="#F15B2A"
              stroke="#FFF8EF"
              strokeWidth={2}
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, delay: 0.35 + index * 0.025 }}
            />
          ))}

      {!isSolution &&
        [
          { x: 32, y: 430 },
          { x: 487, y: 78 },
          { x: 1115, y: 40 },
          { x: 1644, y: 274 },
          { x: 475, y: 498 },
          { x: 1512, y: 488 },
        ].map(({ x, y }, index) => (
          <motion.path
            key={`${mode}-spark-${index}`}
            d={`M${x} ${y} l10 14 l-8 3 l12 17`}
            stroke="#E7DAC5"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: [0, 0.75, 0.45], y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 + index * 0.12 }}
          />
        ))}
    </svg>
  );
}

function FlowCard({ card, delay = 0, solution = false }) {
  const Icon = card.icon;
  const rotate = card.rotate || 0;
  const isProblem = !solution;
  const positionStyle = card.position
    ? {
        left: card.position.left,
        right: card.position.right,
        top: card.position.top,
        width: card.position.width,
        height: card.position.height,
      }
    : {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, rotate, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.96 }}
      transition={{ duration: 0.42, delay, ease: "easeOut" }}
      style={positionStyle}
      className={`absolute z-20 flex rounded-[13px] bg-white px-4 py-4 ${
        isProblem
          ? "shadow-[0_18px_38px_rgba(33,76,66,0.10),0_4px_12px_rgba(33,76,66,0.06)] ring-1 ring-[#E7EFEA]"
          : "shadow-[0_12px_25px_rgba(7,94,84,0.08),0_3px_8px_rgba(7,94,84,0.05)]"
      } ${card.position ? "" : `w-[300px] sm:w-[330px] ${card.className || ""}`}`}
    >
      <div className={`flex min-w-0 ${isProblem ? "items-center gap-4" : "items-center gap-4"}`}>
        <span className={`flex shrink-0 items-center justify-center rounded-[9px] ${isProblem ? "h-[46px] w-[46px]" : "h-[42px] w-[42px]"} ${card.iconTone}`}>
          <Icon size={isProblem ? 21 : 18} strokeWidth={2.35} />
        </span>
        <span className="min-w-0">
          <span className={`block leading-none ${
            isProblem
              ? "text-[13px] font-extrabold uppercase tracking-[0.03em] text-[#1E293B]"
              : `text-[13px] font-medium ${card.labelTone || "text-[#25D366]"}`
          }`}>
            {card.label}
          </span>
          <span className={`mt-2 block ${
            isProblem
              ? "max-w-[184px] whitespace-normal text-[13px] font-semibold leading-[1.5] text-[#405046]"
              : "whitespace-nowrap text-[16px] font-medium leading-[1.35] text-[#161616]"
          }`}>
            {card.text}
          </span>
        </span>
      </div>
      {card.owner && (
        <>
          <svg className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[30px] h-[35px] overflow-visible z-[-1]" aria-hidden="true">
            <defs>
              <marker id={`arrow-${card.text.replace(/[\s\W]+/g, "-")}`} markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
                <path d="M 0 0 L 6 3 L 0 6 z" fill="#161616" />
              </marker>
            </defs>
            <path
              d="M 5 35 Q -10 17 0 2"
              fill="none"
              stroke="#161616"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="2.5 3"
              markerEnd={`url(#arrow-${card.text.replace(/[\s\W]+/g, "-")})`}
            />
          </svg>
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: delay + 0.15 }}
            className={`absolute -bottom-[66px] left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.8rem] font-bold shadow-md ${card.ownerTone}`}
          >
            {card.ownerIcon ? <card.ownerIcon size={13} strokeWidth={2.5} /> : <Bot size={13} strokeWidth={2.5} />}
            {card.owner}
          </motion.span>
        </>
      )}
    </motion.div>
  );
}

function ProblemSolutionFlow() {
  const [mode, setMode] = useState("problem");
  const [canvasScale, setCanvasScale] = useState(1);
  const scaleWrapperRef = useRef(null);
  const content = problemSolutionCopy[mode];
  const isSolution = mode === "solution";
  const StatusIcon = content.statusIcon;

  useEffect(() => {
    const element = scaleWrapperRef.current;
    if (!element) return;

    const updateScale = () => {
      setCanvasScale(Math.min(element.clientWidth / INCIDENT_CANVAS_WIDTH, 1));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[#FBFFFC]">
      <div className="mx-auto w-full max-w-[1693px] px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-10 lg:px-0">
        <Reveal>
          <div className="mx-auto max-w-[760px] text-center">
            <div className="relative mx-auto mb-6 inline-flex rounded-full bg-[#E7F5EC] p-1 shadow-[inset_0_0_0_1px_rgba(7,94,84,0.06)]">
              {["problem", "solution"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setMode(item)}
                  className={`relative z-10 rounded-full px-4 py-2 text-[0.9rem] font-semibold transition-colors duration-300 ${
                    mode === item ? "text-[#075E54]" : "text-[#075E54]/55 hover:text-[#075E54]/80"
                  }`}
                >
                  {mode === item && (
                    <motion.span
                      layoutId="problem-solution-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_6px_18px_rgba(7,94,84,0.14)]"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative">{problemSolutionCopy[item].eyebrow}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${mode}-copy`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
              >
                <h2
                  className="ps-section-heading mt-0! mb-3! mx-auto max-w-none whitespace-nowrap text-center text-[clamp(1.65rem,4.4vw,4.2rem)] font-extrabold leading-[1.1] tracking-normal text-[#111827] max-md:whitespace-normal"
                >
                  {content.title}
                </h2>
                <p className="!mx-auto !mb-0 max-w-[680px] text-[1rem] font-normal leading-[1.65] text-[#4B5563] sm:text-[1.08rem]">
                  {content.body}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        <Reveal>
          <div
            ref={scaleWrapperRef}
            className="incident-scale-wrapper relative mx-auto mt-3 w-full overflow-hidden rounded-[24px] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#F8FFFB_48%,#F4FBF7_100%)] sm:mt-5 transition-[height] duration-500 ease-in-out"
            style={{ height: (isSolution ? 440 : INCIDENT_CANVAS_HEIGHT) * canvasScale }}
          >
            <div
              className="incident-canvas relative"
              style={{
                width: INCIDENT_CANVAS_WIDTH,
                height: INCIDENT_CANVAS_HEIGHT,
                transform: `scale(${canvasScale})`,
                transformOrigin: "top left",
              }}
            >
              <FlowLines mode={mode} />

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${mode}-status`}
                  initial={{ opacity: 0, scale: 0.92, y: -8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 8 }}
                  transition={{ duration: 0.34, ease: "easeOut" }}
                  style={{
                    left: isSolution ? 730 : PROBLEM_BADGE_RECT.left,
                    top: isSolution ? 68 : PROBLEM_BADGE_RECT.top,
                    width: isSolution ? 260 : PROBLEM_BADGE_RECT.width,
                    height: isSolution ? BADGE_RECT.height : PROBLEM_BADGE_RECT.height,
                  }}
                  className={`absolute z-[6] flex items-center justify-center gap-2 rounded-full px-4 text-[14px] ${
                    isSolution
                      ? "font-semibold shadow-[0_12px_24px_rgba(7,94,84,0.14)]"
                      : "font-extrabold shadow-[0_14px_28px_rgba(195,21,31,0.22)]"
                  } ${content.statusTone}`}
                >
                  <motion.span
                    animate={isSolution ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                    transition={{ duration: 1.6, repeat: isSolution ? Infinity : 0, ease: "easeInOut" }}
                    className="flex items-center justify-center"
                  >
                    <StatusIcon size={16} strokeWidth={2.5} />
                  </motion.span>
                  {content.status}
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-0 z-[5]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${mode}-cards`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="absolute inset-0"
                  >
                    {content.cards.map((card, index) => (
                      <FlowCard
                        key={card.text}
                        card={card}
                        delay={index * 0.08}
                        solution={isSolution}
                      />
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                               ICON CARD                                    */
/* -------------------------------------------------------------------------- */

function IconCard({
  label,
  children,
  className = "",
  iconColor = "#128C7E",
  labelColor = "#314941",
}) {
  return (
    <div
      className={`flex min-w-0 flex-col items-center text-center whitespace-nowrap ${className}`}
    >
      {/* Clean icon only — no box / circle / border / tile behind it. */}
      <div
        className="flex h-9 w-9 items-center justify-center sm:h-10 sm:w-10 lg:h-11 lg:w-11 transition-transform duration-300"
        style={{ color: iconColor }}
      >
        {children}
      </div>

      <span
        className="mt-1.5 max-w-[108px] overflow-hidden text-ellipsis text-[10px] font-semibold sm:text-[11px] lg:text-[12px]"
        style={{ color: labelColor }}
      >
        {label}
      </span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*   VERTEX BRAND — sky → deep blue, straight off the logo mark               */
/* -------------------------------------------------------------------------- */

const VS = {
  sky: "#2E9BF0",
  mid: "#1D7FE0",
  deep: "#0B4EA2",
  ink: "#08356E",
  /* the exact colour where the dome meets the slab below — change it in ONE
     place and the seam stays invisible */
  seam: "#0F5FBF",
};

/* Capsule chips inside the dome (incident.io ke "Telemetry / Deployments /
   Your data" wala treatment). */
const CORE_CHIPS = [
  ["Conversations", "Orders", "Payments"],
  ["Customers", "Campaigns", "Tickets"],
];

/* -------------------------------------------------------------------------- */
/*        ROTARY DIAL RINGS — loop icons + pie sectors + channel select        */
/* -------------------------------------------------------------------------- */
/*
   Ring 2 (channels) / 3 (product) / 4 (sectors) ko pointer se pakad ke
   ghumao — release par fidget-wheel jaisa: inertia ke saath ghoomta
   rehta hai, friction se dheere ruk jaata hai.
   Ring 2 DRIVER hai (gear ratios se ring 3/4 bhi ghoomte hain).
   • Icons LOOP karte hain: right horizon se neeche gaya to turant left
     se upar aata hai (infinite carousel on the arc).
   • Ring 3 full-circle PIE hai — hover par sector exploded hoke uthta hai.
   • Ring 2 ke channel icons clickable hain — selected channel ke hisaab
     se ring 3 ka content change hota hai.
*/

/* Gear ratios — ring 2 ke +1° par ring 3/4 kitna ghoome */
const GEAR = { product: -0.4, eco: 0.22 };

/* Driver angle + selected channel + drag distance (click-vs-drag) */
const RotaryCtx = createContext({
  opAngle: 0,
  setOpAngle: () => {},
  channel: "whatsapp",
  setChannel: () => {},
  dragDist: { current: 0 },
});

function RotaryProvider({ children }) {
  const [opAngle, setOpAngle] = useState(0);
  const [channel, setChannel] = useState("whatsapp");
  const dragDist = useRef(0);
  return (
    <RotaryCtx.Provider
      value={{ opAngle, setOpAngle, channel, setChannel, dragDist }}
    >
      {children}
    </RotaryCtx.Provider>
  );
}

/* Har ring apna total angle overlay ko deta hai (icon looping ke liye) */
const AngleCtx = createContext(0);

/*
   RotaryLayer — do hisse:
   • spin     → jo ring ke saath GHOOMTA hai (background, pie sectors)
   • children → static overlay jo angle padh ke icons ko LOOP karata hai
   NOTE: className mein -translate-x-1/2 / translate-y-1/2 MAT dena.
*/
function RotaryLayer({
  ring = "free",
  className = "",
  spin = null,
  children,
  autoSpeed = 0,
}) {
  const { opAngle, setOpAngle, channel, dragDist } = useContext(RotaryCtx);
  const ref = useRef(null);

  const angleRef = useRef(0);
  const velRef = useRef(0);
  const draggingRef = useRef(false);
  const lastPtrAngle = useRef(0);
  const lastMoveT = useRef(0);
  const pidRef = useRef(null);
  const capturedRef = useRef(false);
  const snapTargetRef = useRef(null);

  const [angle, setAngleState] = useState(0);
  const [isDown, setIsDown] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);

  const commit = (a) => {
    angleRef.current = a;
    setAngleState(a);
    if (ring === "op") setOpAngle(a);
  };
  const commitRef = useRef(commit);
  commitRef.current = commit;

  /* Ring 2 selection snap:
     WhatsApp starts at 12 o'clock. Whenever another channel is selected,
     rotate the DRIVER by the shortest 180°-equivalent route so that the
     selected channel + its pie segment lands at 12 o'clock. */
  useEffect(() => {
    if (ring !== "op") return;

    const selectedIndex = CHANNELS.findIndex((item) => item.id === channel);
    if (selectedIndex < 0) return;

    const step = 180 / CHANNELS.length;
    const base = -90 + step / 2 + selectedIndex * step;
    const rawTarget = -base;
    const current = angleRef.current;
    const nearestEquivalent =
      rawTarget + 180 * Math.round((current - rawTarget) / 180);

    velRef.current = 0;
    snapTargetRef.current = nearestEquivalent;
  }, [channel, ring]);

  /* Fidget-wheel physics + optional continuous auto rotation.
     Ring 3/4 auto rotate karte rahenge; hover par sirf auto motion pause
     hota hai. Pointer se drag/release wali inertia bhi preserve hai. */
  useEffect(() => {
    let raf;
    let prev = performance.now();
    const FRICTION = 2.2;

    const loop = (t) => {
      const dt = Math.min((t - prev) / 1000, 0.045);
      prev = t;

      if (!draggingRef.current) {
        let delta = 0;
        const snapTarget = snapTargetRef.current;

        if (snapTarget !== null) {
          const diff = snapTarget - angleRef.current;
          if (Math.abs(diff) < 0.08) {
            commitRef.current(snapTarget);
            snapTargetRef.current = null;
            velRef.current = 0;
          } else {
            // Smooth magnetic snap to the selected channel's centre slot.
            delta += diff * Math.min(1, dt * 9.5);
          }
        } else {
          let v = velRef.current;

          if (Math.abs(v) > 1) {
            v *= Math.exp(-FRICTION * dt);
            velRef.current = v;
            delta += v * dt;
          } else if (v !== 0) {
            velRef.current = 0;
          }

          if (autoSpeed && !hoverPaused) {
            delta += autoSpeed * dt;
          }
        }

        if (delta !== 0) {
          commitRef.current(angleRef.current + delta);
        }
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [autoSpeed, hoverPaused]);

  const ptrAngle = (e) => {
    const r = ref.current.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    return (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI;
  };

  const onDown = (e) => {
    snapTargetRef.current = null;
    draggingRef.current = true;
    setIsDown(true);
    velRef.current = 0;
    dragDist.current = 0;
    pidRef.current = e.pointerId;
    capturedRef.current = false; // capture DEFER hota hai (warna click toot jaata)
    lastPtrAngle.current = ptrAngle(e);
    lastMoveT.current = performance.now();
  };

  const onMove = (e) => {
    if (!draggingRef.current) return;
    const a = ptrAngle(e);
    let d = a - lastPtrAngle.current;
    if (d > 180) d -= 360;
    if (d < -180) d += 360;
    lastPtrAngle.current = a;
    dragDist.current += Math.abs(d);

    /* Thoda drag hua tabhi capture — taaki channel icons par CLICK chale */
    if (!capturedRef.current && dragDist.current > 3) {
      try {
        ref.current.setPointerCapture(pidRef.current);
      } catch {}
      capturedRef.current = true;
    }

    const now = performance.now();
    const dt = Math.max((now - lastMoveT.current) / 1000, 1 / 240);
    lastMoveT.current = now;
    velRef.current = 0.8 * velRef.current + 0.2 * (d / dt);

    commit(angleRef.current + d);
  };

  const onUp = () => {
    draggingRef.current = false;
    setIsDown(false);
    if (capturedRef.current) {
      try {
        ref.current.releasePointerCapture(pidRef.current);
      } catch {}
      capturedRef.current = false;
    }
  };

  const linked =
    ring === "product"
      ? GEAR.product * opAngle
      : ring === "eco"
        ? GEAR.eco * opAngle
        : 0;
  const total = angle + linked;

  return (
    <AngleCtx.Provider value={total}>
      <div
        ref={ref}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerEnter={() => autoSpeed && setHoverPaused(true)}
        onPointerLeave={() => autoSpeed && setHoverPaused(false)}
        className={`${className} touch-none select-none ${
          isDown ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ transform: "translate(-50%, 50%)" }}
      >
        {/* GHOOMNE waala hissa */}
        <div
          className="absolute inset-0 will-change-transform"
          style={{ transform: `rotate(${total}deg)`, transformOrigin: "50% 50%" }}
        >
          {spin}
        </div>
        {/* Static overlay — looping icons yahan aate hain */}
        {children}
      </div>
    </AngleCtx.Provider>
  );
}

/* Ring 2 ke channels — click karke select hota hai */
const CHANNELS = [
  { id: "mail", icon: Mail, color: "#0B4EA2", label: "Email" },
  { id: "sms", icon: MessageSquareText, color: "#0B4EA2", label: "SMS" },
  { id: "ai", icon: Sparkle, color: "#8B5CF6", label: "AI" },
  { id: "whatsapp", icon: FaWhatsapp, color: "#25D366", label: "WhatsApp" },
  { id: "telegram", icon: Send, color: "#0EA5E9", label: "Telegram" },
  { id: "instagram", icon: FaInstagram, color: "#E1306C", label: "Instagram" },
  { id: "facebook", icon: FaFacebookF, color: "#1877F2", label: "Facebook" },
];

const TARGET_SECTORS = [
  { icon: ShoppingBag, label: "E-commerce", color: "#F97316" },
  { icon: HeartPulse, label: "Healthcare", color: "#EF4444" },
  { icon: GraduationCap, label: "Education", color: "#8B5CF6" },
  { icon: Landmark, label: "Government", color: "#2563EB" },
  { icon: Cpu, label: "Technology", color: "#06B6D4" },
];

const FUNCTION_ICON_COLORS = [
  "#7C3AED", // automation / AI
  "#0EA5E9", // interaction / links
  "#F59E0B", // campaigns / attention
  "#10B981", // commerce / success
  "#EC4899", // forms / engagement
];

const clampChannel = (channel) =>
  CHANNELS.find((item) => item.id === channel) || CHANNELS.find((item) => item.id === "whatsapp");

const hexToRgb = (hex) => {
  const raw = hex.replace("#", "");
  const full = raw.length === 3 ? raw.split("").map((c) => c + c).join("") : raw;
  const value = parseInt(full, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
};

const mixWithWhite = (hex, ratio = 0.85) => {
  const { r, g, b } = hexToRgb(hex);
  const mix = (v) => Math.round(v + (255 - v) * ratio);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
};

const darkenHex = (hex, ratio = 0.2) => {
  const { r, g, b } = hexToRgb(hex);
  const tone = (v) => Math.max(0, Math.round(v * (1 - ratio)));
  return `rgb(${tone(r)}, ${tone(g)}, ${tone(b)})`;
};

const alphaColor = (hex, alpha = 0.2) => {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

function getChannelTheme(channel) {
  const selected = clampChannel(channel);
  const base = selected.color;
  return {
    base,
    deep: darkenHex(base, 0.22),
    ring2Base: mixWithWhite(base, 0.93),
    ring2Hover: mixWithWhite(base, 0.88),
    ring2Selected: mixWithWhite(base, 0.82),
    ring3Base: mixWithWhite(base, 0.95),
    ring3Hover: mixWithWhite(base, 0.9),
    ring4Base: mixWithWhite(base, 0.97),
    ring4Hover: mixWithWhite(base, 0.93),
    line: mixWithWhite(base, 0.74),
    borderStrong: mixWithWhite(base, 0.68),
    borderSoft: mixWithWhite(base, 0.82),
    shadow: alphaColor(base, 0.34),
    shadowSoft: alphaColor(base, 0.2),
    shadowRest: alphaColor(base, 0.11),
    glow: alphaColor(base, 0.14),
    pulse: alphaColor(base, 0.24),
    pulseSoft: alphaColor(base, 0.14),
    text: darkenHex(base, 0.25),
  };
}

/* Selected channel ke hisaab se ring 3 (product) ka content. */
const CHANNEL_CONTENT = {
  whatsapp: {
    product: [
      { icon: Bot, label: "Chatbot" },
      { icon: MousePointerClick, label: "Button" },
      { icon: Megaphone, label: "Broadcast" },
      { icon: CircleDollarSign, label: "Pay" },
      { icon: ClipboardList, label: "Form" },
    ],
  },
  instagram: {
    product: [
      { icon: MessageSquareText, label: "DM Automation" },
      { icon: Sparkles, label: "Story Reply" },
      { icon: Megaphone, label: "Broadcast" },
      { icon: ShoppingBag, label: "Catalog" },
      { icon: Users, label: "Comments" },
    ],
  },
  facebook: {
    product: [
      { icon: MessageSquareText, label: "Messenger Bot" },
      { icon: Megaphone, label: "Campaigns" },
      { icon: MousePointerClick, label: "Click Ads" },
      { icon: Users, label: "Leads" },
      { icon: Star, label: "Reviews" },
    ],
  },
  mail: {
    product: [
      { icon: Megaphone, label: "Campaigns" },
      { icon: Send, label: "Sequences" },
      { icon: ClipboardList, label: "Templates" },
      { icon: ReceiptText, label: "Invoices" },
      { icon: Users, label: "Lists" },
    ],
  },
  sms: {
    product: [
      { icon: Megaphone, label: "Bulk SMS" },
      { icon: ShieldCheck, label: "OTP" },
      { icon: Zap, label: "Alerts" },
      { icon: MousePointerClick, label: "Short Links" },
      { icon: ClipboardList, label: "Templates" },
    ],
  },
  ai: {
    product: [
      { icon: Bot, label: "AI Agent" },
      { icon: Sparkles, label: "Auto-Reply" },
      { icon: Users, label: "Lead Qualify" },
      { icon: CalendarCheck, label: "Booking" },
      { icon: Headset, label: "Handoff" },
    ],
  },
  telegram: {
    product: [
      { icon: Bot, label: "Bot" },
      { icon: Megaphone, label: "Channels" },
      { icon: Users, label: "Groups" },
      { icon: ClipboardList, label: "Forms" },
      { icon: Zap, label: "Alerts" },
    ],
  },
};

/*
   Shared sector geometry.
   IMPORTANT: pie wedges AND their icons use the SAME centre-angle formula.
   This removes tiny alignment drift and guarantees that every icon stays
   centred inside the pie segment that visually owns it.
*/
const visibleSectorStep = (visibleCount) => 180 / visibleCount;
const visibleSectorCenter = (index, visibleCount) =>
  -90 + visibleSectorStep(visibleCount) / 2 + index * visibleSectorStep(visibleCount);

/*
   OrbitLoop — icons ko arc par LOOP karata hai.
   Ring ghoomta hai to icon right horizon se neeche jaate hi turant
   left horizon se upar aa jaata hai (aur ulta) — infinite carousel.

   `radius` deliberately sits near the CENTRE of the exposed annular band,
   not near its outside edge. That keeps the whole icon + label safely inside
   its pie wedge instead of spilling into the next ring / outside the circle.
*/
function OrbitLoop({ items, radius = 41, render }) {
  const angle = useContext(AngleCtx);
  const N = items.length;
  const wrap = (v) => ((v % 180) + 180) % 180;

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {items.map((item, i) => {
        // EXACT same centre angle used by PieSectors below.
        const base = visibleSectorCenter(i, N);
        const phi = wrap(base + angle + 90) - 90; // [-90, 90)
        const rad = (phi * Math.PI) / 180;
        const left = 50 + radius * Math.sin(rad);
        const top = 50 - radius * Math.cos(rad);
        const edge = 90 - Math.abs(phi); // horizon se doori
        const opacity = Math.max(0, Math.min(1, edge / 12));

        return (
          <div
            key={item.label || item.id || i}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              opacity,
              // Prevent a long label from unexpectedly making the visual
              // footprint wider than its wedge on smaller screens.
              maxWidth: N >= 7 ? "78px" : "116px",
            }}
          >
            {render(item, i)}
          </div>
        );
      })}
    </div>
  );
}

const frostedSectorBackground = (color, emphasis = 0) => {
  const tint = emphasis === 2 ? 48 : emphasis === 1 ? 45 : 42;
  const mid = emphasis === 2 ? 62 : emphasis === 1 ? 64 : 66;
  const low = emphasis === 2 ? 70 : emphasis === 1 ? 72 : 74;
  return `linear-gradient(145deg,
    color-mix(in srgb, ${color} ${tint}%, rgba(255,255,255,0.92)) 0%,
    color-mix(in srgb, ${color} ${mid}%, rgba(255,255,255,0.44)) 48%,
    color-mix(in srgb, ${color} ${low}%, rgba(255,255,255,0.22)) 100%)`;
};

/*
   PieSectors — reusable full-circle segmented disc.
   `visibleCount` = upar ke semicircle par kitne icon/segments dikhne hain.
   Full circle me uske double sectors bante hain, isliye rotation ke waqt
   separators aur hover wedge kabhi break nahi hote.
*/
function PieSectors({
  visibleCount = 5,
  lift = 13,
  baseFill = "#FFFFFF",
  hoverFill = "#F0FBF5",
  lineColor = "#D9E7E1",
  borderColor = "#D8EBE3",
  selectedIndex = null,
  selectedLift = 17,
  selectedFill = "#E6F9EF",
  selectedShadowColor = "rgba(16,185,87,0.22)",
  hoverShadowColor = "rgba(7,94,84,0.13)",
  restShadowColor = "rgba(15,23,42,0.08)",
  discShadowColor = "rgba(15,23,42,0.08)",
  onSectorClick = null,
}) {
  const [hovered, setHovered] = useState(null);
  const fullCount = visibleCount * 2;
  const step = visibleSectorStep(visibleCount);
  const R = 50;

  const pt = (phi) => {
    const rad = (phi * Math.PI) / 180;
    const x = Number((50 + R * Math.sin(rad)).toFixed(4));
    const y = Number((50 - R * Math.cos(rad)).toFixed(4));
    return `${x}% ${y}%`;
  };

  const arcPoints = (mid) => {
    const start = mid - step / 2;
    const samples = 6;
    return Array.from({ length: samples + 1 }, (_, i) =>
      pt(start + (step * i) / samples)
    ).join(", ");
  };

  return (
    <div
      suppressHydrationWarning
      className="vs-frosted-ring absolute inset-0 rounded-full"
      style={{
        border: `1px solid color-mix(in srgb, ${borderColor} 62%, rgba(255,255,255,0.72))`,
        boxShadow: `
          0 20px 48px ${discShadowColor},
          0 8px 18px rgba(15,23,42,0.055),
          inset 0 1px 0 rgba(255,255,255,0.94),
          inset 0 -1px 0 rgba(255,255,255,0.22),
          inset 0 0 32px 10px rgba(255,255,255,0.16)
        `,
      }}
    >
      {Array.from({ length: fullCount }, (_, index) => {
        const mid = visibleSectorCenter(index, visibleCount);
        const rad = (mid * Math.PI) / 180;
        const isHover = hovered === index;
        const isSelected =
          selectedIndex !== null && index % visibleCount === selectedIndex;
        const activeLift = isSelected ? selectedLift : isHover ? lift : 0;
        const dx = activeLift * Math.sin(rad);
        const dy = -activeLift * Math.cos(rad);

        return (
          <div
            key={index}
            role={onSectorClick ? "button" : undefined}
            tabIndex={onSectorClick ? 0 : undefined}
            onPointerEnter={() => setHovered(index)}
            onPointerLeave={() =>
              setHovered((current) => (current === index ? null : current))
            }
            onClick={() => onSectorClick?.(index % visibleCount)}
            onKeyDown={(event) => {
              if (!onSectorClick) return;
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSectorClick(index % visibleCount);
              }
            }}
            className={`absolute inset-0 transition-[transform,background-color,filter] duration-300 ease-out will-change-transform ${
              onSectorClick ? "cursor-pointer" : ""
            }`}
            style={{
              clipPath: `polygon(50% 50%, ${arcPoints(mid)})`,
              transform: `translate(${dx}px, ${dy}px)`,
              background: frostedSectorBackground(
                isSelected ? selectedFill : isHover ? hoverFill : baseFill,
                isSelected ? 2 : isHover ? 1 : 0
              ),
              backdropFilter: "blur(18px) saturate(145%)",
              WebkitBackdropFilter: "blur(18px) saturate(145%)",
              boxShadow: isSelected
                ? "inset 0 1px 0 rgba(255,255,255,0.88), inset 0 -1px 0 rgba(255,255,255,0.16)"
                : isHover
                  ? "inset 0 1px 0 rgba(255,255,255,0.82), inset 0 -1px 0 rgba(255,255,255,0.14)"
                  : "inset 0 1px 0 rgba(255,255,255,0.72), inset 0 -1px 0 rgba(255,255,255,0.10)",
              filter: isSelected
                ? `drop-shadow(0 22px 20px ${selectedShadowColor}) drop-shadow(0 3px 5px rgba(255,255,255,0.38))`
                : isHover
                  ? `drop-shadow(0 18px 17px ${hoverShadowColor}) drop-shadow(0 2px 4px rgba(255,255,255,0.30))`
                  : `drop-shadow(0 7px 9px ${restShadowColor})`,
              zIndex: isSelected ? 24 : isHover ? 20 : 1,
            }}
          />
        );
      })}

      {/* Same radial separator treatment for Ring 2 / 3 / 4. */}
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-full">
        {Array.from({ length: visibleCount }, (_, index) => {
          const deg = step / 2 + index * step;
          return (
            <span
              key={deg}
              className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2"
              style={{
                background: `linear-gradient(to bottom, rgba(255,255,255,0.82), ${lineColor} 24%, ${lineColor} 76%, rgba(255,255,255,0.28))`,
                boxShadow: "0 0 1px rgba(255,255,255,0.5)",
                transform: `rotate(${deg}deg)`,
                transformOrigin: "50% 50%",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

/* Ring 2 — selected segment is permanently highlighted/raised and every
   segment itself is clickable. Selecting a segment snaps it to 12 o'clock. */
function ChannelPieSectors() {
  const { channel, setChannel, dragDist } = useContext(RotaryCtx);
  const theme = getChannelTheme(channel);
  const selectedIndex = Math.max(
    0,
    CHANNELS.findIndex((item) => item.id === channel)
  );

  return (
    <PieSectors
      visibleCount={CHANNELS.length}
      baseFill={theme.ring2Base}
      lift={10}
      selectedIndex={selectedIndex}
      selectedLift={18}
      selectedFill={theme.ring2Selected}
      hoverFill={theme.ring2Hover}
      lineColor={theme.line}
      borderColor={theme.borderStrong}
      selectedShadowColor={theme.shadow}
      hoverShadowColor={theme.shadowSoft}
      restShadowColor={theme.shadowRest}
      discShadowColor={theme.shadowRest}
      onSectorClick={(index) => {
        if (dragDist.current > 4) return;
        const item = CHANNELS[index];
        if (item) setChannel(item.id);
      }}
    />
  );
}

/* Ring 2 — clickable channel icons (looping). Click = channel select. */
function ChannelIcons() {
  const { channel, setChannel, dragDist } = useContext(RotaryCtx);
  const theme = getChannelTheme(channel);

  return (
    <OrbitLoop
      items={CHANNELS}
      radius={39.5}
      render={(c) => {
        const Icon = c.icon;
        const active = channel === c.id;
        return (
          <button
            type="button"
            onClick={() => {
              if (dragDist.current > 4) return; // drag tha, click nahi
              setChannel(c.id);
            }}
            aria-pressed={active}
            className="pointer-events-auto flex flex-col items-center gap-1 bg-transparent"
          >
            <span
              className={`flex h-10 w-10 items-center justify-center transition-[transform,filter,opacity] duration-300 sm:h-11 sm:w-11 lg:h-12 lg:w-12 ${
                active ? "scale-[1.18]" : "opacity-90"
              }`}
              style={{
                color: c.color,
                filter: active
                  ? `drop-shadow(0 8px 12px ${theme.shadow})`
                  : "none",
              }}
            >
              <Icon className="h-[23px] w-[23px] sm:h-[25px] sm:w-[25px] lg:h-[28px] lg:w-[28px]" />
            </span>
            <span
              className={`text-[9px] sm:text-[10px] ${
                active ? "font-extrabold" : "font-semibold"
              }`}
              style={{ color: active ? theme.text : "rgba(49,73,65,0.7)" }}
            >
              {c.label}
            </span>
          </button>
        );
      }}
    />
  );
}

/* Ring 3 — selected channel ke products (looping, fade on change) */
function ProductIcons() {
  const { channel } = useContext(RotaryCtx);
  const items = (CHANNEL_CONTENT[channel] || CHANNEL_CONTENT.whatsapp).product;

  return (
    <motion.div
      key={`product-${channel}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="absolute inset-0"
    >
      <OrbitLoop
        items={items}
        radius={41.8}
        render={(it, index) => {
          const Icon = it.icon;
          const iconColor = FUNCTION_ICON_COLORS[index % FUNCTION_ICON_COLORS.length];
          return (
            <IconCard
              label={it.label}
              iconColor={iconColor}
              labelColor={darkenHex(iconColor, 0.2)}
            >
              <Icon size={19} />
            </IconCard>
          );
        }}
      />
    </motion.div>
  );
}

/* Ring 4 — sectors served (looping) */
function EcoIcons() {
  const items = TARGET_SECTORS;

  return (
    <div className="absolute inset-0">
      <OrbitLoop
        items={items}
        radius={43.2}
        render={(it) => {
          const Icon = it.icon;
          return (
            <IconCard
              label={it.label}
              className="scale-90 origin-bottom"
              iconColor={it.color}
              labelColor={darkenHex(it.color, 0.18)}
            >
              <Icon size={19} />
            </IconCard>
          );
        }}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                           INDEPENDENT LAYER SWAY                            */
/* -------------------------------------------------------------------------- */

function LayerMotion({ children, className = "" }) {
  return (
    <div className={className} style={{ transformOrigin: "50% 100%" }}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*   CORE DOME — white logo + capsule chips on the deep Vertex blue gradient   */
/* -------------------------------------------------------------------------- */

function CoreLogo({ className = "h-auto w-[74px] object-contain sm:w-[92px] lg:w-[112px]" }) {
  const [inverted, setInverted] = useState(false);

  return (
    <img
      src={inverted ? sitePath("/assets/images/logo.png") : sitePath("/assets/images/logo-white.png")}
      alt="Vertex Suite"
      className={className}
      style={inverted ? { filter: "brightness(0) invert(1)" } : undefined}
      onError={() => setInverted(true)}
    />
  );
}

/* The dark dome dissolves on its way up: solid at the seam, gone by the time
   it reaches the logo — so the logo floats instead of sitting on a hard block. */
const DOME_FADE =
  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.16) 9%, rgba(0,0,0,0.55) 20%, rgba(0,0,0,0.88) 30%, #000 40%)";

function CoreDome({ logoAnchorRef }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-full">
      {/* Deep gradient — the 50% stop is VS.seam, i.e. the exact colour of the
          slab below, so the dome and the slab read as one solid mass. */}
      <span
        className="absolute inset-0 rounded-full"
        style={{
          background: `linear-gradient(180deg, ${VS.sky} 0%, ${VS.mid} 26%, ${VS.seam} 50%, ${VS.deep} 72%, ${VS.ink} 100%)`,
          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.18)`,
          maskImage: DOME_FADE,
          WebkitMaskImage: DOME_FADE,
        }}
      />

      {/* Soft top-light so the dome doesn't read flat */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(120% 80% at 50% -10%, rgba(255,255,255,0.3) 0%, transparent 58%)",
          maskImage: DOME_FADE,
          WebkitMaskImage: DOME_FADE,
        }}
      />

      {/* Invisible start marker. The actual logo is rendered once, outside the
          clipped rotary canvas, so it can physically travel into the section below. */}
      <div
        ref={logoAnchorRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute left-1/2 top-[15%] z-30 -translate-x-1/2"
      >
        <CoreLogo />
      </div>

      {/* Two endless capsule lanes. Row 1 = left → right, row 2 = right → left.
          The mask also creates a soft transparent pocket exactly behind the logo. */}
      <div
        className="absolute inset-x-0 top-[18%] z-10 hidden flex-col gap-2 overflow-hidden md:flex"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, #000 11%, #000 36%, transparent 46%, transparent 54%, #000 64%, #000 89%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, #000 11%, #000 36%, transparent 46%, transparent 54%, #000 64%, #000 89%, transparent 100%)",
        }}
      >
        {CORE_CHIPS.map((row, rowIndex) => {
          const repeated = [...row, ...row, ...row];
          const direction = rowIndex === 0 ? "vs-core-capsules-ltr" : "vs-core-capsules-rtl";
          const duration = rowIndex === 0 ? 17 : 20;

          return (
            <div key={rowIndex} className="w-full overflow-hidden whitespace-nowrap">
              <div
                className="vs-core-marquee-track vs-anim flex w-max will-change-transform"
                style={{ animation: `${direction} ${duration}s linear infinite` }}
              >
                {[0, 1].map((copyIndex) => (
                  <div
                    key={copyIndex}
                    aria-hidden={copyIndex === 1 ? "true" : undefined}
                    className="flex shrink-0 items-center gap-2 pr-2"
                  >
                    {repeated.map((chip, chipIndex) => (
                      <span
                        key={`${copyIndex}-${chip}-${chipIndex}`}
                        className="rounded-[8px] px-3 py-1.5 text-[clamp(0.6rem,0.86vw,0.8rem)] font-semibold leading-none text-white"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.16)",
                          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.14)",
                          opacity: chipIndex % row.length === 1 ? 1 : 0.82,
                        }}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              ROTARY DIAGRAM                                */
/* -------------------------------------------------------------------------- */
/*
   Ring sizes: eco 100% / product 78% / channels 56% / core 34%.
   Pulse box == ring 4 ka diameter (100%), isliye scale(1) BILKUL outermost
   rim par baithta hai aur har pulse wahin se janm leti hai.
*/

function RotaryPlatformDiagram({ logoAnchorRef }) {
  const { channel } = useContext(RotaryCtx);
  const theme = getChannelTheme(channel);

  return (
    <div
      className="
        relative
        mx-auto
        mt-28
        w-full
        max-w-[1080px]
        aspect-[2/1]
        [clip-path:polygon(-40%_-60%,140%_-60%,140%_100%,-40%_100%)]
        sm:mt-32
      "
    >
      {/* ============================================================= */}
      {/*  PULSATING REPEL — copied from the supplied reference code.  */}
      {/*  Same 100% geometry as Ring 4, so scale(1) starts exactly on  */}
      {/*  the outer rim and each wave expands away from the platform.  */}
      {/* ============================================================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 z-[1] w-[100%] aspect-square -translate-x-1/2 translate-y-1/2"
      >
        {[0, 1.1, 2.2].map((delay) => (
          <span
            key={delay}
            className="vs-anim vs-glass-pulse absolute inset-0 rounded-full"
            style={{
              opacity: 0,
              background: `
                radial-gradient(circle at 50% 8%, rgba(255,255,255,0.34), transparent 42%),
                linear-gradient(145deg, rgba(255,255,255,0.18), ${theme.pulseSoft})
              `,
              borderColor: `color-mix(in srgb, ${theme.borderSoft} 58%, rgba(255,255,255,0.64))`,
              boxShadow: `
                0 18px 52px ${theme.pulseSoft},
                inset 0 1px 0 rgba(255,255,255,0.72),
                inset 0 -1px 0 rgba(255,255,255,0.14),
                inset 0 0 26px 9px rgba(255,255,255,0.11)
              `,
              animation: `vs-ring-pulse 3.3s cubic-bezier(0.18,0.72,0.22,1) ${delay}s infinite`,
              willChange: "transform, opacity, filter",
            }}
          />
        ))}
      </div>

      {/* Ambient glow under the dome, tinted by the selected channel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-[4%] h-[40%] w-[40%] -translate-x-1/2 rounded-full blur-3xl transition-colors duration-500"
        style={{ background: `radial-gradient(circle, ${theme.glow} 0%, transparent 72%)` }}
      />

      {/* ============================================================= */}
      {/*        RING 4 — TARGET SECTORS SERVED                         */}
      {/* ============================================================= */}

      <RotaryLayer
        ring="eco"
        autoSpeed={-2.4}
        className="absolute left-1/2 bottom-0 z-10 w-[100%] aspect-square"
        spin={
          <PieSectors
            visibleCount={5}
            baseFill={theme.ring4Base}
            lift={12}
            hoverFill={theme.ring4Hover}
            lineColor={theme.line}
            borderColor={theme.borderSoft}
            selectedShadowColor={theme.shadowSoft}
            hoverShadowColor={theme.shadowSoft}
            restShadowColor={theme.shadowRest}
            discShadowColor={theme.shadowRest}
          />
        }
      >
        <EcoIcons />
      </RotaryLayer>

      {/* ============================================================= */}
      {/*   RING 3 — PRODUCT PIE (10 sectors, hover = exploded lift)    */}
      {/* ============================================================= */}

      <RotaryLayer
        ring="product"
        autoSpeed={3.4}
        className="absolute left-1/2 bottom-0 z-20 w-[78%] aspect-square"
        spin={
          <PieSectors
            visibleCount={5}
            baseFill={theme.ring3Base}
            lift={14}
            hoverFill={theme.ring3Hover}
            lineColor={theme.line}
            borderColor={theme.borderSoft}
            selectedShadowColor={theme.shadowSoft}
            hoverShadowColor={theme.shadowSoft}
            restShadowColor={theme.shadowRest}
            discShadowColor={theme.shadowRest}
          />
        }
      >
        <ProductIcons />
      </RotaryLayer>

      {/* ============================================================= */}
      {/*   RING 2 — CHANNELS (rotary DRIVER + clickable selection)     */}
      {/* ============================================================= */}

      <RotaryLayer
        ring="op"
        className="absolute left-1/2 bottom-0 z-30 w-[56%] aspect-square"
        spin={<ChannelPieSectors />}
      >
        {/* Halo arc that hugs the dome */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 aspect-[2/1] w-[62%] -translate-x-1/2 -translate-y-full rounded-t-full border border-b-0"
          style={{ borderColor: theme.borderStrong }}
        />
        <ChannelIcons />
      </RotaryLayer>

      {/* ============================================================= */}
      {/*        RING 1 — CORE DOME (logo + capsules, static)           */}
      {/* ============================================================= */}

      <LayerMotion className="pointer-events-none absolute left-1/2 bottom-0 z-40 w-[34%] aspect-square -translate-x-1/2 translate-y-1/2">
        <CoreDome logoAnchorRef={logoAnchorRef} />
      </LayerMotion>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*        FOUNDATION BAND — the dome bleeding into a full-width dark slab      */
/* -------------------------------------------------------------------------- */

const FOUNDATION_CARDS = [
  {
    icon: Users,
    title: "One customer record",
    copy: "Every message, order, payment and ticket resolves back to the same person — across all channels.",
  },
  {
    icon: ShieldCheck,
    title: "Official Meta rails",
    copy: "Verified APIs, priority template approvals and number migration handled end to end.",
  },
  {
    icon: Bot,
    title: "Agents that act",
    copy: "Qualify a lead, book a slot, take the payment, then hand to a human with the full thread.",
  },
  {
    icon: Landmark,
    title: "Runs at state scale",
    copy: "The same stack behind government helplines through festival-season peak load.",
  },
];

function PlatformFoundation({ logoTargetRef }) {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${VS.seam} 0%, ${VS.deep} 38%, ${VS.ink} 100%)`,
      }}
    >
      {/* faint grid, same language as the hero */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(ellipse 70% 90% at 50% 0%, black 20%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 90% at 50% 0%, black 20%, transparent 100%)",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#2E9BF0]/25 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#10b957]/15 blur-3xl"
      />

      <div className={`${SHELL} relative pb-14 pt-12 text-center sm:pb-16 sm:pt-16`}>
        {/* Invisible landing marker for the single travelling logo. It keeps the
            exact final spacing without rendering a second visible logo. */}
        <span
          ref={logoTargetRef}
          aria-hidden="true"
          className="invisible mx-auto mb-6 flex w-fit items-center justify-center"
        >
          <CoreLogo className="h-auto w-[76px] object-contain sm:w-[92px]" />
        </span>

        <Reveal>
          <h2 className="ps-section-heading mt-0! mb-3! mx-auto max-w-[840px] text-[clamp(1.6rem,3.4vw,2.75rem)] font-extrabold leading-[1.12] tracking-tight text-white!">
            Built on the Vertex Graph
          </h2>

          <p className="!mx-auto !mb-7 max-w-[660px] text-[1rem] font-normal leading-[1.7] text-white/70 sm:text-[1.06rem]">
            A live model of your business, assembled from your conversations,
            your orders and your systems — so every channel answers with the
            same context.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full! border border-white/40 bg-white/5 px-6 py-3 text-[0.92rem] font-semibold !text-white no-underline! backdrop-blur transition-all duration-300 hover:border-white/70 hover:bg-white/12"
          >
            See how it works
            <ArrowRight size={16} strokeWidth={2.4} />
          </Link>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {FOUNDATION_CARDS.map(({ icon: Icon, title, copy }, index) => (
            <Reveal key={title} delay={index * 0.07} className="h-full">
              <div className="flex h-full flex-col rounded-[18px] bg-white p-5 shadow-[0_18px_44px_rgba(4,26,58,0.28)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#EAF3FF] text-[#0B4EA2]">
                  <Icon size={20} strokeWidth={2.1} />
                </span>
                <span className="mt-4 block text-[1rem] font-extrabold tracking-tight text-[#071B4D]">
                  {title}
                </span>
                <span className="mt-2 block text-[0.86rem] font-normal leading-[1.65] text-[#5B667A]">
                  {copy}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*   TRAVELLING BRAND MARK — one logo, two measured anchors, scroll-linked     */
/* -------------------------------------------------------------------------- */

function TravellingVertexLogo({ journeyRef, startRef, endRef }) {
  const [geometry, setGeometry] = useState(null);

  const { scrollYProgress } = useScroll({
    target: journeyRef,
    offset: ["start 85%", "end 15%"],
  });

  /* A light spring removes wheel/trackpad stepping without disconnecting the
     motion from scroll. Going upward automatically reverses the exact path. */
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 30,
    mass: 0.22,
  });

  useEffect(() => {
    const measure = () => {
      const journey = journeyRef.current;
      const start = startRef.current;
      const end = endRef.current;
      if (!journey || !start || !end) return;

      const journeyRect = journey.getBoundingClientRect();
      const startRect = start.getBoundingClientRect();
      const endRect = end.getBoundingClientRect();

      if (!startRect.width || !endRect.width) return;

      setGeometry({
        left: startRect.left - journeyRect.left,
        top: startRect.top - journeyRect.top,
        width: startRect.width,
        dx: endRect.left - startRect.left,
        dy: endRect.top - startRect.top,
        endScale: endRect.width / startRect.width,
      });
    };

    measure();

    const observer = new ResizeObserver(measure);
    if (journeyRef.current) observer.observe(journeyRef.current);
    if (startRef.current) observer.observe(startRef.current);
    if (endRef.current) observer.observe(endRef.current);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [journeyRef, startRef, endRef]);

  const dx = geometry?.dx ?? 0;
  const dy = geometry?.dy ?? 0;
  const endScale = geometry?.endScale ?? 1;

  /* Hold in the innermost circle first, travel through the seam, then settle
     exactly on the centered Vertex Suite landing marker. */
  const x = useTransform(smoothProgress, [0, 0.33, 0.62, 1], [0, 0, dx, dx]);
  const y = useTransform(smoothProgress, [0, 0.33, 0.62, 1], [0, 0, dy, dy]);
  const scale = useTransform(
    smoothProgress,
    [0, 0.33, 0.62, 1],
    [1, 1, endScale, endScale]
  );

  if (!geometry) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute z-[70]"
      style={{
        left: geometry.left,
        top: geometry.top,
        width: geometry.width,
        x,
        y,
        scale,
        transformOrigin: "top left",
        willChange: "transform",
      }}
    >
      <CoreLogo className="block h-auto w-full object-contain drop-shadow-[0_12px_22px_rgba(4,31,78,0.22)]" />
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              PLATFORM SECTION                              */
/* -------------------------------------------------------------------------- */

function PlatformSection() {
  const journeyRef = useRef(null);
  const logoStartRef = useRef(null);
  const logoTargetRef = useRef(null);

  return (
    <div ref={journeyRef} className="relative isolate">
      <section className="relative overflow-hidden bg-white pb-0 pt-16 sm:pt-24 lg:pt-28">
        <div className={`${SHELL} relative`}>
          {/* ============================================================= */}
          {/*                               TITLE                          */}
          {/* ============================================================= */}

          <Reveal onMount>
            <div className="mx-auto max-w-[950px] text-center">
              <h2 className="ps-section-heading -mt-16 mx-auto max-w-none whitespace-nowrap text-center text-[clamp(1.65rem,4.4vw,4.2rem)] font-extrabold leading-[1.1] tracking-normal text-[#111827] max-md:whitespace-normal">
                Meet the{" "}
                <span
                  className="ps-section-heading !text-[#10b957]"
                  style={{ color: "#10b957" }}
                >
                  platform
                </span>{" "}
                keeping every conversation moving
              </h2>
            </div>
          </Reveal>

          {/* ============================================================= */}
          {/*   DIAGRAM — rotary dials + looping icons + channel selection  */}
          {/* ============================================================= */}

          <Reveal onMount delay={0.15}>
            <RotaryProvider>
              <RotaryPlatformDiagram logoAnchorRef={logoStartRef} />
            </RotaryProvider>
          </Reveal>
        </div>
      </section>

      {/* The dome continues straight into this slab — same colour at the seam */}
      <PlatformFoundation logoTargetRef={logoTargetRef} />

      {/* Single visual logo: source → target on scroll, target → source on scroll-up. */}
      <TravellingVertexLogo
        journeyRef={journeyRef}
        startRef={logoStartRef}
        endRef={logoTargetRef}
      />
    </div>
  );
}

/* Rotating headline words for the leadership block. */
const LEADER_WORDS = [
  "Real-World Solutions",
  "Successful Ventures",
  "Meaningful Innovation",
  "Lasting Impact",
  "Sustainable Growth",
];

function RotatingWords() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % LEADER_WORDS.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="ps-section-heading relative block h-[1.35em] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
          className="absolute inset-x-0 block text-[#10b957]"
        >
          {LEADER_WORDS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* Founders — replace names/links before go-live. */
const founders = [
  {
    name: "Sazal Malhotra", // TODO: real name
    role: "Founder & Director",
    bio: "Leads technology strategy, platform architecture, AI and product development.",
    linkedin: "https://www.linkedin.com/", // TODO
    image: sitePath("/assets/images/Sazal Malhotra.webp"),
  },
  {
    name: "Shailendra Anand", // TODO: real name
    role: "Founder & Director",
    bio: "Leads marketing strategy, brand growth, partnerships and market expansion.",
    linkedin: "https://www.linkedin.com/", // TODO
    image: sitePath("/assets/images/anand sir.webp"),
  },
];

/* ── Page ──────────────────────────────────────────────────────── */
function ImpactSection() {
  return (
    <section className="flex min-h-screen items-center border-y border-[#E8EDF6] bg-white">
      <div className={`${SHELL} w-full py-12 sm:py-16`}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
          {/* Photo collage - staggered 2x2 like the reference */}
          <Reveal direction="left">
            <div className="grid grid-cols-2 grid-rows-2 gap-4">
              <AboutPhoto
                src={sitePath("/assets/images/about1.webp")}
                alt="Team working with a client"
                className="aspect-[16/9]"
              />
              <AboutPhoto
                src={sitePath("/assets/images/about2.webp")}
                alt="Support specialist on a call"
                className="aspect-[16/9]"
              />
              <AboutPhoto
                src={sitePath("/assets/images/about3.webp")}
                alt="Customer chatting with a business"
                className="aspect-[16/9]"
              />
              <AboutPhoto
                src={sitePath("/assets/images/about4.webp")}
                alt="Dashboard in use"
                className="aspect-[16/9]"
              />
            </div>
          </Reveal>

          {/* Copy + mini features + CTA */}
          <Reveal direction="right">
            <span className="mb-2 block text-[0.7rem] font-bold uppercase tracking-[0.12em] text-green-600">
              What We're Building
            </span>
            <h2 className="ps-section-heading mt-3! mb-4! text-[clamp(1.65rem,4.4vw,4.2rem)] font-extrabold leading-[1.1] tracking-normal text-[#111827]">
              Technology Without{" "}
              <span className="ps-section-heading text-[#10b957]">Industry Boundaries</span>
            </h2>
            <p className="!mb-6 text-[0.96rem] font-normal leading-[1.75] text-[#46536B]">
              Our technology extends from conversational platforms and AI
              automation to complete digital ecosystems built around real
              business and industry needs.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-[10px]! border-2 border-green-600 bg-green-600 px-6 py-2.5 text-[0.9rem] font-semibold !text-white no-underline! transition-all duration-300 hover:opacity-90"
            >
              Contact us
              <ArrowRight size={16} strokeWidth={2.4} />
            </Link>
          </Reveal>
        </div>

        {/* Stats - one block per number */}
        <Reveal>
          <div className="mt-20 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {[
              { icon: Send, value: "100M+", label: "Messages Delivered" },
              { icon: ShieldCheck, value: "99.9%", label: "Platform Uptime" },
              { icon: Users, value: "500+", label: "Businesses Trust Us" },
              { icon: Headphones, value: "24x7", label: "Priority Support" },
            ].map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center gap-2.5 rounded-[16px] border border-[#BDEFD0] bg-white px-3 py-5 text-center shadow-[0_10px_28px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(16,185,87,0.12)] sm:flex-row sm:justify-center sm:gap-3.5 sm:text-left"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAFBF1] text-green-600 ring-4 ring-[#F3FCF7] sm:h-12 sm:w-12">
                  <Icon size={19} strokeWidth={2} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[1.25rem] font-extrabold leading-none tracking-tight text-[#071B4D] sm:text-[1.4rem]">
                    {value}
                  </span>
                  <span className="mt-1 block whitespace-nowrap text-[0.72rem] font-semibold text-[#5B667A] sm:text-[0.8rem]">
                    {label}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function AboutUs() {
  const [reviewsPaused, setReviewsPaused] = useState(false);
  const [achIndex, setAchIndex] = useState(0);

  /* Recognition showcase auto-advances every 4.2s. */
  useEffect(() => {
    const timer = window.setInterval(() => {
      setAchIndex((current) => (current + 1) % achievements.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <main className="about-page min-h-screen overflow-hidden bg-white">
      <style>{ABOUT_CSS}</style>

      {/* ── HERO — green band, pulsing center, orbiting platforms ── */}
      <section className="relative flex min-h-[calc(100vh-88px)] items-center overflow-hidden bg-[#EAFBF1] py-10 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(16,185,87,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,87,0.14) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 80% 110% at 50% 30%, black 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 110% at 50% 30%, black 40%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-10 h-[420px] w-[720px] max-w-full -translate-x-1/2 rounded-full bg-[#10b957]/[0.12] blur-3xl"
        />

        <div className={`${SHELL} relative grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14`}>
          <div className="text-left lg:-translate-x-6 xl:-translate-x-10">
            <Reveal onMount delay={0.04}>
              <div className="-mt-28 mb-8 inline-flex items-center gap-2 rounded-full border border-[#10b957]/25 bg-white/80 px-4 py-2 text-[0.76rem] font-extrabold uppercase tracking-[0.18em] text-[#10b957] shadow-[0_12px_28px_rgba(16,185,87,0.12)] backdrop-blur">
                About Vertex Suite
              </div>
            </Reveal>

            <Reveal onMount delay={0.08}>
              <h1 className="mt-0! mb-0! max-w-[690px] text-left text-[clamp(2.05rem,5.2vw,3rem)]! font-extrabold! leading-[1.05]! tracking-normal! text-[#292929]!">
                Who <span className="text-[#10b957]">We Are</span>
              </h1>
            </Reveal>

            <Reveal onMount delay={0.18}>
              <p className="!mb-0 mt-4 max-w-[690px] !text-[1.12rem] font-normal leading-[1.65] text-[#5B667A] xl:!text-[1.2rem] max-md:!text-[1rem] max-md:leading-[1.6]">
                Building the connected layer between conversations, commerce and
                business operations.
                <span className="mt-3 block">
                  <span className="font-bold text-[#0052CC]">Vertex Suite</span> brings{" "}
                  <span className="font-semibold text-[#0052CC]">SaaS</span>,{" "}
                  <span className="font-semibold text-[#0052CC]">CPaaS</span>,{" "}
                  <span className="font-semibold text-[#0052CC]">AI</span>,{" "}
                  <span className="font-semibold text-[#0052CC]">automation</span>{" "}
                  and{" "}
                  <span className="font-semibold text-[#10b957]">
                    conversational commerce
                  </span>{" "}
                  together to build connected platforms, digital services and
                  business solutions.
                </span>
              </p>
            </Reveal>

            <Reveal onMount delay={0.22}>
              <div className="mt-5 flex flex-wrap items-center justify-start gap-2">
                {[
                  { icon: Cloud, label: "SaaS" },
                  { icon: Share2, label: "CPaaS" },
                  { icon: Sparkles, label: "AI" },
                  { icon: Settings, label: "Automation" },
                  { icon: MessageSquareText, label: "Conversational Commerce" },
                ].map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[0.78rem] font-semibold text-[#46536B] shadow-[0_2px_6px_rgba(15,23,42,0.05)]"
                  >
                    <Icon size={13} strokeWidth={2.2} className="text-green-600" />
                    {label}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal onMount delay={0.24}>
              <div className="mt-6 inline-flex items-center gap-2 text-[0.86rem] font-semibold text-green-600">
                <Building2 size={15} strokeWidth={2.2} className="text-green-600" />
                A platform by Atmik Bharat Industries Pvt. Ltd.
              </div>
            </Reveal>

            <Reveal onMount delay={0.26}>
              <div className="mt-14 flex flex-wrap items-center justify-start gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-[10px]! border-2 border-green-600 bg-green-600 px-6 py-2.5 text-[0.9rem] font-semibold !text-white no-underline! transition-all duration-300 hover:opacity-90"
                >
                  Talk to our team
                  <ArrowRight size={16} strokeWidth={2.4} />
                </Link>
                <Link
                  to="/pricing"
                  className="inline-flex items-center justify-center gap-2 rounded-[10px] border-2 border-green-600 bg-white px-6 py-2.5 text-[0.9rem] font-semibold text-green-600 no-underline! transition-all duration-300 hover:bg-[#EAFBF1]"
                >
                  See pricing
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal onMount delay={0.16} direction="right">
            <div className="relative overflow-hidden rounded-[22px] lg:scale-[1.08] xl:scale-[1.12]">
              <img
                src={sitePath("/assets/images/aboutus.webp")}
                alt="Vertex Suite team and platform"
                className="h-full min-h-[340px] w-full object-cover sm:min-h-[460px]"
                loading="eager"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <ImpactSection />

      {/* ── LEADERSHIP + VISION & MISSION ─────────────────────────── */}
      <section className="flex min-h-[85vh] items-center bg-[#FAFCFF]">
        <div className={`${SHELL} w-full pt-12 sm:pt-16`}>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
            {/* LEFT — animated headline + founders */}
            <Reveal direction="left">
              <h2 className="ps-section-heading mt-0! mb-0! text-[clamp(1.65rem,4.4vw,4.2rem)] font-extrabold leading-[1.1] tracking-normal text-[#111827]">
                Leadership that truns ideas into
                <RotatingWords />
              </h2>

              {/* Founders */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {founders.map(({ name, role, bio, linkedin, image }) => (
                  <div
                    key={role}
                    className="group flex h-full flex-col rounded-[18px] border border-[#E2E8F3] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-green-600/30 hover:shadow-[0_18px_40px_rgba(16,185,87,0.12)]"
                  >
                    <div className="flex items-center gap-3.5">
                      <FounderAvatar src={image} name={name} />
                      <span className="min-w-0">
                        <span className="block text-[1.02rem] font-extrabold leading-[1.3] tracking-tight text-[#071B4D]">
                          {name}
                        </span>
                        <span className="mt-0.5 block text-[0.76rem] font-bold uppercase tracking-[0.06em] text-green-600">
                          {role}
                        </span>
                      </span>
                    </div>
                    <span className="mt-3.5 block text-[0.86rem] font-normal leading-[1.65] text-[#5B667A]">
                      {bio}
                    </span>
                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${name} on LinkedIn`}
                      className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F3] bg-white text-[#0A66C2] no-underline! transition-all duration-200 hover:border-[#0A66C2]/40 hover:bg-[#EAF3FF]"
                    >
                      <FaLinkedinIn size={14} />
                    </a>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* RIGHT — vision on top, mission below */}
            <div className="flex flex-col gap-4">
              <Reveal direction="right" className="h-full">
                <div className="relative flex h-full flex-col overflow-hidden rounded-[20px] bg-[#071B4D] p-6 shadow-[0_18px_44px_rgba(7,27,77,0.3)] sm:p-7">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#10b957]/20 blur-3xl"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full border border-white/10"
                  />
                  <span className="relative flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[11px] bg-white/10 text-[#7CF0B4]">
                      <Eye size={19} strokeWidth={2.1} />
                    </span>
                    <span className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[#7CF0B4]">
                      Our vision
                    </span>
                  </span>
                  <span className="relative mt-3 block text-[clamp(1.1rem,1.7vw,1.35rem)] font-extrabold leading-[1.4] tracking-tight text-white">
                    Every business in India — from a kirana store to a state
                    department — running on conversations, not call centres.
                  </span>
                  <span className="relative mt-3 block text-[0.88rem] font-normal leading-[1.7] text-white/60">
                    The next billion customers will not download your app. They
                    will message you. We are building the rails for that world.
                  </span>
                </div>
              </Reveal>

              <Reveal direction="right" delay={0.12} className="h-full">
                <div className="relative flex h-full flex-col overflow-hidden rounded-[20px] bg-gradient-to-br from-[#10b957] to-[#047857] p-6 shadow-[0_18px_44px_rgba(16,185,87,0.3)] sm:p-7">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/15 blur-3xl"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-12 -right-12 h-44 w-44 rounded-full border border-white/15"
                  />
                  <span className="relative flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[11px] bg-white/15 text-white">
                      <Target size={19} strokeWidth={2.1} />
                    </span>
                    <span className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-white/75">
                      Our mission
                    </span>
                  </span>
                  <span className="relative mt-3 block text-[clamp(1.1rem,1.7vw,1.35rem)] font-extrabold leading-[1.4] tracking-tight text-white">
                    Make enterprise-grade messaging — APIs, AI agents and payments
                    — usable by any team, in days not quarters.
                  </span>
                  <span className="relative mt-3 block text-[0.88rem] font-normal leading-[1.7] text-white/75">
                    Honest pricing, India-hosted data, and a named human who
                    answers — that is the whole operating philosophy.
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY VERTEX SUITE — bento mosaic ───────────────────────── */}
      <section className="flex min-h-screen items-center bg-white">
        <div className={`${SHELL} w-full -translate-y-8 py-12 sm:py-16`}>
          <Reveal>
            <div className="mx-auto max-w-[720px] text-center">
              <h2 className="ps-section-heading mt-0! mb-3! mx-auto max-w-none whitespace-nowrap text-center text-[clamp(1.65rem,4.4vw,4.2rem)] font-extrabold leading-[1.1] tracking-normal text-[#111827] max-md:whitespace-normal">
                Why teams pick <span className="ps-section-heading text-[#10b957]">Vertex Suite</span>
              </h2>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-20">
              <WhyExpandable />
            </div>
          </Reveal>
        </div>
      </section>

      <ProblemSolutionFlow />

      <PlatformSection />

      {/* ── ACHIEVEMENTS — auto-scrolling logo carousel ───────────── */}
      <section className="flex min-h-screen items-center bg-white">
        <div className={`${SHELL} w-full py-12 sm:py-16`}>
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
            {/* LEFT — showcase card: one recognition at a time, dots on the
                overlay like the reference; auto-advances every 4.2s */}
            <Reveal direction="left">
              <div className="relative h-[400px] overflow-hidden rounded-[22px] shadow-[0_20px_50px_rgba(7,27,77,0.18)] sm:h-[440px]">
                {/* Backdrop */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#071B4D] via-[#0A2B5E] to-[#047857]" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.14]"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
                    backgroundSize: "44px 44px",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-[#10b957]/30 blur-3xl"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-8 bottom-24 rotate-[-12deg] text-white/[0.06]"
                >
                  <Award size={200} strokeWidth={1.4} />
                </span>

                {/* Centre visual — logo tile with pulsing ring */}
                <div className="absolute left-1/2 top-[28%] -translate-x-1/2 -translate-y-1/2">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={achIndex}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="relative flex h-[132px] w-[132px] items-center justify-center rounded-full bg-white p-4 shadow-[0_18px_44px_rgba(0,0,0,0.3)]"
                    >
                      <AchievementLogo
                        logo={achievements[achIndex].logo}
                        fallbackLogo={achievements[achIndex].fallbackLogo}
                        title={achievements[achIndex].title}
                        className="max-h-[92px] max-w-[104px]"
                      />
                    </motion.span>
                  </AnimatePresence>
                </div>

                {/* Active client card */}
                <div className="absolute inset-x-5 bottom-7 rounded-[16px] bg-white px-6 py-5 shadow-[0_14px_36px_rgba(0,0,0,0.22)]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`client-card-${achIndex}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: "easeOut" }}
                      className="flex items-center gap-4"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-[#E2E8F3] bg-[#FAFCFF] p-1.5">
                        <AchievementLogo
                          logo={achievements[achIndex].logo}
                          fallbackLogo={achievements[achIndex].fallbackLogo}
                          title={achievements[achIndex].title}
                          className="max-h-[38px] max-w-[38px]"
                        />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[0.98rem] font-extrabold leading-[1.25] tracking-tight text-[#071B4D]">
                          {achievements[achIndex].logoOnly ? "Trusted client" : achievements[achIndex].title}
                        </span>
                        <span className="mt-1 block text-[0.8rem] font-medium leading-[1.3] text-[#7283A0]">
                          {achievements[achIndex].detail}
                        </span>
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

              </div>
            </Reveal>

            {/* RIGHT — content */}
            <Reveal direction="right">

              <h2 className="ps-section-heading mt-0! mb-4! text-[clamp(1.65rem,4.4vw,4.2rem)] font-extrabold leading-[1.1] tracking-normal text-[#111827]">
                Trust & Recognition
              </h2>
              <p className="!mb-5 text-[0.96rem] font-normal leading-[1.75] text-[#46536B]">
              A technology platform built on credibility, partnerships and institutional confidence.
              </p>
              <ul className="!mb-0 !pl-0 list-none">
                {[
                  "0000",
                  "0000",
                  "0000",
                  "0000",
                ].map((point) => (
                  <li key={point} className="mb-3 flex items-start gap-3">
                    <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAFBF1] text-green-600">
                      <CheckCircle2 size={13} strokeWidth={2.4} />
                    </span>
                    <span className="text-[0.92rem] font-medium leading-[1.6] text-[#46536B]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Bottom carousel — all client logos, auto-scroll, hover pauses. */}
          <div className="relative mt-10 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-white to-transparent sm:w-24"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-white to-transparent sm:w-24"
            />

            <div
              className="client-logo-marquee-track flex w-max items-stretch"
              style={{
                animation: "client-logo-marquee-left 30s linear infinite",
                willChange: "transform",
              }}
            >
              {[...achievements, ...achievements].map(({ title, logo, fallbackLogo }, index) => (
                <div
                  key={`${title}-${index}`}
                  className="relative mr-4 flex h-[140px] w-[260px] shrink-0 items-center justify-center overflow-hidden rounded-[16px] border border-[#E2E8F3] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-green-600/25 hover:shadow-[0_18px_38px_rgba(16,185,87,0.1)] sm:w-[290px]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#10b957] to-[#047857]"
                  />

                  <span className="relative flex h-full w-full items-center justify-center">
                    <AchievementLogo
                      logo={logo}
                      fallbackLogo={fallbackLogo}
                      title={title}
                      className="max-h-[92px] max-w-[230px]"
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── REVIEWS — summary left, marquee columns right (Contact) ── */}
      <section className="flex min-h-screen items-center border-y border-[#E8EDF6] bg-[#FAFCFF]">
        <div className={`${SHELL} grid w-full grid-cols-1 items-start gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.35fr)] lg:gap-10`}>
          {/* LEFT — rating summary */}
          <Reveal direction="left" className="w-full max-w-full min-w-0 max-md:!transform-none">
            <div className="w-full max-w-full min-w-0 lg:sticky lg:top-28">
              <h2 className="ps-section-heading mt-0! mb-3! text-center! lg:text-left! text-[clamp(1.65rem,4.4vw,4.2rem)] font-extrabold leading-[1.1] tracking-normal text-[#111827]">
                Every quote is from a team running{" "}
                <span className="ps-section-heading text-[#10b957]">production traffic</span>
              </h2>
              <div className="relative mt-5 flex min-h-[440px] w-full max-w-full flex-col overflow-hidden rounded-[18px] border border-[#E2E8F3] bg-gradient-to-br from-white to-[#F8FBFF] p-5 shadow-[0_16px_42px_rgba(7,27,77,0.06)] sm:mt-6 sm:min-h-[500px] sm:p-6">
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 hidden min-[521px]:block">
                  {ratingThumbBubbles.map((bubble, index) => (
                    <span
                      key={index}
                      className="absolute flex items-center justify-center rounded-full bg-[#D9F8E5] text-[#10b957] shadow-[inset_0_0_0_1px_rgba(16,185,87,0.22),0_6px_18px_rgba(16,185,87,0.16)]"
                      style={{
                        left: bubble.left,
                        top: bubble.top,
                        width: bubble.size,
                        height: bubble.size,
                        "--bubble-opacity": bubble.opacity,
                        "--bubble-rise": bubble.rise,
                        animation: `rating-thumb-float ${bubble.duration} ease-in-out ${bubble.delay} infinite`,
                      }}
                    >
                      <ThumbsUp size={bubble.icon} strokeWidth={2.6} />
                    </span>
                  ))}
                </span>

                <div className="relative flex flex-wrap items-center gap-3 sm:gap-4">
                  <span className="block text-[2.75rem] font-extrabold leading-none tracking-tight text-[#071B4D] sm:text-[3.25rem]">
                    {ratingSummary.average}
                  </span>
                  <span>
                    <Stars count={5} />
                    <span className="mt-1.5 block text-[0.84rem] font-medium text-[#8494AD]">
                      {ratingSummary.basedOn}
                    </span>
                  </span>
                  <span className="static mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-[#D9F8E5] text-[#10b957] shadow-[inset_0_0_0_1px_rgba(16,185,87,0.22)] min-[521px]:hidden">
                    <ThumbsUp size={23} strokeWidth={2.6} />
                  </span>
                </div>

                <div className="my-4 h-px w-full bg-[#E5EAF3] sm:my-5" />

                <div className="flex flex-1 flex-col justify-between gap-5 sm:gap-8">
                  {ratingCategories.map(({ label, score, icon: Icon }) => (
                    <div key={label}>
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="flex min-w-0 items-center gap-2.5 text-[0.9rem] font-semibold text-[#111827] sm:text-[1rem]">
                          <Icon size={18} strokeWidth={2.1} className="shrink-0 text-[#64748B]" />
                          <span className="truncate">{label}</span>
                        </span>
                        <span className="shrink-0 text-[0.9rem] font-extrabold tracking-tight text-[#071B4D] sm:text-[1rem]">
                          {score.toFixed(1)}
                        </span>
                      </div>
                      <span className="relative block h-[6px] w-full rounded-full bg-[#EDF1F8]">
                        <span
                          className="block h-full rounded-full bg-[#10b957]"
                          style={{ width: `${(score / 5) * 100}%` }}
                        />
                        <span
                          className="absolute top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#10b957] text-white shadow-[0_4px_12px_rgba(16,185,87,0.38)]"
                          style={{ left: `${(score / 5) * 100}%` }}
                          aria-hidden="true"
                        >
                          <ThumbsUp size={13} strokeWidth={2.8} />
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT — dual marquee: up/down desktop, left/right rows mobile */}
          <div
            className="review-marquee-zone relative mt-6 min-w-0"
            onMouseEnter={() => setReviewsPaused(true)}
            onMouseLeave={() => setReviewsPaused(false)}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#FAFCFF] to-transparent sm:hidden"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#FAFCFF]/90 to-transparent sm:hidden"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-10 bg-gradient-to-b from-[#FAFCFF] to-transparent sm:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden h-8 bg-gradient-to-t from-[#FAFCFF]/90 to-transparent sm:block"
            />

            <div className="grid h-[640px] grid-cols-1 grid-rows-[312px_312px] gap-4 sm:h-[520px] sm:grid-cols-2 sm:grid-rows-1 lg:h-[590px]">
              <ReviewTrack
                items={reviewsLeft}
                direction="left"
                duration={24}
                className="sm:hidden"
                orientation="horizontal"
                paused={reviewsPaused}
              />
              <ReviewTrack
                items={reviewsRight}
                direction="right"
                duration={28}
                className="sm:hidden"
                orientation="horizontal"
                paletteOffset={5}
                paused={reviewsPaused}
              />
              <ReviewTrack
                items={reviewsLeft}
                direction="up"
                duration={24}
                className="hidden sm:block"
                paused={reviewsPaused}
              />
              <ReviewTrack
                items={reviewsRight}
                direction="down"
                duration={28}
                className="hidden sm:block pt-10"
                paletteOffset={5}
                paused={reviewsPaused}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── CAREERS — join the team + resume submit ───────────────── */}
      <section className="bg-white">
        <div className={`${SHELL} grid grid-cols-1 items-center gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12`}>
          <Reveal direction="left">
            <span className="mb-2 block text-[0.7rem] font-bold uppercase tracking-[0.12em] text-green-600">
              Careers
            </span>
            <h2 className="mt-0! mb-4! text-[clamp(1.5rem,2.4vw,1.95rem)]! font-extrabold! leading-[1.25]! tracking-tight! text-[#071B4D]!">
              Build the rails for a{" "}
              <span className="text-[#10b957]">billion conversations</span>
            </h2>
            <p className="!mb-5 text-[0.96rem] font-normal leading-[1.75] text-[#46536B]">
              We are a small team shipping real infrastructure — messaging APIs,
              AI agents and payment flows used by enterprises and government
              departments every day. If you want your work in production, not in
              a backlog, talk to us.
            </p>
            <ul className="!mb-0 !pl-0 list-none">
              {[
                "Ship to production in your first week",
                "Work directly with founders and customers",
                "Bhilai / Raipur base with flexible remote days",
              ].map((point) => (
                <li key={point} className="mb-2.5 flex items-start gap-3">
                  <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAFBF1] text-green-600">
                    <CheckCircle2 size={13} strokeWidth={2.4} />
                  </span>
                  <span className="text-[0.92rem] font-medium leading-[1.6] text-[#46536B]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal direction="right">
            <CareersForm />
          </Reveal>
        </div>
      </section>

    </main>
  );
}
 

// "use client";

// /* About Us — same green theme as Contact.jsx.
//    Hero: pulsing rings at the center with the Vertex Suite logo, and
//    social/messaging platform icons orbiting around it (the reference's
//    girl replaced by the logo). Below: everything the platform does on
//    those channels — marketing, commerce, support, reconciliation,
//    reviews, leads, appointments, AI agents, ads — then mission, stats
//    and a closing CTA.

//    Wire as "/about" in the slug router. Put the logo at
//    /public/assets/images/vertex-logo.png — a "V" monogram renders if
//    the file is missing. */

// import { createContext, useContext, useEffect, useRef, useState } from "react";
// import {
//   AnimatePresence,
//   motion,
//   useScroll,
//   useSpring,
//   useTransform,
// } from "framer-motion";
// import Reveal from "../../components/Reveal";
// import Link from "../../components/AppLink";
// import {
//   ArrowRight,
//   Award,
//   Bot,
//   Building2,
//   CalendarCheck,
//   CheckCircle2,
//   ChevronDown,
//   CircleDollarSign,
//   ClipboardList,
//   Cloud,
//   Eye,
//   FileUp,
//   Headphones,
//   Headset,
//   HeartPulse,
//   GraduationCap,
//   Landmark,
//   Cpu,
//   AlertTriangle,
//   Loader2,
//   Mail,
//   Megaphone,
//   MessageSquareText,
//   Monitor,
//   MousePointerClick,
//   Package,
//   ReceiptText,
//   Send,
//   Settings,
//   ShieldCheck,
//   ShoppingBag,
//   Share2,
//   Smartphone,
//   Sparkle,
//   Sparkles,
//   Star,
//   Target,
//   ThumbsUp,
//   UploadCloud,
//   Users,
//   X,
//   Zap,
// } from "lucide-react";
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaLinkedinIn,
//   FaMicrosoft,
//   FaSlack,
//   FaWhatsapp,
// } from "react-icons/fa6";

// /* ── Layout shell — same rhythm as Contact.jsx / the navbar ────── */
// const SHELL =
//   "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20";

// /* Keyframes for the hero: pulsing rings, slow orbit, gentle float. */
// const ABOUT_CSS = `
// @keyframes vs-pulse {
//   0% { transform: scale(0.55); opacity: 0.9; }
//   100% { transform: scale(1.25); opacity: 0; }
// }
// @keyframes vs-orbit {
//   from { transform: rotate(0deg); }
//   to { transform: rotate(360deg); }
// }
// @keyframes vs-orbit-rev {
//   from { transform: rotate(0deg); }
//   to { transform: rotate(-360deg); }
// }
// @keyframes vs-float {
//   0%, 100% { transform: translateY(0); }
//   50% { transform: translateY(-6px); }
// }
// @keyframes vs-marquee-up {
//   from { transform: translateY(0); } to { transform: translateY(-50%); }
// }
// @keyframes vs-marquee-down {
//   from { transform: translateY(-50%); } to { transform: translateY(0); }
// }
// @keyframes vs-marquee-x {
//   from { transform: translateX(0); } to { transform: translateX(-50%); }
// }
// @keyframes client-logo-marquee-left {
//   from { transform: translateX(0); } to { transform: translateX(-50%); }
// }
// @keyframes vs-marquee-x-reverse {
//   from { transform: translateX(-50%); } to { transform: translateX(0); }
// }
// @keyframes vs-core-capsules-ltr {
//   from { transform: translate3d(-50%, 0, 0); }
//   to { transform: translate3d(0, 0, 0); }
// }
// @keyframes vs-core-capsules-rtl {
//   from { transform: translate3d(0, 0, 0); }
//   to { transform: translate3d(-50%, 0, 0); }
// }
// @keyframes rating-thumb-float {
//   0% { opacity: 0; transform: translateY(0) scale(0.72); }
//   18% { opacity: var(--bubble-opacity, 0.72); transform: translateY(-40px) scale(0.96); }
//   72% { opacity: var(--bubble-opacity, 0.72); transform: translateY(calc(var(--bubble-rise, -360px) * 0.72)) scale(1.04); }
//   100% { opacity: 0; transform: translateY(var(--bubble-rise, -360px)) scale(1.12); }
// }
// @keyframes vs-progress {
//   from { width: 0%; } to { width: 100%; }
// }
// .vs-marquee-zone:hover .vs-marquee-track,
// .vs-marquee-paused .vs-marquee-track { animation-play-state: paused; }
// .client-logo-marquee-track { animation-play-state: running; }
// .review-marquee-zone:hover .review-marquee-track { animation-play-state: paused; }
// @media (prefers-reduced-motion: reduce) {
//   .vs-anim { animation: none !important; }
// }
// .about-page .ps-section-heading {
//   font-family: "Manrope", sans-serif;
// }
// @media (max-width: 768px) {
//   .about-page .ps-section-heading {
//     white-space: normal !important;
//     font-size: clamp(1.45rem, 6.4vw, 2rem) !important;
//     line-height: 1.2 !important;
//   }
// }
// `;

// /* Integration-diagram data: platform nodes around the centre pill,
//    and three pillar cards below with mini UI mockups. */
// const platformNodes = {
//   left: [
//     { icon: FaWhatsapp, label: "WhatsApp", color: "#25D366" },
//     { icon: FaInstagram, label: "Instagram", color: "#E1306C" },
//   ],
//   right: [
//     { icon: Mail, label: "Email", color: "#047857" },
//     { icon: MessageSquareText, label: "SMS & RCS", color: "#0B4EA2" },
//   ],
// };

// const pillars = [
//   {
//     icon: Megaphone,
//     title: "Grow",
//     copy: "Campaigns, click-to-chat ads and lead flows that fill the top of your funnel.",
//     chips: [
//       { icon: Megaphone, label: "Marketing" },
//       { icon: MousePointerClick, label: "Ads & Attribution" },
//       { icon: Users, label: "Lead Generation" },
//     ],
//     mock: "campaign",
//   },
//   {
//     icon: ShoppingBag,
//     title: "Sell & Collect",
//     copy: "Catalogues, bookings and payment links — checkout happens inside the chat.",
//     chips: [
//       { icon: ShoppingBag, label: "Commerce" },
//       { icon: ReceiptText, label: "Payments" },
//       { icon: CalendarCheck, label: "Appointments" },
//     ],
//     mock: "payment",
//   },
//   {
//     icon: Headset,
//     title: "Support & Automate",
//     copy: "AI agents answer first, humans take over with context, reviews close the loop.",
//     chips: [
//       { icon: Headset, label: "Support" },
//       { icon: Bot, label: "AI Agents" },
//       { icon: Star, label: "Reviews" },
//     ],
//     mock: "support",
//   },
// ];

// /* Why Vertex Suite — expandable vertical panels (fruits-accordion
//    style). `word` is the giant background word on the open panel. */
// const whyCards = [
//   {
//     title: "One inbox",
//     word: "Unified",
//     copy: "WhatsApp, Instagram, email, SMS and web chat land in a single shared inbox — one context, one history, no tab-hopping between five dashboards.",
//     icon: Users,
//     bg: "#EAFBF1",
//     soft: "rgba(7,27,77,0.08)",
//     text: "#071B4D",
//     sub: "rgba(7,27,77,0.72)",
//     word_color: "rgba(7,27,77,0.1)",
//   },
//   {
//     title: "Meta Partner",
//     word: "Official",
//     copy: "Verified APIs, priority template approvals and early access to platform features — you build on official rails, not workarounds.",
//     icon: ShieldCheck,
//     bg: "#EAF3FF",
//     soft: "rgba(7,27,77,0.1)",
//     text: "#071B4D",
//     sub: "rgba(7,27,77,0.72)",
//     word_color: "rgba(7,27,77,0.12)",
//   },
//   {
//     title: "AI that acts",
//     word: "Agents",
//     copy: "Agents that qualify leads, book slots, take payments and hand off to humans with full context — trained on your own data.",
//     icon: Bot,
//     bg: "#FFF4E5",
//     soft: "rgba(7,27,77,0.1)",
//     text: "#071B4D",
//     sub: "rgba(7,27,77,0.72)",
//     word_color: "rgba(7,27,77,0.12)",
//   },
//   {
//     title: "Live in days",
//     word: "Fast",
//     copy: "Approvals, migration and templates handled end to end by a named specialist. Most teams send their first campaign within a week.",
//     icon: Zap,
//     bg: "#F3EFFF",
//     soft: "rgba(7,27,77,0.1)",
//     text: "#071B4D",
//     sub: "rgba(7,27,77,0.72)",
//     word_color: "rgba(7,27,77,0.12)",
//   },
//   {
//     title: "Gov-grade",
//     word: "Reliable",
//     copy: "The same stack runs state helplines through festival-season peaks — India-hosted, audit-logged, DPA-backed.",
//     icon: Award,
//     bg: "#E8FAF8",
//     soft: "rgba(7,27,77,0.12)",
//     text: "#071B4D",
//     sub: "rgba(7,27,77,0.75)",
//     word_color: "rgba(7,27,77,0.14)",
//   },
// ];

// /* Trusted client logos. The SVG files include the full logo artwork/name. */
// const achievements = [
//   { title: "Government of Chhattisgarh", detail: "Government client", logo: "/assets/images/contactlogo1.svg", fallbackLogo: "/assets/images/contactlogo1.webp" },
//   { title: "Balmer Lawrie & Co. Ltd.", detail: "Enterprise client", logo: "/assets/images/contactlogo2.svg", fallbackLogo: "/assets/images/contactlogo2.webp" },
//   { title: "CHiPS", detail: "Government technology client", logo: "/assets/images/contactlogo3.svg", fallbackLogo: "/assets/images/contactlogo3.webp" },
//   { title: "CGPSC", detail: "Public sector client", logo: "/assets/images/contactlogo4.svg", fallbackLogo: "/assets/images/contactlogo4.webp" },
//   { title: "IFMIS, Finance Dept. CG", detail: "Finance department client", logo: "/assets/images/contactlogo5.svg", fallbackLogo: "/assets/images/contactlogo5.webp" },
//   ...Array.from({ length: 14 }, (_, index) => {
//     const logoNumber = index + 6;
//     return {
//       title: "Trusted client",
//       detail: "Trusted client",
//       logo: `/assets/images/contactlogo${logoNumber}.svg`,
//       fallbackLogo: `/assets/images/contactlogo${logoNumber}.webp`,
//       logoOnly: true,
//     };
//   }),
// ];

// /* Reviews — replace with signed-off quotes before go-live.
//    Left column scrolls up, right column scrolls down; no repeats. */
// const reviewsLeft = [
//   {
//     rating: 5,
//     quote: "Approval, template setup and migration were handled end to end. We were sending live campaigns in under a week instead of the month we had budgeted.",
//     name: "Operations Lead",
//     role: "Travel & logistics enterprise",
//   },
//   {
//     rating: 5,
//     quote: "Our citizen helpline runs on their chatbot. Uptime has held through festival-season peak load, and the team ships changes the same week.",
//     name: "Project Officer",
//     role: "State government department",
//   },
//   {
//     rating: 4,
//     quote: "Template approvals took one round longer than promised, but campaign delivery has been flawless since we went live.",
//     name: "Growth Manager",
//     role: "EdTech startup",
//   },
//   {
//     rating: 5,
//     quote: "The chatbot now handles two-thirds of our guest queries before they reach the front desk.",
//     name: "Support Head",
//     role: "Hospitality chain",
//   },
//   {
//     rating: 5,
//     quote: "OTP and transaction alerts land in seconds, every time — even during month-end load.",
//     name: "Digital Officer",
//     role: "Co-operative bank",
//   },
// ];

// const reviewsRight = [
//   {
//     rating: 5,
//     quote: "Delivery reports are accurate and support actually picks up the phone when something looks off. Rare with messaging vendors in India.",
//     name: "Marketing Head",
//     role: "D2C retail brand",
//   },
//   {
//     rating: 5,
//     quote: "Migrated our number from another BSP with zero downtime. Quality rating and messaging limits carried over exactly as promised.",
//     name: "CRM Lead",
//     role: "NBFC",
//   },
//   {
//     rating: 5,
//     quote: "Straightforward pricing with no markup games on Meta rates. The invoice matches the quote, every single month.",
//     name: "Founder",
//     role: "Healthcare D2C",
//   },
//   {
//     rating: 5,
//     quote: "The API docs are clean and the webhooks just work. Staging to production in three days flat.",
//     name: "IT Manager",
//     role: "Manufacturing exporter",
//   },
//   {
//     rating: 4,
//     quote: "Abandoned-cart reminders on WhatsApp paid for the platform in the first month.",
//     name: "E-commerce Manager",
//     role: "Fashion brand",
//   },
// ];

// /* Rating summary card (same as Contact). Audit before go-live. */
// const ratingSummary = { average: "4.9", basedOn: "Based on 500+ ratings" };
// const ratingCategories = [
//   { label: "Delivery reliability", score: 4.9, icon: ShieldCheck },
//   { label: "Support quality", score: 4.8, icon: Headphones },
//   { label: "Ease of setup", score: 4.7, icon: Settings },
//   { label: "Value for money", score: 4.6, icon: CircleDollarSign },
// ];

// const ratingThumbBubbles = [
//   { left: "68%", top: "118px", size: 34, icon: 19, opacity: 0.5, delay: "0s", duration: "4.4s", rise: "-92px" },
//   { left: "79%", top: "122px", size: 42, icon: 23, opacity: 0.66, delay: "0.75s", duration: "4.8s", rise: "-104px" },
//   { left: "90%", top: "118px", size: 30, icon: 16, opacity: 0.42, delay: "1.5s", duration: "4.2s", rise: "-88px" },
// ];

// const avatarPalette = [
//   { bg: "#EAFBF1", fg: "#0E7A46" },
//   { bg: "#EAF3FF", fg: "#0B4EA2" },
//   { bg: "#FFF4E5", fg: "#8A4B00" },
//   { bg: "#F3EFFF", fg: "#6D28D9" },
//   { bg: "#E8FAF8", fg: "#0F766E" },
//   { bg: "#FDEEF4", fg: "#9D174D" },
// ];

// const careerRoles = [
//   "Frontend Engineer",
//   "Backend Engineer",
//   "Full-stack Engineer",
//   "AI / ML Engineer",
//   "Sales & Partnerships",
//   "Customer Success",
//   "Other",
// ];

// const initialsOf = (name) =>
//   name.split(" ").map((w) => w[0]).filter(Boolean).slice(0, 2).join("").toUpperCase();

// function Stars({ count = 5 }) {
//   return (
//     <span className="flex items-center gap-0.5" aria-label={`Rated ${count} out of 5`}>
//       {Array.from({ length: 5 }).map((_, index) => (
//         <Star
//           key={index}
//           size={13}
//           strokeWidth={0}
//           className={index < count ? "fill-[#F5A524]" : "fill-[#DCE3EF]"}
//         />
//       ))}
//     </span>
//   );
// }

// function ReviewCard({ review, paletteIndex = 0, horizontal = false }) {
//   const palette = avatarPalette[paletteIndex % avatarPalette.length];

//   return (
//     <figure
//       className={`!mb-0 flex flex-col rounded-[16px] border p-5 ${
//         horizontal ? "h-[312px] min-h-[312px] max-h-[312px]" : ""
//       }`}
//       style={{ backgroundColor: palette.bg, borderColor: palette.bg }}
//     >
//       <Stars count={review.rating} />
//       <blockquote
//         className={`!mb-0 mt-3 text-[0.9rem] font-normal leading-[1.68] text-[#46536B] ${
//           horizontal ? "min-h-0 flex-1 overflow-hidden" : ""
//         }`}
//       >
//         &ldquo;{review.quote}&rdquo;
//       </blockquote>
//       <figcaption className="mt-auto flex shrink-0 items-center gap-3 border-t border-[#EDF1F8] pt-3.5">
//         <span
//           className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[0.74rem] font-extrabold tracking-[0.02em]"
//           style={{ backgroundColor: "#FFFFFF", border: `1px solid ${palette.fg}`, color: palette.fg }}
//         >
//           {initialsOf(review.name)}
//         </span>
//         <span className="min-w-0">
//           <span className="block text-[0.86rem] font-bold leading-[1.3] text-[#071B4D]">
//             {review.name}
//           </span>
//           <span className="mt-0.5 block text-[0.76rem] font-medium leading-[1.35] text-[#8494AD]">
//             {review.role}
//           </span>
//         </span>
//       </figcaption>
//     </figure>
//   );
// }

// /* Marquee track: vertical on sm+, horizontal rows on mobile. The list
//    is rendered twice so a -50% translate loops seamlessly. */
// function ReviewTrack({
//   items,
//   direction = "up",
//   duration = 40,
//   className = "",
//   paletteOffset = 0,
//   orientation = "vertical",
//   paused = false,
// }) {
//   const isHorizontal = orientation === "horizontal";

//   return (
//     <div className={`relative h-full overflow-hidden ${className}`}>
//       <div
//         className={`review-marquee-track flex ${isHorizontal ? "w-max flex-row items-stretch" : "h-max flex-col"}`}
//         style={{
//           animation: isHorizontal
//             ? `${direction === "right" ? "vs-marquee-x-reverse" : "vs-marquee-x"} ${duration}s linear infinite`
//             : `${direction === "up" ? "vs-marquee-up" : "vs-marquee-down"} ${duration}s linear infinite`,
//           animationPlayState: paused ? "paused" : "running",
//           willChange: "transform",
//         }}
//       >
//         {[...items, ...items].map((review, index) => (
//           <div
//             key={`${review.name}-${index}`}
//             className={
//               isHorizontal
//                 ? "mr-4 h-[312px] min-h-[312px] max-h-[312px] w-[82vw] min-w-[278px] max-w-[340px] shrink-0"
//                 : "mb-4"
//             }
//           >
//             <ReviewCard
//               review={review}
//               paletteIndex={(index % items.length) + paletteOffset}
//               horizontal={isHorizontal}
//             />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// /* Collage photo — green-tinted placeholder until the image exists. */
// function AboutPhoto({ src, alt = "", className = "" }) {
//   const [failed, setFailed] = useState(false);

//   return (
//     <div
//       className={`relative w-full overflow-hidden rounded-[16px] ${className}`}
//     >
//       {!failed && (
//         <img
//           src={src}
//           alt={alt}
//           loading="lazy"
//           onError={() => setFailed(true)}
//           className="absolute inset-0 h-full w-full object-contain"
//         />
//       )}
//     </div>
//   );
// }

// /* Founder headshot with initials fallback if the photo fails to load. */
// function FounderAvatar({ src, name, className = "" }) {
//   const [failed, setFailed] = useState(false);

//   if (failed) {
//     return (
//       <span
//         className={`flex aspect-square h-20 w-20 min-w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#10b957] to-[#047857] text-[1.05rem] font-extrabold text-white shadow-[0_10px_26px_rgba(16,185,87,0.3)] ${className}`}
//       >
//         {initialsOf(name)}
//       </span>
//     );
//   }

//   return (
//     <img
//       src={encodeURI(src)}
//       alt={name}
//       loading="lazy"
//       onError={() => setFailed(true)}
//       className={`aspect-square h-20 w-20 min-w-20 shrink-0 rounded-full object-cover object-top shadow-[0_10px_26px_rgba(16,185,87,0.3)] ${className}`}
//     />
//   );
// }

// /* Client logo with fallback. */
// function AchievementLogo({ logo, fallbackLogo, title, className = "" }) {
//   const [failed, setFailed] = useState(false);
//   const [src, setSrc] = useState(logo);

//   useEffect(() => {
//     setSrc(logo);
//     setFailed(false);
//   }, [logo]);

//   if (failed || !src) {
//     return (
//       <span className="flex h-11 min-w-28 items-center justify-center rounded-[12px] bg-[#EAFBF1] px-3 text-center text-[0.76rem] font-bold leading-[1.25] text-green-700 ring-4 ring-[#F3FCF7]">
//         Client logo
//       </span>
//     );
//   }

//   return (
//     <img
//       src={src}
//       alt={title}
//       loading="lazy"
//       onError={() => {
//         if (fallbackLogo && src !== fallbackLogo) {
//           setSrc(fallbackLogo);
//           return;
//         }
//         setFailed(true);
//       }}
//       className={`h-auto w-auto object-contain ${className || "max-h-16 max-w-[220px]"}`}
//     />
//   );
// }

// /* Careers form — name, email, role, resume upload. POSTs FormData to
//    /api/careers (wire the route); shows a mail fallback if it fails. */
// function CareersForm() {
//   const [form, setForm] = useState({ name: "", email: "", role: "" });
//   const [file, setFile] = useState(null);
//   const [fileError, setFileError] = useState("");
//   const [submitting, setSubmitting] = useState(false);
//   const [submitted, setSubmitted] = useState(false);
//   const [submitError, setSubmitError] = useState("");
//   const inputRef = useRef(null);

//   const ready =
//     form.name.trim() &&
//     /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()) &&
//     form.role &&
//     file;

//   const pickFile = (picked) => {
//     setFileError("");
//     if (!picked) return;

//     const okType = /\.(pdf|doc|docx)$/i.test(picked.name);
//     if (!okType) {
//       setFileError("PDF or Word files only (.pdf, .doc, .docx).");
//       return;
//     }
//     if (picked.size > 5 * 1024 * 1024) {
//       setFileError("File must be under 5 MB.");
//       return;
//     }
//     setFile(picked);
//   };

//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (!ready || submitting) return;

//     setSubmitting(true);
//     setSubmitError("");

//     try {
//       const body = new FormData();
//       body.append("name", form.name.trim());
//       body.append("email", form.email.trim());
//       body.append("role", form.role);
//       body.append("resume", file);

//       const response = await fetch("/api/careers", { method: "POST", body });
//       if (!response.ok) throw new Error();

//       setSubmitted(true);
//     } catch {
//       setSubmitError(
//         "Could not upload right now — email your resume to careers@vertexsuite.in instead."
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   if (submitted) {
//     return (
//       <div className="flex min-h-[320px] flex-col items-center justify-center rounded-[18px] border border-[#BDEFD0] bg-white p-8 text-center shadow-[0_16px_40px_rgba(16,185,87,0.1)]">
//         <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EAFBF1] text-green-600">
//           <CheckCircle2 size={28} strokeWidth={2} />
//         </span>
//         <span className="mt-5 block text-[1.15rem] font-extrabold tracking-tight text-[#071B4D]">
//           Resume received!
//         </span>
//         <span className="mt-2 block max-w-[320px] text-[0.9rem] font-normal leading-[1.6] text-[#5B667A]">
//           Thanks {form.name.split(" ")[0]} — if there is a fit for the {form.role} role,
//           we will write back within a week.
//         </span>
//       </div>
//     );
//   }

//   return (
//     <form
//       onSubmit={handleSubmit}
//       className="rounded-[18px] border border-[#E2E8F3] bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.06)] sm:p-7"
//     >
//       <span className="block text-[1.1rem] font-extrabold tracking-tight text-[#071B4D]">
//         Submit your resume
//       </span>
//       <span className="mt-1 block text-[0.85rem] font-normal leading-[1.55] text-[#5B667A]">
//         No open role listed? Send it anyway — we hire ahead of need.
//       </span>

//       <div className="mt-5 flex flex-col gap-4">
//         <input
//           type="text"
//           value={form.name}
//           onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
//           placeholder="Full name"
//           maxLength={80}
//           className="w-full rounded-[10px] border border-[#94A1B8] bg-white px-3.5 py-3 text-[0.92rem] font-normal text-[#111827] outline-none transition-all duration-200 placeholder:text-[#B3BAC7] focus:border-green-600 focus:ring-2 focus:ring-green-600/12"
//         />
//         <input
//           type="email"
//           value={form.email}
//           onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
//           placeholder="Email address"
//           maxLength={120}
//           className="w-full rounded-[10px] border border-[#94A1B8] bg-white px-3.5 py-3 text-[0.92rem] font-normal text-[#111827] outline-none transition-all duration-200 placeholder:text-[#B3BAC7] focus:border-green-600 focus:ring-2 focus:ring-green-600/12"
//         />
//         <select
//           value={form.role}
//           onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
//           className={`w-full cursor-pointer appearance-none rounded-[10px] border border-[#94A1B8] bg-white px-3.5 py-3 text-[0.92rem] outline-none transition-all duration-200 focus:border-green-600 focus:ring-2 focus:ring-green-600/12 ${
//             form.role ? "text-[#111827]" : "text-[#B3BAC7]"
//           }`}
//         >
//           <option value="" disabled>
//             Role you are interested in
//           </option>
//           {careerRoles.map((role) => (
//             <option key={role} value={role}>
//               {role}
//             </option>
//           ))}
//         </select>

//         {/* Resume upload */}
//         <input
//           ref={inputRef}
//           type="file"
//           accept=".pdf,.doc,.docx"
//           className="hidden"
//           onChange={(e) => pickFile(e.target.files?.[0])}
//         />
//         {file ? (
//           <div className="flex items-center gap-3 rounded-[12px] border border-[#BDEFD0] bg-[#EAFBF1] px-4 py-3">
//             <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] bg-white text-green-600">
//               <FileUp size={17} strokeWidth={2.2} />
//             </span>
//             <span className="min-w-0 flex-1">
//               <span className="block truncate text-[0.86rem] font-bold text-[#071B4D]">
//                 {file.name}
//               </span>
//               <span className="block text-[0.72rem] font-medium text-[#3E6B52]">
//                 {(file.size / 1024).toFixed(0)} KB
//               </span>
//             </span>
//             <button
//               type="button"
//               aria-label="Remove file"
//               onClick={() => {
//                 setFile(null);
//                 if (inputRef.current) inputRef.current.value = "";
//               }}
//               className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-[#46536B] transition-colors duration-200 hover:text-[#D93A36]"
//             >
//               <X size={13} strokeWidth={2.4} />
//             </button>
//           </div>
//         ) : (
//           <button
//             type="button"
//             onClick={() => inputRef.current?.click()}
//             onDragOver={(e) => e.preventDefault()}
//             onDrop={(e) => {
//               e.preventDefault();
//               pickFile(e.dataTransfer.files?.[0]);
//             }}
//             className="flex cursor-pointer flex-col items-center gap-2 rounded-[12px] border-2 border-dashed border-[#C7D0E0] bg-[#FAFCFF] px-4 py-6 transition-colors duration-200 hover:border-green-600/60 hover:bg-[#F6FDF9]"
//           >
//             <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAFBF1] text-green-600">
//               <UploadCloud size={19} strokeWidth={2.1} />
//             </span>
//             <span className="text-[0.86rem] font-semibold text-[#071B4D]">
//               Upload resume <span className="font-normal text-[#8494AD]">or drag it here</span>
//             </span>
//             <span className="text-[0.72rem] font-medium text-[#A3AEC2]">
//               PDF / DOC / DOCX · up to 5 MB
//             </span>
//           </button>
//         )}
//         {fileError && (
//           <p className="!mb-0 !mt-0 text-[0.76rem]! font-medium! text-[#D93A36]!">{fileError}</p>
//         )}
//         {submitError && (
//           <p className="!mb-0 !mt-0 rounded-[10px] border border-[#F2C7C5] bg-[#FFF6F6] px-3.5 py-2.5 text-[0.8rem]! font-medium! leading-[1.5]! text-[#B3312D]!">
//             {submitError}
//           </p>
//         )}

//         <button
//           type="submit"
//           disabled={submitting}
//           className={`inline-flex items-center justify-center gap-2 rounded-[10px]! border-2 border-green-600 px-6 py-3 text-[0.9rem] font-semibold transition-all duration-300 ${
//             ready || submitting
//               ? "bg-green-600 text-white shadow-[0_8px_20px_rgba(16,185,87,0.22)] hover:opacity-90"
//               : "bg-white text-green-600 hover:bg-[#EAFBF1]"
//           } ${submitting ? "cursor-wait opacity-90" : ""}`}
//         >
//           {submitting && <Loader2 size={15} strokeWidth={2.4} className="animate-spin" />}
//           {submitting ? "Uploading…" : "Submit application"}
//         </button>
//       </div>
//     </form>
//   );
// }

// /* Fruits-accordion: horizontally arranged vertical panels. The open
//    panel grows wide and shows a giant word + copy; collapsed panels are
//    slim strips with a rotated label. Hover (or tap) a strip to open it;
//    auto-advances until the user interacts. Mobile stacks the panels
//    vertically with the same grow animation. */
// function WhyExpandable() {
//   const [active, setActive] = useState(0);
//   const [paused, setPaused] = useState(false);

//   useEffect(() => {
//     if (paused) return undefined;

//     const timer = window.setInterval(() => {
//       setActive((current) => (current + 1) % whyCards.length);
//     }, 4000);
//     return () => window.clearInterval(timer);
//   }, [paused]);

//   return (
//     <div
//       className="flex h-[640px] flex-col gap-3 sm:h-[560px] sm:flex-row"
//       onPointerEnter={() => setPaused(true)}
//       onPointerLeave={() => setPaused(false)}
//       onTouchStart={() => setPaused(true)}
//     >
//       {whyCards.map((card, index) => {
//         const isActive = index === active;
//         const Icon = card.icon;

//         return (
//           <button
//             key={card.title}
//             type="button"
//             onMouseEnter={() => setActive(index)}
//             onFocus={() => setActive(index)}
//             onClick={() => setActive(index)}
//             aria-expanded={isActive}
//             style={{
//               backgroundColor: card.bg,
//               flexGrow: isActive ? 8 : 1,
//               flexBasis: 0,
//             }}
//             className="relative min-h-[56px] cursor-pointer overflow-hidden rounded-[20px] text-left transition-[flex-grow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] sm:min-h-0 sm:min-w-[64px]"
//           >
//             {/* Giant word — open panel only */}
//             <AnimatePresence>
//               {isActive && (
//                 <motion.span
//                   initial={{ opacity: 0, x: 40 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   exit={{ opacity: 0 }}
//                   transition={{ duration: 0.5, delay: 0.15 }}
//                   aria-hidden="true"
//                   className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-center text-[clamp(3.4rem,10vw,7.5rem)] font-extrabold uppercase leading-none tracking-tight"
//                   style={{ color: card.word_color }}
//                 >
//                   {card.word}
//                 </motion.span>
//               )}
//             </AnimatePresence>

//             {/* Icon — pinned top-left always */}
//             <span
//               className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-[11px] sm:left-1/2 sm:-translate-x-1/2 sm:data-[open=true]:left-5 sm:data-[open=true]:translate-x-0"
//               data-open={isActive}
//               style={{ backgroundColor: card.soft, color: card.text }}
//             >
//               <Icon size={19} strokeWidth={2.2} />
//             </span>

//             {/* Collapsed label — rotated on desktop, inline on mobile */}
//             {!isActive && (
//               <>
//                 <span
//                   className="absolute left-[68px] top-1/2 -translate-y-1/2 text-[0.95rem] font-extrabold uppercase tracking-[0.1em] sm:hidden"
//                   style={{ color: card.text }}
//                 >
//                   {card.title}
//                 </span>
//                 <span
//                   className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[0.95rem] font-extrabold uppercase tracking-[0.14em] sm:block"
//                   style={{
//                     color: card.text,
//                     writingMode: "vertical-rl",
//                     transform: "translate(-50%, -50%) rotate(180deg)",
//                   }}
//                 >
//                   {card.title}
//                 </span>
//               </>
//             )}

//             {/* Open content */}
//             <AnimatePresence>
//               {isActive && (
//                 <motion.span
//                   initial={{ opacity: 0, y: 24 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, transition: { duration: 0.12 } }}
//                   transition={{ duration: 0.4, delay: 0.22, ease: "easeOut" }}
//                   className="absolute inset-x-0 bottom-0 block p-5 sm:p-7"
//                 >
//                   <span
//                     className="block text-[clamp(1.3rem,2.2vw,1.8rem)] font-extrabold leading-[1.2] tracking-tight"
//                     style={{ color: card.text }}
//                   >
//                     {card.title}
//                   </span>
//                   <span
//                     className="mt-2.5 block max-w-[520px] text-[0.9rem] font-medium leading-[1.65]"
//                     style={{ color: card.sub }}
//                   >
//                     {card.copy}
//                   </span>
//                 </motion.span>
//               )}
//             </AnimatePresence>
//           </button>
//         );
//       })}
//     </div>
//   );
// }

// /* Mini mockups inside the pillar cards — layered cards like the
//    reference's dashboard previews. */
// function PillarMock({ kind }) {
//   if (kind === "campaign") {
//     return (
//       <div className="relative mt-5 h-[150px] overflow-hidden rounded-[14px] border border-[#EDF1F8] bg-[#FAFCFF]">
//         <span
//           aria-hidden="true"
//           className="absolute inset-0"
//           style={{
//             backgroundImage: "radial-gradient(rgba(16,185,87,0.14) 1px, transparent 1px)",
//             backgroundSize: "14px 14px",
//           }}
//         />
//         <div className="absolute left-4 top-4 w-[78%] rounded-[12px] bg-white p-3.5 shadow-[0_10px_28px_rgba(15,23,42,0.1)]">
//           <span className="block text-[0.74rem] font-extrabold text-[#071B4D]">
//             Diwali Broadcast
//           </span>
//           {[
//             { label: "Delivered", value: 98, color: "#10b957" },
//             { label: "Read", value: 74, color: "#0B4EA2" },
//           ].map(({ label, value, color }) => (
//             <span key={label} className="mt-2 block">
//               <span className="flex items-center justify-between text-[0.62rem] font-semibold text-[#8494AD]">
//                 {label}
//                 <span className="font-extrabold text-[#071B4D]">{value}%</span>
//               </span>
//               <span className="mt-1 block h-[5px] rounded-full bg-[#EDF1F8]">
//                 <span
//                   className="block h-full rounded-full"
//                   style={{ width: `${value}%`, backgroundColor: color }}
//                 />
//               </span>
//             </span>
//           ))}
//         </div>
//         <span className="absolute bottom-3 right-3 rounded-full bg-[#071B4D] px-3 py-1.5 text-[0.64rem] font-bold text-white shadow-[0_8px_20px_rgba(7,27,77,0.3)]">
//           ₹12,400 attributed
//         </span>
//       </div>
//     );
//   }

//   if (kind === "payment") {
//     return (
//       <div className="relative mt-5 h-[150px] overflow-hidden rounded-[14px] border border-[#EDF1F8] bg-[#FAFCFF]">
//         <span
//           aria-hidden="true"
//           className="absolute inset-0"
//           style={{
//             backgroundImage: "radial-gradient(rgba(16,185,87,0.14) 1px, transparent 1px)",
//             backgroundSize: "14px 14px",
//           }}
//         />
//         <div className="absolute left-4 top-4 w-[62%] -rotate-1 rounded-[12px] bg-white p-3.5 shadow-[0_10px_28px_rgba(15,23,42,0.1)]">
//           <span className="block text-[0.62rem] font-bold uppercase tracking-[0.06em] text-[#8494AD]">
//             Invoice #218
//           </span>
//           <span className="mt-0.5 block text-[1.15rem] font-extrabold tracking-tight text-[#071B4D]">
//             ₹4,500
//           </span>
//           <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#EAFBF1] px-2.5 py-1 text-[0.62rem] font-bold text-[#047857]">
//             <CheckCircle2 size={11} strokeWidth={2.6} />
//             Paid · reconciled
//           </span>
//         </div>
//         <div className="absolute bottom-3 right-3 rotate-1 rounded-[12px] bg-white p-3 shadow-[0_10px_28px_rgba(15,23,42,0.1)]">
//           <span className="block text-[0.62rem] font-bold text-[#8494AD]">Demo slot</span>
//           <span className="mt-1 block rounded-full bg-green-600 px-3 py-1 text-[0.64rem] font-bold text-white">
//             Tue 10:00 AM ✓
//           </span>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="relative mt-5 h-[150px] overflow-hidden rounded-[14px] border border-[#EDF1F8] bg-[#FAFCFF]">
//       <span
//         aria-hidden="true"
//         className="absolute inset-0"
//         style={{
//           backgroundImage: "radial-gradient(rgba(16,185,87,0.14) 1px, transparent 1px)",
//           backgroundSize: "14px 14px",
//         }}
//       />
//       <div className="absolute left-4 top-4 max-w-[72%] rounded-[12px] rounded-bl-[4px] bg-white px-3 py-2 text-[0.68rem] font-medium text-[#1F2937] shadow-[0_8px_22px_rgba(15,23,42,0.08)]">
//         Where is my order?
//       </div>
//       <div className="absolute right-4 top-[52px] max-w-[76%] rounded-[12px] rounded-br-[4px] bg-green-600 px-3 py-2 text-[0.68rem] font-medium text-white shadow-[0_8px_22px_rgba(16,185,87,0.25)]">
//         Out for delivery — arriving by 6 PM 🚚
//       </div>
//       <div className="absolute bottom-3 left-4 flex items-center gap-2">
//         <span className="rounded-full bg-[#071B4D]/[0.06] px-2.5 py-1 text-[0.6rem] font-semibold text-[#46536B]">
//           AI resolved · no handoff
//         </span>
//         <span className="flex items-center gap-0.5">
//           {Array.from({ length: 5 }).map((_, index) => (
//             <Star key={index} size={10} strokeWidth={0} className="fill-[#F5A524]" />
//           ))}
//         </span>
//       </div>
//     </div>
//   );
// }

// /* Integration diagram: platform cards left/right wired into the centre
//    Vertex Suite pill, a spine down to three pillar cards with mockups.
//    Connector lines render from lg up; below that it stacks cleanly. */
// function CapabilityDiagram() {
//   return (
//     <div>
//       {/* ── Top: platforms ⟶ centre pill ── */}
//       <div className="grid grid-cols-2 items-center gap-4 lg:grid-cols-[minmax(0,1fr)_72px_auto_72px_minmax(0,1fr)] lg:gap-0">
//         {/* Left cards */}
//         <div className="flex flex-col gap-4 sm:gap-6 lg:items-end">
//           {platformNodes.left.map(({ icon: Icon, label, color }) => (
//             <div
//               key={label}
//               className="flex w-full items-center gap-3 rounded-[16px] border border-[#E2E8F3] bg-white px-4 py-3.5 shadow-[0_12px_32px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(15,23,42,0.1)] lg:w-[220px] lg:px-5 lg:py-4"
//             >
//               <span className="text-[1.35rem]" style={{ color }}>
//                 <Icon />
//               </span>
//               <span className="text-[0.98rem] font-extrabold tracking-tight text-[#071B4D]">
//                 {label}
//               </span>
//             </div>
//           ))}
//         </div>

//         {/* Left connectors (lg+) */}
//         <div className="relative hidden h-[150px] lg:block" aria-hidden="true">
//           <span className="absolute left-0 top-[25%] h-px w-1/2 bg-[#D9E1EE]" />
//           <span className="absolute left-0 top-[75%] h-px w-1/2 bg-[#D9E1EE]" />
//           <span className="absolute left-1/2 top-[25%] h-1/2 w-px bg-[#D9E1EE]" />
//           <span className="absolute left-1/2 top-1/2 h-px w-1/2 bg-[#D9E1EE]" />
//         </div>

//         {/* Centre pill */}
//         <div className="col-span-2 order-first flex justify-center lg:order-none lg:col-span-1">
//           <div className="relative">
//             {/* Orbit swoosh */}
//             <span
//               aria-hidden="true"
//               className="pointer-events-none absolute left-1/2 top-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 rotate-[-14deg] rounded-[50%] border border-[#C7D2E4]"
//             />
//             <div className="relative flex items-center gap-3 rounded-full bg-[#071B4D] py-4 pl-5 pr-7 shadow-[0_24px_60px_rgba(7,27,77,0.35)]">
//               <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-[1rem] font-extrabold text-white">
//                 V
//               </span>
//               <span className="text-[1.3rem] font-extrabold tracking-tight text-white">
//                 Vertex Suite
//               </span>
//             </div>
//           </div>
//         </div>

//         {/* Right connectors (lg+) */}
//         <div className="relative hidden h-[150px] lg:block" aria-hidden="true">
//           <span className="absolute right-0 top-[25%] h-px w-1/2 bg-[#D9E1EE]" />
//           <span className="absolute right-0 top-[75%] h-px w-1/2 bg-[#D9E1EE]" />
//           <span className="absolute right-1/2 top-[25%] h-1/2 w-px bg-[#D9E1EE]" />
//           <span className="absolute right-1/2 top-1/2 h-px w-1/2 bg-[#D9E1EE]" />
//         </div>

//         {/* Right cards */}
//         <div className="flex flex-col gap-4 sm:gap-6 lg:items-start">
//           {platformNodes.right.map(({ icon: Icon, label, color }) => (
//             <div
//               key={label}
//               className="flex w-full items-center gap-3 rounded-[16px] border border-[#E2E8F3] bg-white px-4 py-3.5 shadow-[0_12px_32px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(15,23,42,0.1)] lg:w-[220px] lg:px-5 lg:py-4"
//             >
//               <span className="text-[1.35rem]" style={{ color }}>
//                 <Icon />
//               </span>
//               <span className="text-[0.98rem] font-extrabold tracking-tight text-[#071B4D]">
//                 {label}
//               </span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ── Spine + distributor down to the pillar cards (lg+) ── */}
//       <div className="relative hidden h-16 lg:block" aria-hidden="true">
//         <span className="absolute left-1/2 top-0 h-1/2 w-px bg-[#D9E1EE]" />
//         <span className="absolute left-[16.66%] right-[16.66%] top-1/2 h-px bg-[#D9E1EE]" />
//         <span className="absolute left-[16.66%] top-1/2 h-1/2 w-px bg-[#D9E1EE]" />
//         <span className="absolute left-1/2 top-1/2 h-1/2 w-px bg-[#D9E1EE]" />
//         <span className="absolute right-[16.66%] top-1/2 h-1/2 w-px bg-[#D9E1EE]" />
//       </div>

//       {/* ── Pillar cards ── */}
//       <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-0 lg:grid-cols-3 lg:gap-6">
//         {pillars.map(({ icon: Icon, title, copy, chips, mock }, index) => (
//           <Reveal key={title} delay={index * 0.07} className="h-full sm:last:col-span-2 lg:last:col-span-1">
//             <div className="flex h-full flex-col rounded-[20px] border border-[#E2E8F3] bg-white p-5 shadow-[0_14px_36px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-green-600/30 hover:shadow-[0_22px_48px_rgba(16,185,87,0.12)] sm:p-6">
//               <span className="flex items-center gap-3">
//                 <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] bg-[#EAFBF1] text-green-600">
//                   <Icon size={19} strokeWidth={2.1} />
//                 </span>
//                 <span className="text-[1.08rem] font-extrabold tracking-tight text-[#071B4D]">
//                   {title}
//                 </span>
//               </span>
//               <span className="mt-3 block text-[0.88rem] font-normal leading-[1.65] text-[#5B667A]">
//                 {copy}
//               </span>

//               {/* Included capabilities */}
//               <span className="mt-3.5 flex flex-wrap gap-1.5">
//                 {chips.map(({ icon: ChipIcon, label }) => (
//                   <span
//                     key={label}
//                     className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F3] bg-[#FAFCFF] px-2.5 py-1 text-[0.7rem] font-bold text-[#46536B]"
//                   >
//                     <ChipIcon size={11} strokeWidth={2.4} className="text-green-600" />
//                     {label}
//                   </span>
//                 ))}
//               </span>

//               <PillarMock kind={mock} />
//             </div>
//           </Reveal>
//         ))}
//       </div>
//     </div>
//   );
// }

// const INCIDENT_CANVAS_WIDTH = 1693;
// const INCIDENT_CANVAS_HEIGHT = 560;

// /* WhatsApp-style palette used across this section */
// const WA = {
//   green: "#25D366",
//   greenDark: "#128C7E",
//   teal: "#075E54",
//   greenSoft: "#EAFBF1",
//   alert: "#C91E1E",
//   amber: "#F59E0B",
// };

// /* Badge ("Inbox overflowing" / "All conversations handled") geometry.
//    Kept in one place so the connector routing below can reference the
//    exact same rect the pill is actually rendered at — no magic numbers
//    duplicated between the two. */
// const BADGE_RECT = { left: 814, top: 208, width: 200, height: 44 };
// const PROBLEM_BADGE_RECT = { left: 610, top: 250, width: 475, height: 44 };

// const problemSolutionCopy = {
//   problem: {
//     eyebrow: "Problem",
//     title: (
//       <>
//         <span className="ps-section-heading !text-[#10b957]" style={{ color: "#10b957" }}>Incidents</span> are slowing you down
//       </>
//     ),
//     body:
//       "The real cost of an incident isn't just the downtime. It's the engineers who dropped everything, the customers who were impacted, and the product roadmap that keeps slipping. The teams that win break the cycle.",
//     status: "Different Systems - No Single Flow.",
//     statusTone: "bg-gradient-to-r from-[#F52635] via-[#E11128] to-[#D10B22] text-white",
//     statusIcon: AlertTriangle,
//     cards: [
//       {
//         label: "PRODUCT LISTING",
//         text: "Product updates repeated across channels.",
//         icon: ShoppingBag,
//         iconTone: "bg-[#EAF7FF] text-[#0B8AD9]",
//         position: { left: 150, top: 106, width: 305, height: 118 },
//       },
//       {
//         label: "PAYMENTS",
//         text: "Payments and settlements are harder to manage together.",
//         icon: ReceiptText,
//         iconTone: "bg-[#F3EEFF] text-[#8B5CF6]",
//         position: { left: 150, top: 327, width: 305, height: 118 },
//       },
//       {
//         label: "BROADCASTING",
//         text: "Campaign performance is split across platforms.",
//         icon: Megaphone,
//         iconTone: "bg-[#EAFBF1] text-[#16A34A]",
//         position: { left: 686, top: 30, width: 320, height: 118 },
//       },
//       {
//         label: "INVENTORY",
//         text: "Stock mismatches cause incorrect availability.",
//         icon: Package,
//         iconTone: "bg-[#FFF1E7] text-[#F97316]",
//         position: { left: 530, top: 405, width: 300, height: 118 },
//       },
//       {
//         label: "SHIPPING / TRACKING",
//         text: "Orders from multiple platforms make tracking harder to manage.",
//         icon: Send,
//         iconTone: "bg-[#EAFBFF] text-[#0891B2]",
//         position: { left: 900, top: 405, width: 330, height: 118 },
//       },
//       {
//         label: "CRM",
//         text: "Customer history is spread across different systems.",
//         icon: Building2,
//         iconTone: "bg-[#FFF7E6] text-[#F59E0B]",
//         position: { left: 1305, top: 106, width: 305, height: 118 },
//       },
//       {
//         label: "ERP",
//         text: "Orders and operations need manual coordination.",
//         icon: Settings,
//         iconTone: "bg-[#E9FBFF] text-[#06B6D4]",
//         position: { left: 1305, top: 327, width: 305, height: 118 },
//       },
//     ],
//   },
//   solution: {
//     eyebrow: "Solution",
//     title: "Humans and agents, working in lockstep.",
//     body:
//       "Our goal is to support humans and an agent working together, from the moment an alert fires all the way through to resolution.",
//     status: "All systems operational",
//     statusTone: `bg-[${WA.teal}] text-white`,
//     statusIcon: CheckCircle2,
//     cards: [
//       {
//         label: "Resolved",
//         text: "Found the failing PR — #4128",
//         icon: CheckCircle2,
//         iconTone: "bg-[#EAFBF1] text-[#075E54]",
//         labelTone: "text-[#075E54]",
//         owner: "incident.io",
//         ownerTone: "bg-[#E34F32] text-white",
//         ownerIcon: MessageSquareText,
//         position: { left: 75, top: 240, width: 330, height: 82 },
//       },
//       {
//         label: "Resolved",
//         text: "Rolled back deploy '465313f8a08'",
//         icon: CheckCircle2,
//         iconTone: "bg-[#EAFBF1] text-[#075E54]",
//         labelTone: "text-[#075E54]",
//         owner: "Ryan",
//         ownerTone: "bg-[#F59E0B] text-white",
//         ownerIcon: Users,
//         position: { left: 480, top: 240, width: 330, height: 82 },
//       },
//       {
//         label: "Resolved",
//         text: "Fix drafted → PR opened",
//         icon: CheckCircle2,
//         iconTone: "bg-[#EAFBF1] text-[#075E54]",
//         labelTone: "text-[#075E54]",
//         owner: "incident.io",
//         ownerTone: "bg-[#E34F32] text-white",
//         ownerIcon: MessageSquareText,
//         position: { left: 885, top: 240, width: 330, height: 82 },
//       },
//       {
//         label: "Resolved",
//         text: "Status page updated",
//         icon: CheckCircle2,
//         iconTone: "bg-[#EAFBF1] text-[#075E54]",
//         labelTone: "text-[#075E54]",
//         owner: "Nia",
//         ownerTone: "bg-[#3B82F6] text-white",
//         ownerIcon: Users,
//         position: { left: 1290, top: 240, width: 330, height: 82 },
//       },
//     ],
//   },
// };

// /* ── Connector routing ──────────────────────────────────────────
//    Builds a rounded orthogonal (right-angle) SVG path from a list of
//    waypoints. Every corner gets the same radius, so every connector in
//    the diagram — problem side or solution side — reads as one
//    consistent, deliberate line style instead of hand-tuned Q/H/V
//    strings with mismatched curves. */
// function roundedElbow(points, radius = 10) {
//   if (points.length < 2) return "";
//   if (points.length === 2) {
//     return `M ${points[0][0]} ${points[0][1]} L ${points[1][0]} ${points[1][1]}`;
//   }

//   let d = `M ${points[0][0]} ${points[0][1]}`;

//   for (let i = 1; i < points.length - 1; i++) {
//     const [px, py] = points[i - 1];
//     const [cx, cy] = points[i];
//     const [nx, ny] = points[i + 1];

//     const inX = Math.sign(cx - px);
//     const inY = Math.sign(cy - py);
//     const outX = Math.sign(nx - cx);
//     const outY = Math.sign(ny - cy);

//     const segIn = Math.hypot(cx - px, cy - py);
//     const segOut = Math.hypot(nx - cx, ny - cy);
//     const r = Math.min(radius, segIn / 2, segOut / 2);

//     const preX = cx - inX * r;
//     const preY = cy - inY * r;
//     const postX = cx + outX * r;
//     const postY = cy + outY * r;

//     d += ` L ${preX} ${preY} Q ${cx} ${cy} ${postX} ${postY}`;
//   }

//   const last = points[points.length - 1];
//   d += ` L ${last[0]} ${last[1]}`;
//   return d;
// }

// const PROBLEM_PATHS = [
//   // Main centre split
//   [[455, 165], [548, 165], [548, 272], [610, 272]],
//   [[455, 386], [548, 386], [548, 272], [610, 272]],
//   [[846, 148], [846, 250]],
//   [[1085, 272], [1200, 272], [1200, 165], [1305, 165]],
//   [[1085, 272], [1200, 272], [1200, 386], [1305, 386]],
//   [[848, 294], [848, 364], [680, 364], [680, 405]],
//   [[848, 294], [848, 364], [1016, 364], [1016, 405]],

//   // Outer connector rails from the reference diagram
//   [[455, 165], [455, 76], [686, 76]],
//   [[1006, 89], [1460, 89], [1460, 165], [1610, 165]],
//   [[302, 445], [302, 492], [530, 492], [530, 464]],
//   [[1230, 464], [1460, 464], [1460, 386], [1610, 386]],
//   [[150, 165], [82, 165], [82, 386], [150, 386]],
//   [[1610, 165], [1660, 165], [1660, 386], [1610, 386]],
// ].map((pts) => roundedElbow(pts, 14));

// const PROBLEM_CONNECTOR_DOTS = [
//   [455, 165],
//   [455, 386],
//   [686, 76],
//   [846, 148],
//   [846, 250],
//   [610, 272],
//   [1085, 272],
//   [1305, 165],
//   [1305, 386],
//   [680, 405],
//   [1016, 405],
//   [530, 492],
//   [1460, 464],
//   [82, 165],
//   [82, 386],
//   [1660, 165],
//   [1660, 386],
// ];

// const SOLUTION_PATHS = [
//   "M 860 90 V 160 Q 860 170 850 170 H 250 Q 240 170 240 180 V 280",
//   "M 860 90 V 160 Q 860 170 850 170 H 655 Q 645 170 645 180 V 280",
//   "M 860 90 V 160 Q 860 170 870 170 H 1040 Q 1050 170 1050 180 V 280",
//   "M 860 90 V 160 Q 860 170 870 170 H 1445 Q 1455 170 1455 180 V 280",
// ];

// function FlowLines({ mode }) {
//   const isSolution = mode === "solution";
//   const lineColor = isSolution ? "#BFE3CE" : "#DCC8A8";
//   const flowColor = isSolution ? "#25D366" : "#C2410C";
//   const paths = isSolution ? SOLUTION_PATHS : PROBLEM_PATHS;

//   return (
//     <svg
//       width={INCIDENT_CANVAS_WIDTH}
//       height={INCIDENT_CANVAS_HEIGHT}
//       viewBox={`0 0 ${INCIDENT_CANVAS_WIDTH} ${INCIDENT_CANVAS_HEIGHT}`}
//       className="workflow-lines pointer-events-none absolute inset-0 z-0"
//       fill="none"
//       aria-hidden="true"
//     >
//       {paths.map((d, index) => (
//         <motion.path
//           key={`${mode}-${d}`}
//           d={d}
//           stroke={lineColor}
//           strokeWidth={2.5}
//           strokeLinecap="round"
//           strokeLinejoin="round"
//           fill="none"
//           opacity={1}
//           initial={{ pathLength: 0, opacity: 0 }}
//           animate={{ pathLength: 1, opacity: 1 }}
//           transition={{ duration: 0.75, delay: index * 0.09, ease: "easeInOut" }}
//         />
//       ))}

//       {/* Flowing "signal" — one small dot travels along each connector on a
//           loop, after the line has drawn in. Subtle on purpose: this reads as
//           "live" without cluttering the diagram the way a dashed overlay does. */}
//       {isSolution
//         ? paths.map((d, index) => (
//             <motion.circle
//               key={`${mode}-dot-${d}`}
//               r={3.5}
//               fill={flowColor}
//               style={{ offsetPath: `path('${d}')`, offsetRotate: "0deg" }}
//               initial={{ opacity: 0 }}
//               animate={{ opacity: [0, 0.9, 0.9, 0], offsetDistance: ["0%", "0%", "100%", "100%"] }}
//               transition={{
//                 duration: 2.6,
//                 repeat: Infinity,
//                 ease: "linear",
//                 delay: 0.85 + index * 0.16,
//                 times: [0, 0.05, 0.9, 1],
//               }}
//             />
//           ))
//         : PROBLEM_CONNECTOR_DOTS.map(([cx, cy], index) => (
//             <motion.circle
//               key={`${mode}-static-dot-${index}`}
//               cx={cx}
//               cy={cy}
//               r={4.2}
//               fill="#F15B2A"
//               stroke="#FFF8EF"
//               strokeWidth={2}
//               initial={{ opacity: 0, scale: 0.4 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ duration: 0.25, delay: 0.35 + index * 0.025 }}
//             />
//           ))}

//       {!isSolution &&
//         [
//           { x: 32, y: 430 },
//           { x: 487, y: 78 },
//           { x: 1115, y: 40 },
//           { x: 1644, y: 274 },
//           { x: 475, y: 498 },
//           { x: 1512, y: 488 },
//         ].map(({ x, y }, index) => (
//           <motion.path
//             key={`${mode}-spark-${index}`}
//             d={`M${x} ${y} l10 14 l-8 3 l12 17`}
//             stroke="#E7DAC5"
//             strokeWidth="3.5"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             initial={{ opacity: 0, y: 8 }}
//             animate={{ opacity: [0, 0.75, 0.45], y: 0 }}
//             transition={{ duration: 0.7, delay: 0.35 + index * 0.12 }}
//           />
//         ))}
//     </svg>
//   );
// }

// function FlowCard({ card, delay = 0, solution = false }) {
//   const Icon = card.icon;
//   const rotate = card.rotate || 0;
//   const isProblem = !solution;
//   const positionStyle = card.position
//     ? {
//         left: card.position.left,
//         right: card.position.right,
//         top: card.position.top,
//         width: card.position.width,
//         height: card.position.height,
//       }
//     : {};

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 24, rotate, scale: 0.96 }}
//       animate={{ opacity: 1, y: 0, rotate, scale: 1 }}
//       exit={{ opacity: 0, y: -18, scale: 0.96 }}
//       transition={{ duration: 0.42, delay, ease: "easeOut" }}
//       style={positionStyle}
//       className={`absolute z-20 flex rounded-[13px] bg-white px-4 py-4 ${
//         isProblem
//           ? "shadow-[0_18px_38px_rgba(33,76,66,0.10),0_4px_12px_rgba(33,76,66,0.06)] ring-1 ring-[#E7EFEA]"
//           : "shadow-[0_12px_25px_rgba(7,94,84,0.08),0_3px_8px_rgba(7,94,84,0.05)]"
//       } ${card.position ? "" : `w-[300px] sm:w-[330px] ${card.className || ""}`}`}
//     >
//       <div className={`flex min-w-0 ${isProblem ? "items-center gap-4" : "items-center gap-4"}`}>
//         <span className={`flex shrink-0 items-center justify-center rounded-[9px] ${isProblem ? "h-[46px] w-[46px]" : "h-[42px] w-[42px]"} ${card.iconTone}`}>
//           <Icon size={isProblem ? 21 : 18} strokeWidth={2.35} />
//         </span>
//         <span className="min-w-0">
//           <span className={`block leading-none ${
//             isProblem
//               ? "text-[13px] font-extrabold uppercase tracking-[0.03em] text-[#1E293B]"
//               : `text-[13px] font-medium ${card.labelTone || "text-[#25D366]"}`
//           }`}>
//             {card.label}
//           </span>
//           <span className={`mt-2 block ${
//             isProblem
//               ? "max-w-[184px] whitespace-normal text-[13px] font-semibold leading-[1.5] text-[#405046]"
//               : "whitespace-nowrap text-[16px] font-medium leading-[1.35] text-[#161616]"
//           }`}>
//             {card.text}
//           </span>
//         </span>
//       </div>
//       {card.owner && (
//         <>
//           <svg className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-[30px] h-[35px] overflow-visible z-[-1]" aria-hidden="true">
//             <defs>
//               <marker id={`arrow-${card.text.replace(/[\s\W]+/g, "-")}`} markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
//                 <path d="M 0 0 L 6 3 L 0 6 z" fill="#161616" />
//               </marker>
//             </defs>
//             <path
//               d="M 5 35 Q -10 17 0 2"
//               fill="none"
//               stroke="#161616"
//               strokeWidth="1.5"
//               strokeLinecap="round"
//               strokeDasharray="2.5 3"
//               markerEnd={`url(#arrow-${card.text.replace(/[\s\W]+/g, "-")})`}
//             />
//           </svg>
//           <motion.span
//             initial={{ opacity: 0, y: 6 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.3, delay: delay + 0.15 }}
//             className={`absolute -bottom-[66px] left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.8rem] font-bold shadow-md ${card.ownerTone}`}
//           >
//             {card.ownerIcon ? <card.ownerIcon size={13} strokeWidth={2.5} /> : <Bot size={13} strokeWidth={2.5} />}
//             {card.owner}
//           </motion.span>
//         </>
//       )}
//     </motion.div>
//   );
// }

// function ProblemSolutionFlow() {
//   const [mode, setMode] = useState("problem");
//   const [canvasScale, setCanvasScale] = useState(1);
//   const scaleWrapperRef = useRef(null);
//   const content = problemSolutionCopy[mode];
//   const isSolution = mode === "solution";
//   const StatusIcon = content.statusIcon;

//   useEffect(() => {
//     const element = scaleWrapperRef.current;
//     if (!element) return;

//     const updateScale = () => {
//       setCanvasScale(Math.min(element.clientWidth / INCIDENT_CANVAS_WIDTH, 1));
//     };

//     updateScale();
//     const observer = new ResizeObserver(updateScale);
//     observer.observe(element);
//     return () => observer.disconnect();
//   }, []);

//   return (
//     <section className="bg-[#FBFFFC]">
//       <div className="mx-auto w-full max-w-[1693px] px-4 pb-16 pt-8 sm:px-6 sm:pb-20 sm:pt-10 lg:px-0">
//         <Reveal>
//           <div className="mx-auto max-w-[760px] text-center">
//             <div className="relative mx-auto mb-6 inline-flex rounded-full bg-[#E7F5EC] p-1 shadow-[inset_0_0_0_1px_rgba(7,94,84,0.06)]">
//               {["problem", "solution"].map((item) => (
//                 <button
//                   key={item}
//                   type="button"
//                   onClick={() => setMode(item)}
//                   className={`relative z-10 rounded-full px-4 py-2 text-[0.9rem] font-semibold transition-colors duration-300 ${
//                     mode === item ? "text-[#075E54]" : "text-[#075E54]/55 hover:text-[#075E54]/80"
//                   }`}
//                 >
//                   {mode === item && (
//                     <motion.span
//                       layoutId="problem-solution-pill"
//                       className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_6px_18px_rgba(7,94,84,0.14)]"
//                       transition={{ type: "spring", stiffness: 420, damping: 32 }}
//                     />
//                   )}
//                   <span className="relative">{problemSolutionCopy[item].eyebrow}</span>
//                 </button>
//               ))}
//             </div>

//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={`${mode}-copy`}
//                 initial={{ opacity: 0, y: 12 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -12 }}
//                 transition={{ duration: 0.32, ease: "easeOut" }}
//               >
//                 <h2
//                   className="ps-section-heading mt-0! mb-3! mx-auto max-w-none whitespace-nowrap text-center text-[clamp(1.65rem,4.4vw,4.2rem)] font-extrabold leading-[1.1] tracking-normal text-[#111827] max-md:whitespace-normal"
//                 >
//                   {content.title}
//                 </h2>
//                 <p className="!mx-auto !mb-0 max-w-[680px] text-[1rem] font-normal leading-[1.65] text-[#4B5563] sm:text-[1.08rem]">
//                   {content.body}
//                 </p>
//               </motion.div>
//             </AnimatePresence>
//           </div>
//         </Reveal>

//         <Reveal>
//           <div
//             ref={scaleWrapperRef}
//             className="incident-scale-wrapper relative mx-auto mt-3 w-full overflow-hidden rounded-[24px] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#F8FFFB_48%,#F4FBF7_100%)] sm:mt-5 transition-[height] duration-500 ease-in-out"
//             style={{ height: (isSolution ? 440 : INCIDENT_CANVAS_HEIGHT) * canvasScale }}
//           >
//             <div
//               className="incident-canvas relative"
//               style={{
//                 width: INCIDENT_CANVAS_WIDTH,
//                 height: INCIDENT_CANVAS_HEIGHT,
//                 transform: `scale(${canvasScale})`,
//                 transformOrigin: "top left",
//               }}
//             >
//               <FlowLines mode={mode} />

//               <AnimatePresence mode="wait">
//                 <motion.div
//                   key={`${mode}-status`}
//                   initial={{ opacity: 0, scale: 0.92, y: -8 }}
//                   animate={{ opacity: 1, scale: 1, y: 0 }}
//                   exit={{ opacity: 0, scale: 0.92, y: 8 }}
//                   transition={{ duration: 0.34, ease: "easeOut" }}
//                   style={{
//                     left: isSolution ? 730 : PROBLEM_BADGE_RECT.left,
//                     top: isSolution ? 68 : PROBLEM_BADGE_RECT.top,
//                     width: isSolution ? 260 : PROBLEM_BADGE_RECT.width,
//                     height: isSolution ? BADGE_RECT.height : PROBLEM_BADGE_RECT.height,
//                   }}
//                   className={`absolute z-[6] flex items-center justify-center gap-2 rounded-full px-4 text-[14px] ${
//                     isSolution
//                       ? "font-semibold shadow-[0_12px_24px_rgba(7,94,84,0.14)]"
//                       : "font-extrabold shadow-[0_14px_28px_rgba(195,21,31,0.22)]"
//                   } ${content.statusTone}`}
//                 >
//                   <motion.span
//                     animate={isSolution ? { scale: [1, 1.15, 1] } : { scale: 1 }}
//                     transition={{ duration: 1.6, repeat: isSolution ? Infinity : 0, ease: "easeInOut" }}
//                     className="flex items-center justify-center"
//                   >
//                     <StatusIcon size={16} strokeWidth={2.5} />
//                   </motion.span>
//                   {content.status}
//                 </motion.div>
//               </AnimatePresence>

//               <div className="absolute inset-0 z-[5]">
//                 <AnimatePresence mode="wait">
//                   <motion.div
//                     key={`${mode}-cards`}
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     transition={{ duration: 0.22 }}
//                     className="absolute inset-0"
//                   >
//                     {content.cards.map((card, index) => (
//                       <FlowCard
//                         key={card.text}
//                         card={card}
//                         delay={index * 0.08}
//                         solution={isSolution}
//                       />
//                     ))}
//                   </motion.div>
//                 </AnimatePresence>
//               </div>
//             </div>
//           </div>
//         </Reveal>
//       </div>
//     </section>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*                               ICON CARD                                    */
// /* -------------------------------------------------------------------------- */

// function IconCard({
//   label,
//   children,
//   className = "",
//   iconColor = "#128C7E",
//   labelColor = "#314941",
// }) {
//   return (
//     <div
//       className={`flex flex-col items-center text-center whitespace-nowrap ${className}`}
//     >
//       {/* Clean icon only — no box / circle / border / tile behind it. */}
//       <div
//         className="flex h-9 w-9 items-center justify-center sm:h-10 sm:w-10 lg:h-11 lg:w-11 transition-transform duration-300"
//         style={{ color: iconColor }}
//       >
//         {children}
//       </div>

//       <span
//         className="mt-1.5 text-[10px] font-semibold sm:text-[11px] lg:text-[12px]"
//         style={{ color: labelColor }}
//       >
//         {label}
//       </span>
//     </div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*   VERTEX BRAND — sky → deep blue, straight off the logo mark               */
// /* -------------------------------------------------------------------------- */

// const VS = {
//   sky: "#2E9BF0",
//   mid: "#1D7FE0",
//   deep: "#0B4EA2",
//   ink: "#08356E",
//   /* the exact colour where the dome meets the slab below — change it in ONE
//      place and the seam stays invisible */
//   seam: "#0F5FBF",
// };

// /* Capsule chips inside the dome (incident.io ke "Telemetry / Deployments /
//    Your data" wala treatment). */
// const CORE_CHIPS = [
//   ["Conversations", "Orders", "Payments"],
//   ["Customers", "Campaigns", "Tickets"],
// ];

// /* -------------------------------------------------------------------------- */
// /*        ROTARY DIAL RINGS — loop icons + pie sectors + channel select        */
// /* -------------------------------------------------------------------------- */
// /*
//    Ring 2 (channels) / 3 (product) / 4 (sectors) ko pointer se pakad ke
//    ghumao — release par fidget-wheel jaisa: inertia ke saath ghoomta
//    rehta hai, friction se dheere ruk jaata hai.
//    Ring 2 DRIVER hai (gear ratios se ring 3/4 bhi ghoomte hain).
//    • Icons LOOP karte hain: right horizon se neeche gaya to turant left
//      se upar aata hai (infinite carousel on the arc).
//    • Ring 3 full-circle PIE hai — hover par sector exploded hoke uthta hai.
//    • Ring 2 ke channel icons clickable hain — selected channel ke hisaab
//      se ring 3 ka content change hota hai.
// */

// /* Gear ratios — ring 2 ke +1° par ring 3/4 kitna ghoome */
// const GEAR = { product: -0.4, eco: 0.22 };

// /* Driver angle + selected channel + drag distance (click-vs-drag) */
// const RotaryCtx = createContext({
//   opAngle: 0,
//   setOpAngle: () => {},
//   channel: "whatsapp",
//   setChannel: () => {},
//   dragDist: { current: 0 },
// });

// function RotaryProvider({ children }) {
//   const [opAngle, setOpAngle] = useState(0);
//   const [channel, setChannel] = useState("whatsapp");
//   const dragDist = useRef(0);
//   return (
//     <RotaryCtx.Provider
//       value={{ opAngle, setOpAngle, channel, setChannel, dragDist }}
//     >
//       {children}
//     </RotaryCtx.Provider>
//   );
// }

// /* Har ring apna total angle overlay ko deta hai (icon looping ke liye) */
// const AngleCtx = createContext(0);

// /*
//    RotaryLayer — do hisse:
//    • spin     → jo ring ke saath GHOOMTA hai (background, pie sectors)
//    • children → static overlay jo angle padh ke icons ko LOOP karata hai
//    NOTE: className mein -translate-x-1/2 / translate-y-1/2 MAT dena.
// */
// function RotaryLayer({
//   ring = "free",
//   className = "",
//   spin = null,
//   children,
//   autoSpeed = 0,
// }) {
//   const { opAngle, setOpAngle, channel, dragDist } = useContext(RotaryCtx);
//   const ref = useRef(null);

//   const angleRef = useRef(0);
//   const velRef = useRef(0);
//   const draggingRef = useRef(false);
//   const lastPtrAngle = useRef(0);
//   const lastMoveT = useRef(0);
//   const pidRef = useRef(null);
//   const capturedRef = useRef(false);
//   const snapTargetRef = useRef(null);

//   const [angle, setAngleState] = useState(0);
//   const [isDown, setIsDown] = useState(false);
//   const [hoverPaused, setHoverPaused] = useState(false);

//   const commit = (a) => {
//     angleRef.current = a;
//     setAngleState(a);
//     if (ring === "op") setOpAngle(a);
//   };
//   const commitRef = useRef(commit);
//   commitRef.current = commit;

//   /* Ring 2 selection snap:
//      WhatsApp starts at 12 o'clock. Whenever another channel is selected,
//      rotate the DRIVER by the shortest 180°-equivalent route so that the
//      selected channel + its pie segment lands at 12 o'clock. */
//   useEffect(() => {
//     if (ring !== "op") return;

//     const selectedIndex = CHANNELS.findIndex((item) => item.id === channel);
//     if (selectedIndex < 0) return;

//     const step = 180 / CHANNELS.length;
//     const base = -90 + step / 2 + selectedIndex * step;
//     const rawTarget = -base;
//     const current = angleRef.current;
//     const nearestEquivalent =
//       rawTarget + 180 * Math.round((current - rawTarget) / 180);

//     velRef.current = 0;
//     snapTargetRef.current = nearestEquivalent;
//   }, [channel, ring]);

//   /* Fidget-wheel physics + optional continuous auto rotation.
//      Ring 3/4 auto rotate karte rahenge; hover par sirf auto motion pause
//      hota hai. Pointer se drag/release wali inertia bhi preserve hai. */
//   useEffect(() => {
//     let raf;
//     let prev = performance.now();
//     const FRICTION = 2.2;

//     const loop = (t) => {
//       const dt = Math.min((t - prev) / 1000, 0.045);
//       prev = t;

//       if (!draggingRef.current) {
//         let delta = 0;
//         const snapTarget = snapTargetRef.current;

//         if (snapTarget !== null) {
//           const diff = snapTarget - angleRef.current;
//           if (Math.abs(diff) < 0.08) {
//             commitRef.current(snapTarget);
//             snapTargetRef.current = null;
//             velRef.current = 0;
//           } else {
//             // Smooth magnetic snap to the selected channel's centre slot.
//             delta += diff * Math.min(1, dt * 9.5);
//           }
//         } else {
//           let v = velRef.current;

//           if (Math.abs(v) > 1) {
//             v *= Math.exp(-FRICTION * dt);
//             velRef.current = v;
//             delta += v * dt;
//           } else if (v !== 0) {
//             velRef.current = 0;
//           }

//           if (autoSpeed && !hoverPaused) {
//             delta += autoSpeed * dt;
//           }
//         }

//         if (delta !== 0) {
//           commitRef.current(angleRef.current + delta);
//         }
//       }

//       raf = requestAnimationFrame(loop);
//     };

//     raf = requestAnimationFrame(loop);
//     return () => cancelAnimationFrame(raf);
//   }, [autoSpeed, hoverPaused]);

//   const ptrAngle = (e) => {
//     const r = ref.current.getBoundingClientRect();
//     const cx = r.left + r.width / 2;
//     const cy = r.top + r.height / 2;
//     return (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI;
//   };

//   const onDown = (e) => {
//     snapTargetRef.current = null;
//     draggingRef.current = true;
//     setIsDown(true);
//     velRef.current = 0;
//     dragDist.current = 0;
//     pidRef.current = e.pointerId;
//     capturedRef.current = false; // capture DEFER hota hai (warna click toot jaata)
//     lastPtrAngle.current = ptrAngle(e);
//     lastMoveT.current = performance.now();
//   };

//   const onMove = (e) => {
//     if (!draggingRef.current) return;
//     const a = ptrAngle(e);
//     let d = a - lastPtrAngle.current;
//     if (d > 180) d -= 360;
//     if (d < -180) d += 360;
//     lastPtrAngle.current = a;
//     dragDist.current += Math.abs(d);

//     /* Thoda drag hua tabhi capture — taaki channel icons par CLICK chale */
//     if (!capturedRef.current && dragDist.current > 3) {
//       try {
//         ref.current.setPointerCapture(pidRef.current);
//       } catch {}
//       capturedRef.current = true;
//     }

//     const now = performance.now();
//     const dt = Math.max((now - lastMoveT.current) / 1000, 1 / 240);
//     lastMoveT.current = now;
//     velRef.current = 0.8 * velRef.current + 0.2 * (d / dt);

//     commit(angleRef.current + d);
//   };

//   const onUp = () => {
//     draggingRef.current = false;
//     setIsDown(false);
//     if (capturedRef.current) {
//       try {
//         ref.current.releasePointerCapture(pidRef.current);
//       } catch {}
//       capturedRef.current = false;
//     }
//   };

//   const linked =
//     ring === "product"
//       ? GEAR.product * opAngle
//       : ring === "eco"
//         ? GEAR.eco * opAngle
//         : 0;
//   const total = angle + linked;

//   return (
//     <AngleCtx.Provider value={total}>
//       <div
//         ref={ref}
//         onPointerDown={onDown}
//         onPointerMove={onMove}
//         onPointerUp={onUp}
//         onPointerCancel={onUp}
//         onPointerEnter={() => autoSpeed && setHoverPaused(true)}
//         onPointerLeave={() => autoSpeed && setHoverPaused(false)}
//         className={`${className} touch-none select-none ${
//           isDown ? "cursor-grabbing" : "cursor-grab"
//         }`}
//         style={{ transform: "translate(-50%, 50%)" }}
//       >
//         {/* GHOOMNE waala hissa */}
//         <div
//           className="absolute inset-0 will-change-transform"
//           style={{ transform: `rotate(${total}deg)`, transformOrigin: "50% 50%" }}
//         >
//           {spin}
//         </div>
//         {/* Static overlay — looping icons yahan aate hain */}
//         {children}
//       </div>
//     </AngleCtx.Provider>
//   );
// }

// /* Ring 2 ke channels — click karke select hota hai */
// const CHANNELS = [
//   { id: "mail", icon: Mail, color: "#0B4EA2", label: "Email" },
//   { id: "sms", icon: MessageSquareText, color: "#0B4EA2", label: "SMS" },
//   { id: "ai", icon: Sparkle, color: "#8B5CF6", label: "AI" },
//   { id: "whatsapp", icon: FaWhatsapp, color: "#25D366", label: "WhatsApp" },
//   { id: "telegram", icon: Send, color: "#0EA5E9", label: "Telegram" },
//   { id: "instagram", icon: FaInstagram, color: "#E1306C", label: "Instagram" },
//   { id: "facebook", icon: FaFacebookF, color: "#1877F2", label: "Facebook" },
// ];

// const TARGET_SECTORS = [
//   { icon: ShoppingBag, label: "E-commerce", color: "#F97316" },
//   { icon: HeartPulse, label: "Healthcare", color: "#EF4444" },
//   { icon: GraduationCap, label: "Education", color: "#8B5CF6" },
//   { icon: Landmark, label: "Government", color: "#2563EB" },
//   { icon: Cpu, label: "Technology", color: "#06B6D4" },
// ];

// const FUNCTION_ICON_COLORS = [
//   "#7C3AED", // automation / AI
//   "#0EA5E9", // interaction / links
//   "#F59E0B", // campaigns / attention
//   "#10B981", // commerce / success
//   "#EC4899", // forms / engagement
// ];

// const clampChannel = (channel) =>
//   CHANNELS.find((item) => item.id === channel) || CHANNELS.find((item) => item.id === "whatsapp");

// const hexToRgb = (hex) => {
//   const raw = hex.replace("#", "");
//   const full = raw.length === 3 ? raw.split("").map((c) => c + c).join("") : raw;
//   const value = parseInt(full, 16);
//   return {
//     r: (value >> 16) & 255,
//     g: (value >> 8) & 255,
//     b: value & 255,
//   };
// };

// const mixWithWhite = (hex, ratio = 0.85) => {
//   const { r, g, b } = hexToRgb(hex);
//   const mix = (v) => Math.round(v + (255 - v) * ratio);
//   return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
// };

// const darkenHex = (hex, ratio = 0.2) => {
//   const { r, g, b } = hexToRgb(hex);
//   const tone = (v) => Math.max(0, Math.round(v * (1 - ratio)));
//   return `rgb(${tone(r)}, ${tone(g)}, ${tone(b)})`;
// };

// const alphaColor = (hex, alpha = 0.2) => {
//   const { r, g, b } = hexToRgb(hex);
//   return `rgba(${r}, ${g}, ${b}, ${alpha})`;
// };

// function getChannelTheme(channel) {
//   const selected = clampChannel(channel);
//   const base = selected.color;
//   return {
//     base,
//     deep: darkenHex(base, 0.22),
//     ring2Base: mixWithWhite(base, 0.93),
//     ring2Hover: mixWithWhite(base, 0.88),
//     ring2Selected: mixWithWhite(base, 0.82),
//     ring3Base: mixWithWhite(base, 0.95),
//     ring3Hover: mixWithWhite(base, 0.9),
//     ring4Base: mixWithWhite(base, 0.97),
//     ring4Hover: mixWithWhite(base, 0.93),
//     line: mixWithWhite(base, 0.74),
//     borderStrong: mixWithWhite(base, 0.68),
//     borderSoft: mixWithWhite(base, 0.82),
//     shadow: alphaColor(base, 0.34),
//     shadowSoft: alphaColor(base, 0.2),
//     shadowRest: alphaColor(base, 0.11),
//     glow: alphaColor(base, 0.14),
//     pulse: alphaColor(base, 0.24),
//     pulseSoft: alphaColor(base, 0.14),
//     text: darkenHex(base, 0.25),
//   };
// }

// /* Selected channel ke hisaab se ring 3 (product) ka content. */
// const CHANNEL_CONTENT = {
//   whatsapp: {
//     product: [
//       { icon: Bot, label: "Chatbot" },
//       { icon: MousePointerClick, label: "Button" },
//       { icon: Megaphone, label: "Broadcast" },
//       { icon: CircleDollarSign, label: "Pay" },
//       { icon: ClipboardList, label: "Form" },
//     ],
//   },
//   instagram: {
//     product: [
//       { icon: MessageSquareText, label: "DM Automation" },
//       { icon: Sparkles, label: "Story Reply" },
//       { icon: Megaphone, label: "Broadcast" },
//       { icon: ShoppingBag, label: "Catalog" },
//       { icon: Users, label: "Comments" },
//     ],
//   },
//   facebook: {
//     product: [
//       { icon: MessageSquareText, label: "Messenger Bot" },
//       { icon: Megaphone, label: "Campaigns" },
//       { icon: MousePointerClick, label: "Click Ads" },
//       { icon: Users, label: "Leads" },
//       { icon: Star, label: "Reviews" },
//     ],
//   },
//   mail: {
//     product: [
//       { icon: Megaphone, label: "Campaigns" },
//       { icon: Send, label: "Sequences" },
//       { icon: ClipboardList, label: "Templates" },
//       { icon: ReceiptText, label: "Invoices" },
//       { icon: Users, label: "Lists" },
//     ],
//   },
//   sms: {
//     product: [
//       { icon: Megaphone, label: "Bulk SMS" },
//       { icon: ShieldCheck, label: "OTP" },
//       { icon: Zap, label: "Alerts" },
//       { icon: MousePointerClick, label: "Short Links" },
//       { icon: ClipboardList, label: "Templates" },
//     ],
//   },
//   ai: {
//     product: [
//       { icon: Bot, label: "AI Agent" },
//       { icon: Sparkles, label: "Auto-Reply" },
//       { icon: Users, label: "Lead Qualify" },
//       { icon: CalendarCheck, label: "Booking" },
//       { icon: Headset, label: "Handoff" },
//     ],
//   },
//   telegram: {
//     product: [
//       { icon: Bot, label: "Bot" },
//       { icon: Megaphone, label: "Channels" },
//       { icon: Users, label: "Groups" },
//       { icon: ClipboardList, label: "Forms" },
//       { icon: Zap, label: "Alerts" },
//     ],
//   },
// };

// /*
//    OrbitLoop — icons ko arc par LOOP karata hai.
//    Ring ghoomta hai to icon right horizon se neeche jaate hi turant
//    left horizon se upar aa jaata hai (aur ulta) — infinite carousel.
// */
// function OrbitLoop({ items, radius = 41, render }) {
//   const angle = useContext(AngleCtx);
//   const N = items.length;
//   const step = 180 / N;
//   const wrap = (v) => ((v % 180) + 180) % 180;

//   return (
//     <div className="pointer-events-none absolute inset-0 z-30">
//       {items.map((item, i) => {
//         const base = -90 + step / 2 + i * step; // top se degrees, CW+
//         const phi = wrap(base + angle + 90) - 90; // [-90, 90)
//         const rad = (phi * Math.PI) / 180;
//         const left = 50 + radius * Math.sin(rad);
//         const top = 50 - radius * Math.cos(rad);
//         const edge = 90 - Math.abs(phi); // horizon se doori
//         const opacity = Math.max(0, Math.min(1, edge / 12));

//         return (
//           <div
//             key={item.label || item.id || i}
//             className="absolute -translate-x-1/2 -translate-y-1/2"
//             style={{ left: `${left}%`, top: `${top}%`, opacity }}
//           >
//             {render(item, i)}
//           </div>
//         );
//       })}
//     </div>
//   );
// }

// /*
//    PieSectors — reusable full-circle segmented disc.
//    `visibleCount` = upar ke semicircle par kitne icon/segments dikhne hain.
//    Full circle me uske double sectors bante hain, isliye rotation ke waqt
//    separators aur hover wedge kabhi break nahi hote.
// */
// function PieSectors({
//   visibleCount = 5,
//   lift = 13,
//   baseFill = "#FFFFFF",
//   hoverFill = "#F0FBF5",
//   lineColor = "#D9E7E1",
//   borderColor = "#D8EBE3",
//   selectedIndex = null,
//   selectedLift = 17,
//   selectedFill = "#E6F9EF",
//   selectedShadowColor = "rgba(16,185,87,0.22)",
//   hoverShadowColor = "rgba(7,94,84,0.13)",
//   restShadowColor = "rgba(15,23,42,0.08)",
//   discShadowColor = "rgba(15,23,42,0.08)",
//   onSectorClick = null,
// }) {
//   const [hovered, setHovered] = useState(null);
//   const fullCount = visibleCount * 2;
//   const step = 360 / fullCount;
//   const R = 50;

//   const pt = (phi) => {
//     const rad = (phi * Math.PI) / 180;
//     return `${50 + R * Math.sin(rad)}% ${50 - R * Math.cos(rad)}%`;
//   };

//   const arcPoints = (mid) => {
//     const start = mid - step / 2;
//     const samples = 6;
//     return Array.from({ length: samples + 1 }, (_, i) =>
//       pt(start + (step * i) / samples)
//     ).join(", ");
//   };

//   return (
//     <div
//       className="absolute inset-0 rounded-full bg-white"
//       style={{
//         border: `1px solid ${borderColor}`,
//         boxShadow: `0 16px 36px ${discShadowColor}, inset 0 1px 0 rgba(255,255,255,0.9)`,
//       }}
//     >
//       {Array.from({ length: fullCount }, (_, index) => {
//         const mid = -90 + step / 2 + index * step;
//         const rad = (mid * Math.PI) / 180;
//         const isHover = hovered === index;
//         const isSelected =
//           selectedIndex !== null && index % visibleCount === selectedIndex;
//         const activeLift = isSelected ? selectedLift : isHover ? lift : 0;
//         const dx = activeLift * Math.sin(rad);
//         const dy = -activeLift * Math.cos(rad);

//         return (
//           <div
//             key={index}
//             role={onSectorClick ? "button" : undefined}
//             tabIndex={onSectorClick ? 0 : undefined}
//             onPointerEnter={() => setHovered(index)}
//             onPointerLeave={() =>
//               setHovered((current) => (current === index ? null : current))
//             }
//             onClick={() => onSectorClick?.(index % visibleCount)}
//             onKeyDown={(event) => {
//               if (!onSectorClick) return;
//               if (event.key === "Enter" || event.key === " ") {
//                 event.preventDefault();
//                 onSectorClick(index % visibleCount);
//               }
//             }}
//             className={`absolute inset-0 transition-[transform,background-color,filter] duration-300 ease-out will-change-transform ${
//               onSectorClick ? "cursor-pointer" : ""
//             }`}
//             style={{
//               clipPath: `polygon(50% 50%, ${arcPoints(mid)})`,
//               transform: `translate(${dx}px, ${dy}px)`,
//               backgroundColor: isSelected
//                 ? selectedFill
//                 : isHover
//                   ? hoverFill
//                   : baseFill,
//               filter: isSelected
//                 ? `drop-shadow(0 20px 18px ${selectedShadowColor})`
//                 : isHover
//                   ? `drop-shadow(0 16px 15px ${hoverShadowColor})`
//                   : `drop-shadow(0 5px 7px ${restShadowColor})`,
//               zIndex: isSelected ? 24 : isHover ? 20 : 1,
//             }}
//           />
//         );
//       })}

//       {/* Same radial separator treatment for Ring 2 / 3 / 4. */}
//       <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-full">
//         {Array.from({ length: visibleCount }, (_, index) => {
//           const deg = step / 2 + index * step;
//           return (
//             <span
//               key={deg}
//               className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2"
//               style={{
//                 backgroundColor: lineColor,
//                 transform: `rotate(${deg}deg)`,
//                 transformOrigin: "50% 50%",
//               }}
//             />
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// /* Ring 2 — selected segment is permanently highlighted/raised and every
//    segment itself is clickable. Selecting a segment snaps it to 12 o'clock. */
// function ChannelPieSectors() {
//   const { channel, setChannel, dragDist } = useContext(RotaryCtx);
//   const theme = getChannelTheme(channel);
//   const selectedIndex = Math.max(
//     0,
//     CHANNELS.findIndex((item) => item.id === channel)
//   );

//   return (
//     <PieSectors
//       visibleCount={CHANNELS.length}
//       baseFill={theme.ring2Base}
//       lift={10}
//       selectedIndex={selectedIndex}
//       selectedLift={18}
//       selectedFill={theme.ring2Selected}
//       hoverFill={theme.ring2Hover}
//       lineColor={theme.line}
//       borderColor={theme.borderStrong}
//       selectedShadowColor={theme.shadow}
//       hoverShadowColor={theme.shadowSoft}
//       restShadowColor={theme.shadowRest}
//       discShadowColor={theme.shadowRest}
//       onSectorClick={(index) => {
//         if (dragDist.current > 4) return;
//         const item = CHANNELS[index];
//         if (item) setChannel(item.id);
//       }}
//     />
//   );
// }

// /* Ring 2 — clickable channel icons (looping). Click = channel select. */
// function ChannelIcons() {
//   const { channel, setChannel, dragDist } = useContext(RotaryCtx);
//   const theme = getChannelTheme(channel);

//   return (
//     <OrbitLoop
//       items={CHANNELS}
//       radius={41}
//       render={(c) => {
//         const Icon = c.icon;
//         const active = channel === c.id;
//         return (
//           <button
//             type="button"
//             onClick={() => {
//               if (dragDist.current > 4) return; // drag tha, click nahi
//               setChannel(c.id);
//             }}
//             aria-pressed={active}
//             className="pointer-events-auto flex flex-col items-center gap-1 bg-transparent"
//           >
//             <span
//               className={`flex h-10 w-10 items-center justify-center transition-[transform,filter,opacity] duration-300 sm:h-11 sm:w-11 lg:h-12 lg:w-12 ${
//                 active ? "scale-[1.18]" : "opacity-90"
//               }`}
//               style={{
//                 color: c.color,
//                 filter: active
//                   ? `drop-shadow(0 8px 12px ${theme.shadow})`
//                   : "none",
//               }}
//             >
//               <Icon className="h-[23px] w-[23px] sm:h-[25px] sm:w-[25px] lg:h-[28px] lg:w-[28px]" />
//             </span>
//             <span
//               className={`text-[9px] sm:text-[10px] ${
//                 active ? "font-extrabold" : "font-semibold"
//               }`}
//               style={{ color: active ? theme.text : "rgba(49,73,65,0.7)" }}
//             >
//               {c.label}
//             </span>
//           </button>
//         );
//       }}
//     />
//   );
// }

// /* Ring 3 — selected channel ke products (looping, fade on change) */
// function ProductIcons() {
//   const { channel } = useContext(RotaryCtx);
//   const items = (CHANNEL_CONTENT[channel] || CHANNEL_CONTENT.whatsapp).product;

//   return (
//     <motion.div
//       key={`product-${channel}`}
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.35, ease: "easeOut" }}
//       className="absolute inset-0"
//     >
//       <OrbitLoop
//         items={items}
//         radius={43}
//         render={(it, index) => {
//           const Icon = it.icon;
//           const iconColor = FUNCTION_ICON_COLORS[index % FUNCTION_ICON_COLORS.length];
//           return (
//             <IconCard
//               label={it.label}
//               iconColor={iconColor}
//               labelColor={darkenHex(iconColor, 0.2)}
//             >
//               <Icon size={19} />
//             </IconCard>
//           );
//         }}
//       />
//     </motion.div>
//   );
// }

// /* Ring 4 — sectors served (looping) */
// function EcoIcons() {
//   const items = TARGET_SECTORS;

//   return (
//     <div className="absolute inset-0">
//       <OrbitLoop
//         items={items}
//         radius={44.5}
//         render={(it) => {
//           const Icon = it.icon;
//           return (
//             <IconCard
//               label={it.label}
//               className="scale-90 origin-bottom"
//               iconColor={it.color}
//               labelColor={darkenHex(it.color, 0.18)}
//             >
//               <Icon size={19} />
//             </IconCard>
//           );
//         }}
//       />
//     </div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*                           INDEPENDENT LAYER SWAY                            */
// /* -------------------------------------------------------------------------- */

// function LayerMotion({ children, className = "" }) {
//   return (
//     <div className={className} style={{ transformOrigin: "50% 100%" }}>
//       {children}
//     </div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*   CORE DOME — white logo + capsule chips on the deep Vertex blue gradient   */
// /* -------------------------------------------------------------------------- */

// function CoreLogo({ className = "h-auto w-[74px] object-contain sm:w-[92px] lg:w-[112px]" }) {
//   const [inverted, setInverted] = useState(false);

//   return (
//     <img
//       src={inverted ? "/assets/images/logo.png" : "/assets/images/logo-white.png"}
//       alt="Vertex Suite"
//       className={className}
//       style={inverted ? { filter: "brightness(0) invert(1)" } : undefined}
//       onError={() => setInverted(true)}
//     />
//   );
// }

// /* The dark dome dissolves on its way up: solid at the seam, gone by the time
//    it reaches the logo — so the logo floats instead of sitting on a hard block. */
// const DOME_FADE =
//   "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.16) 9%, rgba(0,0,0,0.55) 20%, rgba(0,0,0,0.88) 30%, #000 40%)";

// function CoreDome({ logoAnchorRef }) {
//   return (
//     <div className="absolute inset-0 overflow-hidden rounded-full">
//       {/* Deep gradient — the 50% stop is VS.seam, i.e. the exact colour of the
//           slab below, so the dome and the slab read as one solid mass. */}
//       <span
//         className="absolute inset-0 rounded-full"
//         style={{
//           background: `linear-gradient(180deg, ${VS.sky} 0%, ${VS.mid} 26%, ${VS.seam} 50%, ${VS.deep} 72%, ${VS.ink} 100%)`,
//           boxShadow: `inset 0 1px 0 rgba(255,255,255,0.18)`,
//           maskImage: DOME_FADE,
//           WebkitMaskImage: DOME_FADE,
//         }}
//       />

//       {/* Soft top-light so the dome doesn't read flat */}
//       <span
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 rounded-full"
//         style={{
//           background:
//             "radial-gradient(120% 80% at 50% -10%, rgba(255,255,255,0.3) 0%, transparent 58%)",
//           maskImage: DOME_FADE,
//           WebkitMaskImage: DOME_FADE,
//         }}
//       />

//       {/* Invisible start marker. The actual logo is rendered once, outside the
//           clipped rotary canvas, so it can physically travel into the section below. */}
//       <div
//         ref={logoAnchorRef}
//         aria-hidden="true"
//         className="pointer-events-none invisible absolute left-1/2 top-[15%] z-30 -translate-x-1/2"
//       >
//         <CoreLogo />
//       </div>

//       {/* Two endless capsule lanes. Row 1 = left → right, row 2 = right → left.
//           The mask also creates a soft transparent pocket exactly behind the logo. */}
//       <div
//         className="absolute inset-x-0 top-[18%] z-10 hidden flex-col gap-2 overflow-hidden md:flex"
//         style={{
//           maskImage:
//             "linear-gradient(to right, transparent 0%, #000 11%, #000 36%, transparent 46%, transparent 54%, #000 64%, #000 89%, transparent 100%)",
//           WebkitMaskImage:
//             "linear-gradient(to right, transparent 0%, #000 11%, #000 36%, transparent 46%, transparent 54%, #000 64%, #000 89%, transparent 100%)",
//         }}
//       >
//         {CORE_CHIPS.map((row, rowIndex) => {
//           const repeated = [...row, ...row, ...row];
//           const direction = rowIndex === 0 ? "vs-core-capsules-ltr" : "vs-core-capsules-rtl";
//           const duration = rowIndex === 0 ? 17 : 20;

//           return (
//             <div key={rowIndex} className="w-full overflow-hidden whitespace-nowrap">
//               <div
//                 className="vs-core-marquee-track vs-anim flex w-max will-change-transform"
//                 style={{ animation: `${direction} ${duration}s linear infinite` }}
//               >
//                 {[0, 1].map((copyIndex) => (
//                   <div
//                     key={copyIndex}
//                     aria-hidden={copyIndex === 1 ? "true" : undefined}
//                     className="flex shrink-0 items-center gap-2 pr-2"
//                   >
//                     {repeated.map((chip, chipIndex) => (
//                       <span
//                         key={`${copyIndex}-${chip}-${chipIndex}`}
//                         className="rounded-[8px] px-3 py-1.5 text-[clamp(0.6rem,0.86vw,0.8rem)] font-semibold leading-none text-white"
//                         style={{
//                           backgroundColor: "rgba(255,255,255,0.16)",
//                           boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.14)",
//                           opacity: chipIndex % row.length === 1 ? 1 : 0.82,
//                         }}
//                       >
//                         {chip}
//                       </span>
//                     ))}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*                              ROTARY DIAGRAM                                */
// /* -------------------------------------------------------------------------- */
// /*
//    Ring sizes: eco 100% / product 78% / channels 56% / core 34%.
//    Pulse box == ring 4 ka diameter (100%), isliye scale(1) BILKUL outermost
//    rim par baithta hai aur har pulse wahin se janm leti hai.
// */

// function RotaryPlatformDiagram({ logoAnchorRef }) {
//   const { channel } = useContext(RotaryCtx);
//   const theme = getChannelTheme(channel);

//   return (
//     <div
//       className="
//         relative
//         mx-auto
//         mt-28
//         w-full
//         max-w-[1080px]
//         aspect-[2/1]
//         [clip-path:polygon(-40%_-60%,140%_-60%,140%_100%,-40%_100%)]
//         sm:mt-32
//       "
//     >
//       {/* Ambient glow under the dome, tinted by the selected channel */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute left-1/2 bottom-[4%] h-[40%] w-[40%] -translate-x-1/2 rounded-full blur-3xl transition-colors duration-500"
//         style={{ background: `radial-gradient(circle, ${theme.glow} 0%, transparent 72%)` }}
//       />

//       {/* ============================================================= */}
//       {/*        RING 4 — TARGET SECTORS SERVED                         */}
//       {/* ============================================================= */}

//       <RotaryLayer
//         ring="eco"
//         autoSpeed={-2.4}
//         className="absolute left-1/2 bottom-0 z-10 w-[100%] aspect-square"
//         spin={
//           <PieSectors
//             visibleCount={5}
//             baseFill={theme.ring4Base}
//             lift={12}
//             hoverFill={theme.ring4Hover}
//             lineColor={theme.line}
//             borderColor={theme.borderSoft}
//             selectedShadowColor={theme.shadowSoft}
//             hoverShadowColor={theme.shadowSoft}
//             restShadowColor={theme.shadowRest}
//             discShadowColor={theme.shadowRest}
//           />
//         }
//       >
//         <EcoIcons />
//       </RotaryLayer>

//       {/* ============================================================= */}
//       {/*   RING 3 — PRODUCT PIE (10 sectors, hover = exploded lift)    */}
//       {/* ============================================================= */}

//       <RotaryLayer
//         ring="product"
//         autoSpeed={3.4}
//         className="absolute left-1/2 bottom-0 z-20 w-[78%] aspect-square"
//         spin={
//           <PieSectors
//             visibleCount={5}
//             baseFill={theme.ring3Base}
//             lift={14}
//             hoverFill={theme.ring3Hover}
//             lineColor={theme.line}
//             borderColor={theme.borderSoft}
//             selectedShadowColor={theme.shadowSoft}
//             hoverShadowColor={theme.shadowSoft}
//             restShadowColor={theme.shadowRest}
//             discShadowColor={theme.shadowRest}
//           />
//         }
//       >
//         <ProductIcons />
//       </RotaryLayer>

//       {/* ============================================================= */}
//       {/*   RING 2 — CHANNELS (rotary DRIVER + clickable selection)     */}
//       {/* ============================================================= */}

//       <RotaryLayer
//         ring="op"
//         className="absolute left-1/2 bottom-0 z-30 w-[56%] aspect-square"
//         spin={<ChannelPieSectors />}
//       >
//         {/* Halo arc that hugs the dome */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute left-1/2 top-1/2 aspect-[2/1] w-[62%] -translate-x-1/2 -translate-y-full rounded-t-full border border-b-0"
//           style={{ borderColor: theme.borderStrong }}
//         />
//         <ChannelIcons />
//       </RotaryLayer>

//       {/* ============================================================= */}
//       {/*        RING 1 — CORE DOME (logo + capsules, static)           */}
//       {/* ============================================================= */}

//       <LayerMotion className="pointer-events-none absolute left-1/2 bottom-0 z-40 w-[34%] aspect-square -translate-x-1/2 translate-y-1/2">
//         <CoreDome logoAnchorRef={logoAnchorRef} />
//       </LayerMotion>
//     </div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*        FOUNDATION BAND — the dome bleeding into a full-width dark slab      */
// /* -------------------------------------------------------------------------- */

// const FOUNDATION_CARDS = [
//   {
//     icon: Users,
//     title: "One customer record",
//     copy: "Every message, order, payment and ticket resolves back to the same person — across all channels.",
//   },
//   {
//     icon: ShieldCheck,
//     title: "Official Meta rails",
//     copy: "Verified APIs, priority template approvals and number migration handled end to end.",
//   },
//   {
//     icon: Bot,
//     title: "Agents that act",
//     copy: "Qualify a lead, book a slot, take the payment, then hand to a human with the full thread.",
//   },
//   {
//     icon: Landmark,
//     title: "Runs at state scale",
//     copy: "The same stack behind government helplines through festival-season peak load.",
//   },
// ];

// function PlatformFoundation({ logoTargetRef }) {
//   return (
//     <section
//       className="relative overflow-hidden"
//       style={{
//         background: `linear-gradient(180deg, ${VS.seam} 0%, ${VS.deep} 38%, ${VS.ink} 100%)`,
//       }}
//     >
//       {/* faint grid, same language as the hero */}
//       <span
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 opacity-[0.13]"
//         style={{
//           backgroundImage:
//             "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
//           backgroundSize: "52px 52px",
//           maskImage:
//             "radial-gradient(ellipse 70% 90% at 50% 0%, black 20%, transparent 100%)",
//           WebkitMaskImage:
//             "radial-gradient(ellipse 70% 90% at 50% 0%, black 20%, transparent 100%)",
//         }}
//       />
//       <span
//         aria-hidden="true"
//         className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#2E9BF0]/25 blur-3xl"
//       />
//       <span
//         aria-hidden="true"
//         className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#10b957]/15 blur-3xl"
//       />

//       <div className={`${SHELL} relative pb-14 pt-12 text-center sm:pb-16 sm:pt-16`}>
//         {/* Invisible landing marker for the single travelling logo. It keeps the
//             exact final spacing without rendering a second visible logo. */}
//         <span
//           ref={logoTargetRef}
//           aria-hidden="true"
//           className="invisible mx-auto mb-6 flex w-fit items-center justify-center"
//         >
//           <CoreLogo className="h-auto w-[76px] object-contain sm:w-[92px]" />
//         </span>

//         <Reveal>
//           <h2 className="ps-section-heading mt-0! mb-3! mx-auto max-w-[840px] text-[clamp(1.6rem,3.4vw,2.75rem)] font-extrabold leading-[1.12] tracking-tight text-white!">
//             Built on the Vertex Graph
//           </h2>

//           <p className="!mx-auto !mb-7 max-w-[660px] text-[1rem] font-normal leading-[1.7] text-white/70 sm:text-[1.06rem]">
//             A live model of your business, assembled from your conversations,
//             your orders and your systems — so every channel answers with the
//             same context.
//           </p>

//           <Link
//             to="/contact"
//             className="inline-flex items-center justify-center gap-2 rounded-full! border border-white/40 bg-white/5 px-6 py-3 text-[0.92rem] font-semibold !text-white no-underline! backdrop-blur transition-all duration-300 hover:border-white/70 hover:bg-white/12"
//           >
//             See how it works
//             <ArrowRight size={16} strokeWidth={2.4} />
//           </Link>
//         </Reveal>

//         <div className="mt-12 grid grid-cols-1 gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
//           {FOUNDATION_CARDS.map(({ icon: Icon, title, copy }, index) => (
//             <Reveal key={title} delay={index * 0.07} className="h-full">
//               <div className="flex h-full flex-col rounded-[18px] bg-white p-5 shadow-[0_18px_44px_rgba(4,26,58,0.28)]">
//                 <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#EAF3FF] text-[#0B4EA2]">
//                   <Icon size={20} strokeWidth={2.1} />
//                 </span>
//                 <span className="mt-4 block text-[1rem] font-extrabold tracking-tight text-[#071B4D]">
//                   {title}
//                 </span>
//                 <span className="mt-2 block text-[0.86rem] font-normal leading-[1.65] text-[#5B667A]">
//                   {copy}
//                 </span>
//               </div>
//             </Reveal>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*   TRAVELLING BRAND MARK — one logo, two measured anchors, scroll-linked     */
// /* -------------------------------------------------------------------------- */

// function TravellingVertexLogo({ journeyRef, startRef, endRef }) {
//   const [geometry, setGeometry] = useState(null);

//   const { scrollYProgress } = useScroll({
//     target: journeyRef,
//     offset: ["start 85%", "end 15%"],
//   });

//   /* A light spring removes wheel/trackpad stepping without disconnecting the
//      motion from scroll. Going upward automatically reverses the exact path. */
//   const smoothProgress = useSpring(scrollYProgress, {
//     stiffness: 170,
//     damping: 30,
//     mass: 0.22,
//   });

//   useEffect(() => {
//     const measure = () => {
//       const journey = journeyRef.current;
//       const start = startRef.current;
//       const end = endRef.current;
//       if (!journey || !start || !end) return;

//       const journeyRect = journey.getBoundingClientRect();
//       const startRect = start.getBoundingClientRect();
//       const endRect = end.getBoundingClientRect();

//       if (!startRect.width || !endRect.width) return;

//       setGeometry({
//         left: startRect.left - journeyRect.left,
//         top: startRect.top - journeyRect.top,
//         width: startRect.width,
//         dx: endRect.left - startRect.left,
//         dy: endRect.top - startRect.top,
//         endScale: endRect.width / startRect.width,
//       });
//     };

//     measure();

//     const observer = new ResizeObserver(measure);
//     if (journeyRef.current) observer.observe(journeyRef.current);
//     if (startRef.current) observer.observe(startRef.current);
//     if (endRef.current) observer.observe(endRef.current);
//     window.addEventListener("resize", measure);

//     return () => {
//       observer.disconnect();
//       window.removeEventListener("resize", measure);
//     };
//   }, [journeyRef, startRef, endRef]);

//   const dx = geometry?.dx ?? 0;
//   const dy = geometry?.dy ?? 0;
//   const endScale = geometry?.endScale ?? 1;

//   /* Hold in the innermost circle first, travel through the seam, then settle
//      exactly on the centered Vertex Suite landing marker. */
//   const x = useTransform(smoothProgress, [0, 0.33, 0.62, 1], [0, 0, dx, dx]);
//   const y = useTransform(smoothProgress, [0, 0.33, 0.62, 1], [0, 0, dy, dy]);
//   const scale = useTransform(
//     smoothProgress,
//     [0, 0.33, 0.62, 1],
//     [1, 1, endScale, endScale]
//   );

//   if (!geometry) return null;

//   return (
//     <motion.div
//       aria-hidden="true"
//       className="pointer-events-none absolute z-[70]"
//       style={{
//         left: geometry.left,
//         top: geometry.top,
//         width: geometry.width,
//         x,
//         y,
//         scale,
//         transformOrigin: "top left",
//         willChange: "transform",
//       }}
//     >
//       <CoreLogo className="block h-auto w-full object-contain drop-shadow-[0_12px_22px_rgba(4,31,78,0.22)]" />
//     </motion.div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*                              PLATFORM SECTION                              */
// /* -------------------------------------------------------------------------- */

// function PlatformSection() {
//   const journeyRef = useRef(null);
//   const logoStartRef = useRef(null);
//   const logoTargetRef = useRef(null);

//   return (
//     <div ref={journeyRef} className="relative isolate">
//       <section className="relative overflow-hidden bg-white pb-0 pt-16 sm:pt-24 lg:pt-28">
//         <div className={`${SHELL} relative`}>
//           {/* ============================================================= */}
//           {/*                               TITLE                          */}
//           {/* ============================================================= */}

//           <Reveal onMount>
//             <div className="mx-auto max-w-[950px] text-center">
//               <h2 className="ps-section-heading -mt-16 mx-auto max-w-none whitespace-nowrap text-center text-[clamp(1.65rem,4.4vw,4.2rem)] font-extrabold leading-[1.1] tracking-normal text-[#111827] max-md:whitespace-normal">
//                 Meet the{" "}
//                 <span
//                   className="ps-section-heading !text-[#10b957]"
//                   style={{ color: "#10b957" }}
//                 >
//                   platform
//                 </span>{" "}
//                 keeping every conversation moving
//               </h2>
//             </div>
//           </Reveal>

//           {/* ============================================================= */}
//           {/*   DIAGRAM — rotary dials + looping icons + channel selection  */}
//           {/* ============================================================= */}

//           <Reveal onMount delay={0.15}>
//             <RotaryProvider>
//               <RotaryPlatformDiagram logoAnchorRef={logoStartRef} />
//             </RotaryProvider>
//           </Reveal>
//         </div>
//       </section>

//       {/* The dome continues straight into this slab — same colour at the seam */}
//       <PlatformFoundation logoTargetRef={logoTargetRef} />

//       {/* Single visual logo: source → target on scroll, target → source on scroll-up. */}
//       <TravellingVertexLogo
//         journeyRef={journeyRef}
//         startRef={logoStartRef}
//         endRef={logoTargetRef}
//       />
//     </div>
//   );
// }

// /* Rotating headline words for the leadership block. */
// const LEADER_WORDS = [
//   "Real-World Solutions",
//   "Successful Ventures",
//   "Meaningful Innovation",
//   "Lasting Impact",
//   "Sustainable Growth",
// ];

// function RotatingWords() {
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const timer = window.setInterval(() => {
//       setIndex((current) => (current + 1) % LEADER_WORDS.length);
//     }, 2400);
//     return () => window.clearInterval(timer);
//   }, []);

//   return (
//     <span className="ps-section-heading relative block h-[1.35em] overflow-hidden">
//       <AnimatePresence mode="wait">
//         <motion.span
//           key={index}
//           initial={{ y: "100%", opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           exit={{ y: "-100%", opacity: 0 }}
//           transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
//           className="absolute inset-x-0 block text-[#10b957]"
//         >
//           {LEADER_WORDS[index]}
//         </motion.span>
//       </AnimatePresence>
//     </span>
//   );
// }

// /* Founders — replace names/links before go-live. */
// const founders = [
//   {
//     name: "Sazal Malhotra", // TODO: real name
//     role: "Founder & Director",
//     bio: "Leads technology strategy, platform architecture, AI and product development.",
//     linkedin: "https://www.linkedin.com/", // TODO
//     image: "/assets/images/Sazal Malhotra.webp",
//   },
//   {
//     name: "Shailendra Anand", // TODO: real name
//     role: "Founder & Director",
//     bio: "Leads marketing strategy, brand growth, partnerships and market expansion.",
//     linkedin: "https://www.linkedin.com/", // TODO
//     image: "/assets/images/anand sir.webp",
//   },
// ];

// /* ── Page ──────────────────────────────────────────────────────── */
// function ImpactSection() {
//   return (
//     <section className="flex min-h-screen items-center border-y border-[#E8EDF6] bg-white">
//       <div className={`${SHELL} w-full py-12 sm:py-16`}>
//         <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
//           {/* Photo collage - staggered 2x2 like the reference */}
//           <Reveal direction="left">
//             <div className="grid grid-cols-2 grid-rows-2 gap-4">
//               <AboutPhoto
//                 src="/assets/images/about1.webp"
//                 alt="Team working with a client"
//                 className="aspect-[16/9]"
//               />
//               <AboutPhoto
//                 src="/assets/images/about2.webp"
//                 alt="Support specialist on a call"
//                 className="aspect-[16/9]"
//               />
//               <AboutPhoto
//                 src="/assets/images/about3.webp"
//                 alt="Customer chatting with a business"
//                 className="aspect-[16/9]"
//               />
//               <AboutPhoto
//                 src="/assets/images/about4.webp"
//                 alt="Dashboard in use"
//                 className="aspect-[16/9]"
//               />
//             </div>
//           </Reveal>

//           {/* Copy + mini features + CTA */}
//           <Reveal direction="right">
//             <span className="mb-2 block text-[0.7rem] font-bold uppercase tracking-[0.12em] text-green-600">
//               What We're Building
//             </span>
//             <h2 className="ps-section-heading mt-3! mb-4! text-[clamp(1.65rem,4.4vw,4.2rem)] font-extrabold leading-[1.1] tracking-normal text-[#111827]">
//               Technology Without{" "}
//               <span className="ps-section-heading text-[#10b957]">Industry Boundaries</span>
//             </h2>
//             <p className="!mb-6 text-[0.96rem] font-normal leading-[1.75] text-[#46536B]">
//               Our technology extends from conversational platforms and AI
//               automation to complete digital ecosystems built around real
//               business and industry needs.
//             </p>

//             <Link
//               to="/contact"
//               className="inline-flex items-center justify-center gap-2 rounded-[10px]! border-2 border-green-600 bg-green-600 px-6 py-2.5 text-[0.9rem] font-semibold !text-white no-underline! transition-all duration-300 hover:opacity-90"
//             >
//               Contact us
//               <ArrowRight size={16} strokeWidth={2.4} />
//             </Link>
//           </Reveal>
//         </div>

//         {/* Stats - one block per number */}
//         <Reveal>
//           <div className="mt-20 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
//             {[
//               { icon: Send, value: "100M+", label: "Messages Delivered" },
//               { icon: ShieldCheck, value: "99.9%", label: "Platform Uptime" },
//               { icon: Users, value: "500+", label: "Businesses Trust Us" },
//               { icon: Headphones, value: "24x7", label: "Priority Support" },
//             ].map(({ icon: Icon, value, label }) => (
//               <div
//                 key={label}
//                 className="flex flex-col items-center justify-center gap-2.5 rounded-[16px] border border-[#BDEFD0] bg-white px-3 py-5 text-center shadow-[0_10px_28px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(16,185,87,0.12)] sm:flex-row sm:justify-center sm:gap-3.5 sm:text-left"
//               >
//                 <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAFBF1] text-green-600 ring-4 ring-[#F3FCF7] sm:h-12 sm:w-12">
//                   <Icon size={19} strokeWidth={2} />
//                 </span>
//                 <span className="min-w-0">
//                   <span className="block text-[1.25rem] font-extrabold leading-none tracking-tight text-[#071B4D] sm:text-[1.4rem]">
//                     {value}
//                   </span>
//                   <span className="mt-1 block whitespace-nowrap text-[0.72rem] font-semibold text-[#5B667A] sm:text-[0.8rem]">
//                     {label}
//                   </span>
//                 </span>
//               </div>
//             ))}
//           </div>
//         </Reveal>
//       </div>
//     </section>
//   );
// }

// export default function AboutUs() {
//   const [reviewsPaused, setReviewsPaused] = useState(false);
//   const [achIndex, setAchIndex] = useState(0);

//   /* Recognition showcase auto-advances every 4.2s. */
//   useEffect(() => {
//     const timer = window.setInterval(() => {
//       setAchIndex((current) => (current + 1) % achievements.length);
//     }, 4200);
//     return () => window.clearInterval(timer);
//   }, []);
//   return (
//     <main className="about-page min-h-screen overflow-hidden bg-white">
//       <style>{ABOUT_CSS}</style>

//       {/* ── HERO — green band, pulsing center, orbiting platforms ── */}
//       <section className="relative flex min-h-[calc(100vh-88px)] items-center overflow-hidden bg-[#EAFBF1] py-10 sm:py-14">
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0"
//           style={{
//             backgroundImage:
//               "linear-gradient(to right, rgba(16,185,87,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,87,0.14) 1px, transparent 1px)",
//             backgroundSize: "56px 56px",
//             maskImage:
//               "radial-gradient(ellipse 80% 110% at 50% 30%, black 40%, transparent 100%)",
//             WebkitMaskImage:
//               "radial-gradient(ellipse 80% 110% at 50% 30%, black 40%, transparent 100%)",
//           }}
//         />
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute left-1/2 top-10 h-[420px] w-[720px] max-w-full -translate-x-1/2 rounded-full bg-[#10b957]/[0.12] blur-3xl"
//         />

//         <div className={`${SHELL} relative grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14`}>
//           <div className="text-left lg:-translate-x-6 xl:-translate-x-10">
//             <Reveal onMount delay={0.04}>
//               <div className="-mt-28 mb-8 inline-flex items-center gap-2 rounded-full border border-[#10b957]/25 bg-white/80 px-4 py-2 text-[0.76rem] font-extrabold uppercase tracking-[0.18em] text-[#10b957] shadow-[0_12px_28px_rgba(16,185,87,0.12)] backdrop-blur">
//                 About Vertex Suite
//               </div>
//             </Reveal>

//             <Reveal onMount delay={0.08}>
//               <h1 className="mt-0! mb-0! max-w-[690px] text-left text-[clamp(2.05rem,5.2vw,3rem)]! font-extrabold! leading-[1.05]! tracking-normal! text-[#292929]!">
//                 Who <span className="text-[#10b957]">We Are</span>
//               </h1>
//             </Reveal>

//             <Reveal onMount delay={0.18}>
//               <p className="!mb-0 mt-4 max-w-[690px] !text-[1.12rem] font-normal leading-[1.65] text-[#5B667A] xl:!text-[1.2rem] max-md:!text-[1rem] max-md:leading-[1.6]">
//                 Building the connected layer between conversations, commerce and
//                 business operations.
//                 <span className="mt-3 block">
//                   <span className="font-bold text-[#0052CC]">Vertex Suite</span> brings{" "}
//                   <span className="font-semibold text-[#0052CC]">SaaS</span>,{" "}
//                   <span className="font-semibold text-[#0052CC]">CPaaS</span>,{" "}
//                   <span className="font-semibold text-[#0052CC]">AI</span>,{" "}
//                   <span className="font-semibold text-[#0052CC]">automation</span>{" "}
//                   and{" "}
//                   <span className="font-semibold text-[#10b957]">
//                     conversational commerce
//                   </span>{" "}
//                   together to build connected platforms, digital services and
//                   business solutions.
//                 </span>
//               </p>
//             </Reveal>

//             <Reveal onMount delay={0.22}>
//               <div className="mt-5 flex flex-wrap items-center justify-start gap-2">
//                 {[
//                   { icon: Cloud, label: "SaaS" },
//                   { icon: Share2, label: "CPaaS" },
//                   { icon: Sparkles, label: "AI" },
//                   { icon: Settings, label: "Automation" },
//                   { icon: MessageSquareText, label: "Conversational Commerce" },
//                 ].map(({ icon: Icon, label }) => (
//                   <span
//                     key={label}
//                     className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[0.78rem] font-semibold text-[#46536B] shadow-[0_2px_6px_rgba(15,23,42,0.05)]"
//                   >
//                     <Icon size={13} strokeWidth={2.2} className="text-green-600" />
//                     {label}
//                   </span>
//                 ))}
//               </div>
//             </Reveal>

//             <Reveal onMount delay={0.24}>
//               <div className="mt-6 inline-flex items-center gap-2 text-[0.86rem] font-semibold text-green-600">
//                 <Building2 size={15} strokeWidth={2.2} className="text-green-600" />
//                 A platform by Atmik Bharat Industries Pvt. Ltd.
//               </div>
//             </Reveal>

//             <Reveal onMount delay={0.26}>
//               <div className="mt-14 flex flex-wrap items-center justify-start gap-3">
//                 <Link
//                   to="/contact"
//                   className="inline-flex items-center justify-center gap-2 rounded-[10px]! border-2 border-green-600 bg-green-600 px-6 py-2.5 text-[0.9rem] font-semibold !text-white no-underline! transition-all duration-300 hover:opacity-90"
//                 >
//                   Talk to our team
//                   <ArrowRight size={16} strokeWidth={2.4} />
//                 </Link>
//                 <Link
//                   to="/pricing"
//                   className="inline-flex items-center justify-center gap-2 rounded-[10px] border-2 border-green-600 bg-white px-6 py-2.5 text-[0.9rem] font-semibold text-green-600 no-underline! transition-all duration-300 hover:bg-[#EAFBF1]"
//                 >
//                   See pricing
//                 </Link>
//               </div>
//             </Reveal>
//           </div>

//           <Reveal onMount delay={0.16} direction="right">
//             <div className="relative overflow-hidden rounded-[22px] lg:scale-[1.08] xl:scale-[1.12]">
//               <img
//                 src="/assets/images/aboutus.webp"
//                 alt="Vertex Suite team and platform"
//                 className="h-full min-h-[340px] w-full object-cover sm:min-h-[460px]"
//                 loading="eager"
//               />
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       <ImpactSection />

//       {/* ── LEADERSHIP + VISION & MISSION ─────────────────────────── */}
//       <section className="flex min-h-[85vh] items-center bg-[#FAFCFF]">
//         <div className={`${SHELL} w-full pt-12 sm:pt-16`}>
//           <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
//             {/* LEFT — animated headline + founders */}
//             <Reveal direction="left">
//               <h2 className="ps-section-heading mt-0! mb-0! text-[clamp(1.65rem,4.4vw,4.2rem)] font-extrabold leading-[1.1] tracking-normal text-[#111827]">
//                 Leadership that truns ideas into
//                 <RotatingWords />
//               </h2>

//               {/* Founders */}
//               <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 {founders.map(({ name, role, bio, linkedin, image }) => (
//                   <div
//                     key={role}
//                     className="group flex h-full flex-col rounded-[18px] border border-[#E2E8F3] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-green-600/30 hover:shadow-[0_18px_40px_rgba(16,185,87,0.12)]"
//                   >
//                     <div className="flex items-center gap-3.5">
//                       <FounderAvatar src={image} name={name} />
//                       <span className="min-w-0">
//                         <span className="block text-[1.02rem] font-extrabold leading-[1.3] tracking-tight text-[#071B4D]">
//                           {name}
//                         </span>
//                         <span className="mt-0.5 block text-[0.76rem] font-bold uppercase tracking-[0.06em] text-green-600">
//                           {role}
//                         </span>
//                       </span>
//                     </div>
//                     <span className="mt-3.5 block text-[0.86rem] font-normal leading-[1.65] text-[#5B667A]">
//                       {bio}
//                     </span>
//                     <a
//                       href={linkedin}
//                       target="_blank"
//                       rel="noreferrer"
//                       aria-label={`${name} on LinkedIn`}
//                       className="mt-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E8F3] bg-white text-[#0A66C2] no-underline! transition-all duration-200 hover:border-[#0A66C2]/40 hover:bg-[#EAF3FF]"
//                     >
//                       <FaLinkedinIn size={14} />
//                     </a>
//                   </div>
//                 ))}
//               </div>
//             </Reveal>

//             {/* RIGHT — vision on top, mission below */}
//             <div className="flex flex-col gap-4">
//               <Reveal direction="right" className="h-full">
//                 <div className="relative flex h-full flex-col overflow-hidden rounded-[20px] bg-[#071B4D] p-6 shadow-[0_18px_44px_rgba(7,27,77,0.3)] sm:p-7">
//                   <span
//                     aria-hidden="true"
//                     className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#10b957]/20 blur-3xl"
//                   />
//                   <span
//                     aria-hidden="true"
//                     className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full border border-white/10"
//                   />
//                   <span className="relative flex items-center gap-3">
//                     <span className="inline-flex h-10 w-10 items-center justify-center rounded-[11px] bg-white/10 text-[#7CF0B4]">
//                       <Eye size={19} strokeWidth={2.1} />
//                     </span>
//                     <span className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[#7CF0B4]">
//                       Our vision
//                     </span>
//                   </span>
//                   <span className="relative mt-3 block text-[clamp(1.1rem,1.7vw,1.35rem)] font-extrabold leading-[1.4] tracking-tight text-white">
//                     Every business in India — from a kirana store to a state
//                     department — running on conversations, not call centres.
//                   </span>
//                   <span className="relative mt-3 block text-[0.88rem] font-normal leading-[1.7] text-white/60">
//                     The next billion customers will not download your app. They
//                     will message you. We are building the rails for that world.
//                   </span>
//                 </div>
//               </Reveal>

//               <Reveal direction="right" delay={0.12} className="h-full">
//                 <div className="relative flex h-full flex-col overflow-hidden rounded-[20px] bg-gradient-to-br from-[#10b957] to-[#047857] p-6 shadow-[0_18px_44px_rgba(16,185,87,0.3)] sm:p-7">
//                   <span
//                     aria-hidden="true"
//                     className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/15 blur-3xl"
//                   />
//                   <span
//                     aria-hidden="true"
//                     className="pointer-events-none absolute -bottom-12 -right-12 h-44 w-44 rounded-full border border-white/15"
//                   />
//                   <span className="relative flex items-center gap-3">
//                     <span className="inline-flex h-10 w-10 items-center justify-center rounded-[11px] bg-white/15 text-white">
//                       <Target size={19} strokeWidth={2.1} />
//                     </span>
//                     <span className="text-[0.7rem] font-bold uppercase tracking-[0.12em] text-white/75">
//                       Our mission
//                     </span>
//                   </span>
//                   <span className="relative mt-3 block text-[clamp(1.1rem,1.7vw,1.35rem)] font-extrabold leading-[1.4] tracking-tight text-white">
//                     Make enterprise-grade messaging — APIs, AI agents and payments
//                     — usable by any team, in days not quarters.
//                   </span>
//                   <span className="relative mt-3 block text-[0.88rem] font-normal leading-[1.7] text-white/75">
//                     Honest pricing, India-hosted data, and a named human who
//                     answers — that is the whole operating philosophy.
//                   </span>
//                 </div>
//               </Reveal>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ── WHY VERTEX SUITE — bento mosaic ───────────────────────── */}
//       <section className="flex min-h-screen items-center bg-white">
//         <div className={`${SHELL} w-full -translate-y-8 py-12 sm:py-16`}>
//           <Reveal>
//             <div className="mx-auto max-w-[720px] text-center">
//               <h2 className="ps-section-heading mt-0! mb-3! mx-auto max-w-none whitespace-nowrap text-center text-[clamp(1.65rem,4.4vw,4.2rem)] font-extrabold leading-[1.1] tracking-normal text-[#111827] max-md:whitespace-normal">
//                 Why teams pick <span className="ps-section-heading text-[#10b957]">Vertex Suite</span>
//               </h2>
//             </div>
//           </Reveal>

//           <Reveal>
//             <div className="mt-20">
//               <WhyExpandable />
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       <ProblemSolutionFlow />

//       <PlatformSection />

//       {/* ── ACHIEVEMENTS — auto-scrolling logo carousel ───────────── */}
//       <section className="flex min-h-screen items-center bg-white">
//         <div className={`${SHELL} w-full py-12 sm:py-16`}>
//           <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
//             {/* LEFT — showcase card: one recognition at a time, dots on the
//                 overlay like the reference; auto-advances every 4.2s */}
//             <Reveal direction="left">
//               <div className="relative h-[400px] overflow-hidden rounded-[22px] shadow-[0_20px_50px_rgba(7,27,77,0.18)] sm:h-[440px]">
//                 {/* Backdrop */}
//                 <div className="absolute inset-0 bg-gradient-to-br from-[#071B4D] via-[#0A2B5E] to-[#047857]" />
//                 <div
//                   aria-hidden="true"
//                   className="pointer-events-none absolute inset-0 opacity-[0.14]"
//                   style={{
//                     backgroundImage:
//                       "linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)",
//                     backgroundSize: "44px 44px",
//                   }}
//                 />
//                 <span
//                   aria-hidden="true"
//                   className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-[#10b957]/30 blur-3xl"
//                 />
//                 <span
//                   aria-hidden="true"
//                   className="pointer-events-none absolute -left-8 bottom-24 rotate-[-12deg] text-white/[0.06]"
//                 >
//                   <Award size={200} strokeWidth={1.4} />
//                 </span>

//                 {/* Centre visual — logo tile with pulsing ring */}
//                 <div className="absolute left-1/2 top-[28%] -translate-x-1/2 -translate-y-1/2">
//                   <AnimatePresence mode="wait">
//                     <motion.span
//                       key={achIndex}
//                       initial={{ opacity: 0, scale: 0.9 }}
//                       animate={{ opacity: 1, scale: 1 }}
//                       exit={{ opacity: 0, scale: 0.9 }}
//                       transition={{ duration: 0.3, ease: "easeOut" }}
//                       className="relative flex h-[132px] w-[132px] items-center justify-center rounded-full bg-white p-4 shadow-[0_18px_44px_rgba(0,0,0,0.3)]"
//                     >
//                       <AchievementLogo
//                         logo={achievements[achIndex].logo}
//                         fallbackLogo={achievements[achIndex].fallbackLogo}
//                         title={achievements[achIndex].title}
//                         className="max-h-[92px] max-w-[104px]"
//                       />
//                     </motion.span>
//                   </AnimatePresence>
//                 </div>

//                 {/* Active client card */}
//                 <div className="absolute inset-x-5 bottom-7 rounded-[16px] bg-white px-6 py-5 shadow-[0_14px_36px_rgba(0,0,0,0.22)]">
//                   <AnimatePresence mode="wait">
//                     <motion.div
//                       key={`client-card-${achIndex}`}
//                       initial={{ opacity: 0, y: 10 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: -10 }}
//                       transition={{ duration: 0.28, ease: "easeOut" }}
//                       className="flex items-center gap-4"
//                     >
//                       <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-[#E2E8F3] bg-[#FAFCFF] p-1.5">
//                         <AchievementLogo
//                           logo={achievements[achIndex].logo}
//                           fallbackLogo={achievements[achIndex].fallbackLogo}
//                           title={achievements[achIndex].title}
//                           className="max-h-[38px] max-w-[38px]"
//                         />
//                       </span>
//                       <span className="min-w-0">
//                         <span className="block truncate text-[0.98rem] font-extrabold leading-[1.25] tracking-tight text-[#071B4D]">
//                           {achievements[achIndex].logoOnly ? "Trusted client" : achievements[achIndex].title}
//                         </span>
//                         <span className="mt-1 block text-[0.8rem] font-medium leading-[1.3] text-[#7283A0]">
//                           {achievements[achIndex].detail}
//                         </span>
//                       </span>
//                     </motion.div>
//                   </AnimatePresence>
//                 </div>

//               </div>
//             </Reveal>

//             {/* RIGHT — content */}
//             <Reveal direction="right">

//               <h2 className="ps-section-heading mt-0! mb-4! text-[clamp(1.65rem,4.4vw,4.2rem)] font-extrabold leading-[1.1] tracking-normal text-[#111827]">
//                 Trust & Recognition
//               </h2>
//               <p className="!mb-5 text-[0.96rem] font-normal leading-[1.75] text-[#46536B]">
//               A technology platform built on credibility, partnerships and institutional confidence.
//               </p>
//               <ul className="!mb-0 !pl-0 list-none">
//                 {[
//                   "0000",
//                   "0000",
//                   "0000",
//                   "0000",
//                 ].map((point) => (
//                   <li key={point} className="mb-3 flex items-start gap-3">
//                     <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAFBF1] text-green-600">
//                       <CheckCircle2 size={13} strokeWidth={2.4} />
//                     </span>
//                     <span className="text-[0.92rem] font-medium leading-[1.6] text-[#46536B]">
//                       {point}
//                     </span>
//                   </li>
//                 ))}
//               </ul>
//             </Reveal>
//           </div>

//           {/* Bottom carousel — all client logos, auto-scroll, hover pauses. */}
//           <div className="relative mt-10 overflow-hidden">
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-white to-transparent sm:w-24"
//             />
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-white to-transparent sm:w-24"
//             />

//             <div
//               className="client-logo-marquee-track flex w-max items-stretch"
//               style={{
//                 animation: "client-logo-marquee-left 30s linear infinite",
//                 willChange: "transform",
//               }}
//             >
//               {[...achievements, ...achievements].map(({ title, logo, fallbackLogo }, index) => (
//                 <div
//                   key={`${title}-${index}`}
//                   className="relative mr-4 flex h-[140px] w-[260px] shrink-0 items-center justify-center overflow-hidden rounded-[16px] border border-[#E2E8F3] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-green-600/25 hover:shadow-[0_18px_38px_rgba(16,185,87,0.1)] sm:w-[290px]"
//                 >
//                   <span
//                     aria-hidden="true"
//                     className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#10b957] to-[#047857]"
//                   />

//                   <span className="relative flex h-full w-full items-center justify-center">
//                     <AchievementLogo
//                       logo={logo}
//                       fallbackLogo={fallbackLogo}
//                       title={title}
//                       className="max-h-[92px] max-w-[230px]"
//                     />
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ── REVIEWS — summary left, marquee columns right (Contact) ── */}
//       <section className="flex min-h-screen items-center border-y border-[#E8EDF6] bg-[#FAFCFF]">
//         <div className={`${SHELL} grid w-full grid-cols-1 items-start gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.35fr)] lg:gap-10`}>
//           {/* LEFT — rating summary */}
//           <Reveal direction="left" className="w-full max-w-full min-w-0 max-md:!transform-none">
//             <div className="w-full max-w-full min-w-0 lg:sticky lg:top-28">
//               <h2 className="ps-section-heading mt-0! mb-3! text-center! lg:text-left! text-[clamp(1.65rem,4.4vw,4.2rem)] font-extrabold leading-[1.1] tracking-normal text-[#111827]">
//                 Every quote is from a team running{" "}
//                 <span className="ps-section-heading text-[#10b957]">production traffic</span>
//               </h2>
//               <div className="relative mt-5 flex min-h-[440px] w-full max-w-full flex-col overflow-hidden rounded-[18px] border border-[#E2E8F3] bg-gradient-to-br from-white to-[#F8FBFF] p-5 shadow-[0_16px_42px_rgba(7,27,77,0.06)] sm:mt-6 sm:min-h-[500px] sm:p-6">
//                 <span aria-hidden="true" className="pointer-events-none absolute inset-0 hidden min-[521px]:block">
//                   {ratingThumbBubbles.map((bubble, index) => (
//                     <span
//                       key={index}
//                       className="absolute flex items-center justify-center rounded-full bg-[#D9F8E5] text-[#10b957] shadow-[inset_0_0_0_1px_rgba(16,185,87,0.22),0_6px_18px_rgba(16,185,87,0.16)]"
//                       style={{
//                         left: bubble.left,
//                         top: bubble.top,
//                         width: bubble.size,
//                         height: bubble.size,
//                         "--bubble-opacity": bubble.opacity,
//                         "--bubble-rise": bubble.rise,
//                         animation: `rating-thumb-float ${bubble.duration} ease-in-out ${bubble.delay} infinite`,
//                       }}
//                     >
//                       <ThumbsUp size={bubble.icon} strokeWidth={2.6} />
//                     </span>
//                   ))}
//                 </span>

//                 <div className="relative flex flex-wrap items-center gap-3 sm:gap-4">
//                   <span className="block text-[2.75rem] font-extrabold leading-none tracking-tight text-[#071B4D] sm:text-[3.25rem]">
//                     {ratingSummary.average}
//                   </span>
//                   <span>
//                     <Stars count={5} />
//                     <span className="mt-1.5 block text-[0.84rem] font-medium text-[#8494AD]">
//                       {ratingSummary.basedOn}
//                     </span>
//                   </span>
//                   <span className="static mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-[#D9F8E5] text-[#10b957] shadow-[inset_0_0_0_1px_rgba(16,185,87,0.22)] min-[521px]:hidden">
//                     <ThumbsUp size={23} strokeWidth={2.6} />
//                   </span>
//                 </div>

//                 <div className="my-4 h-px w-full bg-[#E5EAF3] sm:my-5" />

//                 <div className="flex flex-1 flex-col justify-between gap-5 sm:gap-8">
//                   {ratingCategories.map(({ label, score, icon: Icon }) => (
//                     <div key={label}>
//                       <div className="mb-2 flex items-center justify-between gap-3">
//                         <span className="flex min-w-0 items-center gap-2.5 text-[0.9rem] font-semibold text-[#111827] sm:text-[1rem]">
//                           <Icon size={18} strokeWidth={2.1} className="shrink-0 text-[#64748B]" />
//                           <span className="truncate">{label}</span>
//                         </span>
//                         <span className="shrink-0 text-[0.9rem] font-extrabold tracking-tight text-[#071B4D] sm:text-[1rem]">
//                           {score.toFixed(1)}
//                         </span>
//                       </div>
//                       <span className="relative block h-[6px] w-full rounded-full bg-[#EDF1F8]">
//                         <span
//                           className="block h-full rounded-full bg-[#10b957]"
//                           style={{ width: `${(score / 5) * 100}%` }}
//                         />
//                         <span
//                           className="absolute top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#10b957] text-white shadow-[0_4px_12px_rgba(16,185,87,0.38)]"
//                           style={{ left: `${(score / 5) * 100}%` }}
//                           aria-hidden="true"
//                         >
//                           <ThumbsUp size={13} strokeWidth={2.8} />
//                         </span>
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </Reveal>

//           {/* RIGHT — dual marquee: up/down desktop, left/right rows mobile */}
//           <div
//             className="review-marquee-zone relative mt-6 min-w-0"
//             onMouseEnter={() => setReviewsPaused(true)}
//             onMouseLeave={() => setReviewsPaused(false)}
//           >
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#FAFCFF] to-transparent sm:hidden"
//             />
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#FAFCFF]/90 to-transparent sm:hidden"
//             />
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-10 bg-gradient-to-b from-[#FAFCFF] to-transparent sm:block"
//             />
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden h-8 bg-gradient-to-t from-[#FAFCFF]/90 to-transparent sm:block"
//             />

//             <div className="grid h-[640px] grid-cols-1 grid-rows-[312px_312px] gap-4 sm:h-[520px] sm:grid-cols-2 sm:grid-rows-1 lg:h-[590px]">
//               <ReviewTrack
//                 items={reviewsLeft}
//                 direction="left"
//                 duration={24}
//                 className="sm:hidden"
//                 orientation="horizontal"
//                 paused={reviewsPaused}
//               />
//               <ReviewTrack
//                 items={reviewsRight}
//                 direction="right"
//                 duration={28}
//                 className="sm:hidden"
//                 orientation="horizontal"
//                 paletteOffset={5}
//                 paused={reviewsPaused}
//               />
//               <ReviewTrack
//                 items={reviewsLeft}
//                 direction="up"
//                 duration={24}
//                 className="hidden sm:block"
//                 paused={reviewsPaused}
//               />
//               <ReviewTrack
//                 items={reviewsRight}
//                 direction="down"
//                 duration={28}
//                 className="hidden sm:block pt-10"
//                 paletteOffset={5}
//                 paused={reviewsPaused}
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ── CAREERS — join the team + resume submit ───────────────── */}
//       <section className="bg-white">
//         <div className={`${SHELL} grid grid-cols-1 items-center gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12`}>
//           <Reveal direction="left">
//             <span className="mb-2 block text-[0.7rem] font-bold uppercase tracking-[0.12em] text-green-600">
//               Careers
//             </span>
//             <h2 className="mt-0! mb-4! text-[clamp(1.5rem,2.4vw,1.95rem)]! font-extrabold! leading-[1.25]! tracking-tight! text-[#071B4D]!">
//               Build the rails for a{" "}
//               <span className="text-[#10b957]">billion conversations</span>
//             </h2>
//             <p className="!mb-5 text-[0.96rem] font-normal leading-[1.75] text-[#46536B]">
//               We are a small team shipping real infrastructure — messaging APIs,
//               AI agents and payment flows used by enterprises and government
//               departments every day. If you want your work in production, not in
//               a backlog, talk to us.
//             </p>
//             <ul className="!mb-0 !pl-0 list-none">
//               {[
//                 "Ship to production in your first week",
//                 "Work directly with founders and customers",
//                 "Bhilai / Raipur base with flexible remote days",
//               ].map((point) => (
//                 <li key={point} className="mb-2.5 flex items-start gap-3">
//                   <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAFBF1] text-green-600">
//                     <CheckCircle2 size={13} strokeWidth={2.4} />
//                   </span>
//                   <span className="text-[0.92rem] font-medium leading-[1.6] text-[#46536B]">
//                     {point}
//                   </span>
//                 </li>
//               ))}
//             </ul>
//           </Reveal>

//           <Reveal direction="right">
//             <CareersForm />
//           </Reveal>
//         </div>
//       </section>

//     </main>
//   );
// }
