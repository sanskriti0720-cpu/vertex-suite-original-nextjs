"use client";

/* Resources / Blog landing — same green theme as Contact.jsx.
   Page flow: header + straddling search → filter panel → editorial
   mosaic (bento grid, Ruffleyo-style) → browse-by-category strip →
   Latest (auto-rotating) + Trending → full article grid → newsletter.
   When any filter/search is active the editorial sections collapse
   into a single results grid, so filtering always shows one clear list. */

import { sitePath } from "../../utils/sitePath.js";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "../../components/Reveal";
import Link from "../../components/AppLink";
import MiniCarouselCard from "../../components/MiniCarouselCard";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Clock3,
  FileText,
  Globe2,
  GraduationCap,
  LayoutGrid,
  Newspaper,
  Play,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

/* ── Layout shell — same rhythm as Contact.jsx / the navbar ────── */
const SHELL =
  "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20";

/* ── Taxonomy ──────────────────────────────────────────────────── */
const CATEGORIES = [
  "All",
  "WhatsApp",
  "RCS & SMS",
  "Email",
  "Chatbots & AI",
  "Payments",
  "Product Updates",
  "Government",
];

const TYPES = ["All Types", "Article", "Guide", "Case Study", "News", "Video"];

const LANGUAGES = ["All Languages", "English", "हिन्दी"];

const TYPE_ICONS = {
  Article: FileText,
  Guide: GraduationCap,
  "Case Study": BookOpen,
  News: Newspaper,
  Video: Play,
};

/* ── Posts — replace with CMS/API data when ready ──────────────── */
const posts = [
  {
    id: "whatsapp-api-pricing-2026",
    title: "WhatsApp Business API pricing in 2026, explained without the jargon",
    excerpt:
      "Meta moved from conversation-based to per-message pricing. Here is what actually changes on your invoice, with worked examples for marketing, utility and auth templates.",
    category: "WhatsApp",
    type: "Guide",
    language: "English",
    date: "12 Aug 2026",
    readTime: "8 min",
    author: "Vertex Suite Team",
    image: sitePath("/assets/images/blog/whatsapp-pricing.webp"),
  },
  {
    id: "cm-helpline-case-study",
    title: "How a state CM Helpline handles lakhs of citizen queries on WhatsApp",
    excerpt:
      "Inside the chatbot + human-handoff design that keeps a government helpline responsive through festival-season peaks — without adding call-centre seats.",
    category: "Government",
    type: "Case Study",
    language: "English",
    date: "05 Aug 2026",
    readTime: "6 min",
    author: "Vertex Suite Team",
    image: sitePath("/assets/images/blog/cm-helpline.webp"),
  },
  {
    id: "whatsapp-template-approval-hindi",
    title: "WhatsApp template approval — reject hone ke 7 sabse common kaaran",
    excerpt:
      "Template baar-baar reject ho raha hai? Formatting, variable placement aur category mismatch ke wo 7 kaaran jo 90% rejections ke peeche hote hain.",
    category: "WhatsApp",
    type: "Article",
    language: "हिन्दी",
    date: "29 Jul 2026",
    readTime: "5 min",
    author: "Vertex Suite Team",
    image: sitePath("/assets/images/blog/template-approval.webp"),
  },
  {
    id: "rcs-vs-sms",
    title: "RCS vs SMS in India: when the upgrade is worth paying for",
    excerpt:
      "RCS delivers rich cards and read receipts — but only on supported handsets. A decision framework for splitting traffic between RCS and SMS fallback.",
    category: "RCS & SMS",
    type: "Article",
    language: "English",
    date: "22 Jul 2026",
    readTime: "7 min",
    author: "Vertex Suite Team",
    image: sitePath("/assets/images/blog/rcs-vs-sms.webp"),
  },
  {
    id: "email-deliverability-guide",
    title: "The email deliverability checklist: SPF, DKIM, DMARC and beyond",
    excerpt:
      "Landing in spam despite clean content? Walk through the exact DNS records, warm-up schedule and list-hygiene rules we apply to every new sending domain.",
    category: "Email",
    type: "Guide",
    language: "English",
    date: "15 Jul 2026",
    readTime: "10 min",
    author: "Vertex Suite Team",
    image: sitePath("/assets/images/blog/email-deliverability.webp"),
  },
  {
    id: "chatbot-handoff-design",
    title: "Designing bot-to-human handoff that customers don't hate",
    excerpt:
      "The three signals that should always trigger a human handoff, and how to pass full conversation context so customers never repeat themselves.",
    category: "Chatbots & AI",
    type: "Guide",
    language: "English",
    date: "08 Jul 2026",
    readTime: "6 min",
    author: "Vertex Suite Team",
    image: sitePath("/assets/images/blog/chatbot-handoff.webp"),
  },
  {
    id: "whatsapp-pay-flows-hindi",
    title: "WhatsApp Pay se collections: reminder se payment tak ka poora flow",
    excerpt:
      "EMI aur bill collections ke liye WhatsApp Pay ka end-to-end flow — reminder template, payment link, confirmation aur reconciliation, sab ek thread me.",
    category: "Payments",
    type: "Guide",
    language: "हिन्दी",
    date: "01 Jul 2026",
    readTime: "6 min",
    author: "Vertex Suite Team",
    image: sitePath("/assets/images/blog/whatsapp-pay.webp"),
  },
  {
    id: "product-update-june",
    title: "Product update: campaign scheduler, CTWA insights and API v3.2",
    excerpt:
      "This month's release brings granular campaign scheduling, click-to-WhatsApp ad attribution in the dashboard, and breaking-change notes for API v3.2.",
    category: "Product Updates",
    type: "News",
    language: "English",
    date: "28 Jun 2026",
    readTime: "4 min",
    author: "Vertex Suite Team",
    image: sitePath("/assets/images/blog/product-update.webp"),
  },
  {
    id: "abandoned-cart-case-study",
    title: "A fashion D2C recovered 18% of abandoned carts on WhatsApp",
    excerpt:
      "The exact 3-message sequence, send timings and discount logic behind an abandoned-cart flow that pays for the platform every month.",
    category: "WhatsApp",
    type: "Case Study",
    language: "English",
    date: "20 Jun 2026",
    readTime: "5 min",
    author: "Vertex Suite Team",
    image: sitePath("/assets/images/blog/abandoned-cart.webp"),
  },
  {
    id: "govt-verification-video",
    title: "Watch: WhatsApp-based citizen verification for government departments",
    excerpt:
      "A 12-minute walkthrough of document collection, Aadhaar-based verification and status tracking — built entirely inside a WhatsApp thread.",
    category: "Government",
    type: "Video",
    language: "English",
    date: "12 Jun 2026",
    readTime: "12 min watch",
    author: "Vertex Suite Team",
    image: sitePath("/assets/images/blog/govt-verification.webp"),
  },
  {
    id: "broadcast-quality-rating-hindi",
    title: "Quality rating gir gayi? Broadcast bhejne se pehle ye 5 cheezein check karo",
    excerpt:
      "Messaging limit downgrade se bachne ke liye opt-in hygiene, frequency caps aur content-mix ke wo rules jo hum har account pe enforce karte hain.",
    category: "WhatsApp",
    type: "Article",
    language: "हिन्दी",
    date: "05 Jun 2026",
    readTime: "5 min",
    author: "Vertex Suite Team",
    image: sitePath("/assets/images/blog/quality-rating.webp"),
  },
  {
    id: "email-api-vs-smtp",
    title: "Email API vs SMTP relay: which one your stack actually needs",
    excerpt:
      "Latency, webhooks, template management and failure handling — a side-by-side comparison for teams deciding how transactional email should leave their app.",
    category: "Email",
    type: "Article",
    language: "English",
    date: "28 May 2026",
    readTime: "7 min",
    author: "Vertex Suite Team",
    image: sitePath("/assets/images/blog/email-api.webp"),
  },
];

const PAGE_SIZE = 9;

/* Cover gradients keyed by category — used while images are missing
   and as the fallback if an image 404s. */
const COVER_TINTS = {
  WhatsApp: "linear-gradient(135deg, #dcfce7 0%, #EAFBF1 100%)",
  "RCS & SMS": "linear-gradient(135deg, #EAFBF1 0%, #ede9fe 100%)",
  Email: "linear-gradient(135deg, #fef3c7 0%, #EAFBF1 100%)",
  "Chatbots & AI": "linear-gradient(135deg, #EAFBF1 0%, #ccfbf1 100%)",
  Payments: "linear-gradient(135deg, #EAFBF1 0%, #fce7f3 100%)",
  "Product Updates": "linear-gradient(135deg, #EAFBF1 0%, #dbeafe 100%)",
  Government: "linear-gradient(135deg, #ffedd5 0%, #EAFBF1 100%)",
};

/* One predicate for page filtering and the sheet's live count. */
function filterPosts(list, { query, category, type, language }) {
  const q = query.trim().toLowerCase();

  return list.filter((post) => {
    if (category !== "All" && post.category !== category) return false;
    if (type !== TYPES[0] && post.type !== type) return false;
    if (language !== LANGUAGES[0] && post.language !== language) return false;
    if (
      q &&
      !post.title.toLowerCase().includes(q) &&
      !post.excerpt.toLowerCase().includes(q) &&
      !post.category.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });
}

/* Mobile detection + body scroll lock for the filter sheet. */
function useIsMobile() {
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const update = () => setMobile(mq.matches);

    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return mobile;
}

function useBodyScrollLock(locked) {
  useEffect(() => {
    if (!locked) return undefined;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
}

const initialsOf = (name) =>
  name
    .split(" ")
    .map((word) => word[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

/* ── Small building blocks ─────────────────────────────────────── */

function TypeBadge({ type, dark = false }) {
  const Icon = TYPE_ICONS[type] || FileText;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.06em] ${
        dark
          ? "bg-white/15 text-white backdrop-blur-sm"
          : "bg-white/92 text-[#071B4D] shadow-[0_4px_14px_rgba(15,23,42,0.1)] backdrop-blur-sm"
      }`}
    >
      <Icon size={11} strokeWidth={2.4} className={dark ? "text-[#7CF0B4]" : "text-green-600"} />
      {type}
    </span>
  );
}

function CoverImage({ post, className = "", badgeClassName = "" }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: COVER_TINTS[post.category] || "#EAFBF1" }}
    >
      {!failed && (
        <img
          src={post.image}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      )}
      {failed && (
        <span className="absolute inset-0 flex items-center justify-center text-[2.4rem] font-extrabold tracking-tight text-green-600/30">
          {post.category.slice(0, 1)}
        </span>
      )}
      {post.type === "Video" && (
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-green-600 shadow-[0_10px_28px_rgba(15,23,42,0.25)] transition-transform duration-300 group-hover:scale-110">
            <Play size={18} strokeWidth={2.4} className="ml-0.5 fill-current" />
          </span>
        </span>
      )}
      <span className={`absolute left-3 top-3 ${badgeClassName}`}>
        <TypeBadge type={post.type} />
      </span>
    </div>
  );
}

function PostMeta({ post, dark = false, className = "" }) {
  return (
    <span
      className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.74rem] font-medium ${
        dark ? "text-white/60" : "text-[#8494AD]"
      } ${className}`}
    >
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays size={12} strokeWidth={2.2} />
        {post.date}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock3 size={12} strokeWidth={2.2} />
        {post.readTime}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Globe2 size={12} strokeWidth={2.2} />
        {post.language}
      </span>
    </span>
  );
}

/* ── Mosaic cards (bento) — four visual variants like the reference ── */

const cardShell =
  "group relative mb-4 block break-inside-avoid overflow-hidden rounded-[16px] no-underline! transition-all duration-300 hover:-translate-y-1 max-sm:mb-0 max-sm:h-full";

function MosaicPhotoCard({ post }) {
  return (
    <Link
      to={`/blog/${post.id}`}
      className={`${cardShell} border border-[#E2E8F3] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.04)] hover:border-green-600/30 hover:shadow-[0_18px_40px_rgba(16,185,87,0.12)]`}
    >
      <CoverImage post={post} className="h-[150px] w-full sm:h-[170px]" />
      <div className="p-3.5 sm:p-5">
        <span className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-green-600">
          {post.category}
        </span>
        <h3 className="mt-1.5! mb-2! text-[1rem]! font-extrabold! leading-[1.4]! tracking-tight! text-[#071B4D]! transition-colors duration-200 group-hover:text-green-600!">
          {post.title}
        </h3>
        <p className="!mb-3 line-clamp-3 text-[0.85rem]! leading-[1.6]! text-[#64748b]!">
          {post.excerpt}
        </p>
        <PostMeta post={post} />
      </div>
    </Link>
  );
}

function MosaicDarkCard({ post }) {
  return (
    <Link
      to={`/blog/${post.id}`}
      className={`${cardShell} bg-[#071B4D] shadow-[0_14px_36px_rgba(7,27,77,0.35)] hover:shadow-[0_22px_48px_rgba(7,27,77,0.45)]`}
    >
      <CoverImage post={post} className="h-[130px] w-full opacity-90 sm:h-[150px]" />
      <div className="p-3.5 sm:p-5">
        <span className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-[#7CF0B4]">
          {post.category}
        </span>
        <h3 className="mt-1.5! mb-2! text-[1.02rem]! font-extrabold! leading-[1.4]! tracking-tight! text-white!">
          {post.title}
        </h3>
        <p className="!mb-3 line-clamp-2 text-[0.85rem]! leading-[1.6]! text-white/60!">
          {post.excerpt}
        </p>
        <PostMeta post={post} dark />
      </div>
    </Link>
  );
}

function MosaicAccentCard({ post }) {
  return (
    <Link
      to={`/blog/${post.id}`}
      className={`${cardShell} bg-gradient-to-br from-[#10b957] to-[#047857] p-4 sm:p-6 shadow-[0_14px_36px_rgba(16,185,87,0.3)] hover:shadow-[0_22px_48px_rgba(16,185,87,0.4)]`}
    >
      <div className="flex items-center justify-between">
        <span className="text-[0.7rem] font-bold uppercase tracking-[0.1em] text-white/75">
          {post.category}
        </span>
        <TypeBadge type={post.type} dark />
      </div>
      <h3 className="mt-4! mb-3! text-[1.2rem]! font-extrabold! leading-[1.35]! tracking-tight! text-white!">
        {post.title}
      </h3>
      <p className="!mb-6 line-clamp-3 text-[0.86rem]! leading-[1.65]! text-white/75!">
        {post.excerpt}
      </p>
      <div className="flex items-center gap-3 border-t border-white/15 pt-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-[0.72rem] font-extrabold text-white backdrop-blur-sm">
          {initialsOf(post.author)}
        </span>
        <span className="min-w-0">
          <span className="block text-[0.82rem] font-bold leading-[1.3] text-white">
            {post.author}
          </span>
          <span className="mt-0.5 block text-[0.72rem] font-medium text-white/60">
            {post.date} · {post.readTime}
          </span>
        </span>
        <ArrowUpRight
          size={17}
          strokeWidth={2.4}
          className="ml-auto shrink-0 text-white/70 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </div>
    </Link>
  );
}

function MosaicMiniCard({ post }) {
  return (
    <Link
      to={`/blog/${post.id}`}
      className={`${cardShell} border border-[#E2E8F3] bg-[#FAFCFF] p-3.5 sm:p-5 hover:border-green-600/30 hover:bg-white hover:shadow-[0_14px_32px_rgba(16,185,87,0.1)]`}
    >
      <div className="flex items-center justify-between">
        <span className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-green-600">
          {post.category}
        </span>
        <TypeBadge type={post.type} />
      </div>
      <h3 className="mt-3! mb-2! text-[1rem]! font-extrabold! leading-[1.45]! tracking-tight! text-[#071B4D]! transition-colors duration-200 group-hover:text-green-600!">
        {post.title}
      </h3>
      <PostMeta post={post} className="mt-3" />
    </Link>
  );
}

const MOSAIC_VARIANTS = [
  MosaicPhotoCard,
  MosaicDarkCard,
  MosaicAccentCard,
  MosaicMiniCard,
  MosaicPhotoCard,
  MosaicDarkCard,
];

/* ── Standard card — list row on mobile, vertical card from sm ──── */
function PostCard({ post }) {
  return (
    <Link
      to={`/blog/${post.id}`}
      className="group flex h-full flex-row overflow-hidden rounded-[14px] border border-[#E2E8F3] bg-white no-underline! shadow-[0_10px_28px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-green-600/30 hover:shadow-[0_18px_40px_rgba(16,185,87,0.12)] sm:flex-col sm:rounded-[16px]"
    >
      <CoverImage
        post={post}
        badgeClassName="max-sm:hidden"
        className="w-[110px] shrink-0 self-stretch sm:h-[180px] sm:w-full sm:self-auto"
      />
      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-5">
        <span className="hidden text-[0.7rem] font-bold uppercase tracking-[0.08em] text-green-600 sm:block">
          {post.category}
        </span>
        <h3 className="mt-0! mb-1.5! line-clamp-2 text-[0.9rem]! font-extrabold! leading-[1.4]! tracking-tight! text-[#071B4D]! transition-colors duration-200 group-hover:text-green-600! sm:mt-1.5! sm:mb-2! sm:text-[1rem]!">
          {post.title}
        </h3>
        <p className="!mb-2 line-clamp-2 text-[0.78rem]! leading-[1.55]! text-[#64748b]! sm:!mb-4 sm:line-clamp-3 sm:text-[0.86rem]! sm:leading-[1.6]!">
          {post.excerpt}
        </p>

        {/* sm+ — tag row above the meta footer */}
        <span className="mb-3.5 hidden flex-wrap items-center gap-1.5 sm:flex">
          <span className="rounded-full bg-[#EAFBF1] px-2.5 py-1 text-[0.68rem] font-bold text-[#047857]">
            {post.category}
          </span>
          <span className="rounded-full bg-[#F1F4FA] px-2.5 py-1 text-[0.68rem] font-semibold text-[#46536B]">
            {post.type}
          </span>
          <span className="rounded-full bg-[#F1F4FA] px-2.5 py-1 text-[0.68rem] font-semibold text-[#46536B]">
            {post.language}
          </span>
        </span>

        {/* Mobile — tags as a compact list */}
        <span className="mt-auto flex flex-wrap items-center gap-1.5 sm:hidden">
          <span className="rounded-full bg-[#EAFBF1] px-2 py-0.5 text-[0.64rem] font-bold text-[#047857]">
            {post.category}
          </span>
          <span className="rounded-full bg-[#F1F4FA] px-2 py-0.5 text-[0.64rem] font-semibold text-[#46536B]">
            {post.type}
          </span>
          <span className="rounded-full bg-[#F1F4FA] px-2 py-0.5 text-[0.64rem] font-semibold text-[#46536B]">
            {post.language}
          </span>
          <span className="inline-flex items-center gap-1 text-[0.66rem] font-medium text-[#8494AD]">
            <Clock3 size={10} strokeWidth={2.2} />
            {post.date}
          </span>
        </span>

        {/* sm+ — full meta footer */}
        <div className="mt-auto hidden items-center justify-between border-t border-[#EDF1F8] pt-3.5 sm:flex">
          <PostMeta post={post} />
          <ArrowUpRight
            size={16}
            strokeWidth={2.2}
            className="shrink-0 text-[#C3CCDC] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-green-600"
          />
        </div>
      </div>
    </Link>
  );
}

/* Compact dropdown for Type / Language filters. */
function FilterSelect({ label, icon: Icon, value, onChange, options }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const active = value !== options[0];

  useEffect(() => {
    if (!open) return undefined;

    const onDown = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-[10px] border px-3.5 text-[0.85rem] font-semibold transition-colors duration-200 ${
          active
            ? "border-green-600 bg-[#EAFBF1] text-[#047857]"
            : "border-[#D3DBEA] bg-white text-[#46536B] hover:border-green-600/60"
        }`}
      >
        <Icon size={15} strokeWidth={2.2} className={active ? "text-green-600" : "text-[#8494AD]"} />
        {value === options[0] ? label : value}
        <ChevronDown
          size={14}
          strokeWidth={2.4}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-[calc(100%+6px)] z-30 min-w-[190px] overflow-hidden rounded-[12px] border border-[#D3DBEA] bg-white shadow-[0_18px_40px_rgba(15,23,42,0.14)]">
          <ul role="listbox" className="!mb-0 list-none !pl-0 py-1">
            {options.map((option) => {
              const selected = option === value;

              return (
                <li key={option}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      onChange(option);
                      setOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center px-3.5 py-2 text-left text-[0.85rem]! transition-colors duration-150 ${
                      selected
                        ? "bg-[#EAFBF1] font-semibold! text-[#047857]"
                        : "font-medium! text-[#46536B] hover:bg-[#F6F9FD]"
                    }`}
                  >
                    {option}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

/* Chip group used inside the mobile filter sheet. */
function ChipGroup({ label, options, value, onChange }) {
  return (
    <div>
      <span className="mb-2.5 block text-[0.68rem] font-bold uppercase tracking-[0.1em] text-[#8494AD]">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const active = option === value;

          return (
            <button
              key={option}
              type="button"
              onClick={() => onChange(option)}
              className={`cursor-pointer rounded-full border px-3.5 py-2 text-[0.84rem] font-semibold transition-all duration-200 ${
                active
                  ? "border-green-600 bg-green-600 text-white shadow-[0_6px_16px_rgba(16,185,87,0.3)]"
                  : "border-[#D3DBEA] bg-white text-[#46536B] active:bg-[#EAFBF1]"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* Mobile filter sheet — edits a draft, applies on the button so the
   list doesn't jump around while the user is still choosing. */
function FilterSheet({ open, onClose, current, onApply }) {
  const [draft, setDraft] = useState(current);

  useBodyScrollLock(open);

  /* Re-seed the draft from the live filters each time the sheet opens. */
  useEffect(() => {
    if (open) setDraft(current);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open) return undefined;

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const previewCount = filterPosts(posts, { ...draft, query: current.query }).length;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80]">
          <motion.button
            type="button"
            aria-label="Close"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-[#071B4D]/50 backdrop-blur-[2px]"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Filter articles"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-x-0 bottom-0 flex max-h-[85vh] flex-col rounded-t-[22px] bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-20px_60px_rgba(7,27,77,0.3)]"
          >
            <span className="mx-auto mt-3 block h-1.5 w-12 shrink-0 rounded-full bg-[#E1E7F0]" />

            <div className="flex shrink-0 items-center justify-between px-5 pb-3 pt-4">
              <span className="text-[1.05rem] font-extrabold tracking-tight text-[#071B4D]">
                Filter articles
              </span>
              <button
                type="button"
                aria-label="Close"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F4FA] text-[#46536B] transition-colors duration-200 active:bg-[#E5EAF3]"
              >
                <X size={15} strokeWidth={2.4} />
              </button>
            </div>

            <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain border-t border-[#EDF1F8] px-5 py-5">
              <ChipGroup
                label="Category"
                options={CATEGORIES}
                value={draft.category}
                onChange={(category) => setDraft((prev) => ({ ...prev, category }))}
              />
              <ChipGroup
                label="Type"
                options={TYPES}
                value={draft.type}
                onChange={(type) => setDraft((prev) => ({ ...prev, type }))}
              />
              <ChipGroup
                label="Language"
                options={LANGUAGES}
                value={draft.language}
                onChange={(language) => setDraft((prev) => ({ ...prev, language }))}
              />
            </div>

            {/* Footer — clear + apply with live result count */}
            <div className="flex shrink-0 items-center gap-3 border-t border-[#EDF1F8] px-5 py-3.5">
              <button
                type="button"
                onClick={() =>
                  setDraft({ category: "All", type: TYPES[0], language: LANGUAGES[0] })
                }
                className="shrink-0 cursor-pointer text-[0.85rem] font-semibold text-[#8494AD] underline underline-offset-4 transition-colors duration-200 active:text-[#047857]"
              >
                Clear all
              </button>
              <button
                type="button"
                onClick={() => {
                  onApply(draft);
                  onClose();
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-[12px] border-2 border-green-600 bg-green-600 px-5 py-3 text-[0.9rem] font-semibold text-white transition-all duration-300 active:opacity-90"
              >
                Show {previewCount} {previewCount === 1 ? "article" : "articles"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* Section heading row: title left, optional action right. */
function SectionRow({ icon: Icon, title, accent, right }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <h2 className="mt-0! mb-0! flex items-center gap-2.5 text-[clamp(1.2rem,2vw,1.5rem)]! font-extrabold! leading-[1.25]! tracking-tight! text-[#071B4D]!">
        {Icon && (
          <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-[#EAFBF1] text-green-600">
            <Icon size={16} strokeWidth={2.3} />
          </span>
        )}
        {title} {accent && <span className="text-[#10b957]">{accent}</span>}
      </h2>
      {right}
    </div>
  );
}

/* ── Page ──────────────────────────────────────────────────────── */
export default function Blog() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [type, setType] = useState(TYPES[0]);
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [sheetOpen, setSheetOpen] = useState(false);
  const isMobile = useIsMobile();

  /* Mobile latest-carousel dot indicator. */
  const latestTrackRef = useRef(null);
  const [latestDot, setLatestDot] = useState(0);

  const handleLatestScroll = () => {
    const el = latestTrackRef.current;
    if (!el || !el.children.length) return;
    const step = el.children[0].offsetWidth + 12; // card width + gap-3
    setLatestDot(Math.min(3, Math.max(0, Math.round(el.scrollLeft / step))));
  };

  const scrollLatestTo = (index) => {
    const el = latestTrackRef.current;
    if (!el || !el.children.length) return;
    const step = el.children[0].offsetWidth + 12;
    el.scrollTo({ left: index * step, behavior: "smooth" });
  };

  const latestPosts = posts.slice(0, 5);

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [query, category, type, language]);

  const filtered = useMemo(
    () => filterPosts(posts, { query, category, type, language }),
    [query, category, type, language]
  );

  const hasActiveFilters =
    query.trim() !== "" ||
    category !== "All" ||
    type !== TYPES[0] ||
    language !== LANGUAGES[0];

  const activeCount =
    (category !== "All" ? 1 : 0) +
    (type !== TYPES[0] ? 1 : 0) +
    (language !== LANGUAGES[0] ? 1 : 0);

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    setType(TYPES[0]);
    setLanguage(LANGUAGES[0]);
  };

  const mosaicPosts = posts.slice(0, 6);

  return (
    <main className="blog-page min-h-screen overflow-hidden bg-white">
      {/* ── HEADER — light green band (same as Contact), title only ── */}
      <section className="relative overflow-hidden bg-[#EAFBF1]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(16,185,87,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,87,0.14) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 80% 110% at 50% 35%, black 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 110% at 50% 35%, black 40%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[680px] max-w-full -translate-x-1/2 rounded-full bg-[#10b957]/[0.12] blur-3xl"
        />

        <div className={`${SHELL} relative pb-14 pt-10 text-center sm:pb-16 sm:pt-14 lg:pt-16`}>
          <Reveal onMount delay={0.08}>
            <h1 className="mt-0! mb-0! text-[clamp(2.1rem,5vw,3rem)]! font-extrabold! leading-[1.08]! tracking-tight! text-[#071B4D]!">
              Resources &amp; <span className="text-[#10b957]">Insights</span>
            </h1>
          </Reveal>

          <Reveal onMount delay={0.18}>
            <nav aria-label="Breadcrumb" className="mt-5">
              <ol className="!mb-0 flex list-none flex-wrap items-center justify-center gap-1.5 !pl-0 text-[0.84rem] font-medium">
                <li className="flex items-center gap-1.5">
                  <Link
                    to="/"
                    className="text-[#5B667A]! no-underline! transition-colors duration-200 hover:text-green-600!"
                  >
                    Home
                  </Link>
                  <ChevronRight size={13} strokeWidth={2.2} className="text-[#A3AEC2]" />
                </li>
                <li className="flex items-center gap-1.5">
                  <span aria-current="page" className="font-semibold text-[#047857]">
                    Resources
                  </span>
                </li>
              </ol>
            </nav>
          </Reveal>
        </div>
      </section>

      {/* ── NEW WHITE HEADER (Above cards) ────────────────────────────── */}
      <section className={`${SHELL} pt-8 pb-4 sm:pt-10 sm:pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-8 relative z-20`}>
        <div className="max-w-xl">
          <h1 className="mt-0! mb-3! text-[clamp(2.1rem,4vw,2.8rem)]! font-extrabold! leading-[1.1]! tracking-tight! text-[#071B4D]!">
            Expert insights. Real results.
          </h1>
          <p className="text-[1.05rem] leading-[1.6] text-[#475569] mb-0!">
            Actionable guides, case studies, and updates to help you build better customer conversations.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
          <div className="relative w-full sm:w-[320px]">
            <Search
              size={18}
              strokeWidth={2.2}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]"
            />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search articles, guides, case studies…"
              className="h-[48px] w-full rounded-[12px] border border-[#E2E8F3] bg-white pl-11 pr-4 text-[0.95rem] font-medium text-[#071B4D] shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
          <div className="w-full sm:w-auto">
            <FilterSelect
              label="All Categories"
              icon={LayoutGrid}
              value={category}
              onChange={setCategory}
              options={CATEGORIES}
            />
          </div>
        </div>
      </section>

      {/* Mobile filter sheet */}
      {isMobile && (
        <FilterSheet
          open={sheetOpen}
          onClose={() => setSheetOpen(false)}
          current={{ query, category, type, language }}
          onApply={({ category: c, type: t, language: l }) => {
            setCategory(c);
            setType(t);
            setLanguage(l);
          }}
        />
      )}

      {hasActiveFilters ? (
        /* ── FILTERED RESULTS — one clear list, nothing else ──────── */
        <section className={`${SHELL} pb-12 pt-6 sm:pb-14 sm:pt-7`}>
          <SectionRow
            icon={Search}
            title={`${filtered.length} ${filtered.length === 1 ? "result" : "results"}`}
            right={
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex cursor-pointer items-center gap-1.5 text-[0.85rem] font-semibold text-green-600 transition-colors duration-200 hover:text-[#047857]"
              >
                Clear filters
                <X size={14} strokeWidth={2.4} />
              </button>
            }
          />

          {filtered.length === 0 ? (
            <div className="mx-auto flex max-w-[520px] flex-col items-center rounded-[18px] border border-[#E2E8F3] bg-white px-8 py-14 text-center shadow-[0_12px_32px_rgba(15,23,42,0.05)]">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EAFBF1] text-green-600">
                <Search size={24} strokeWidth={2} />
              </span>
              <h3 className="mt-5! mb-2! text-[1.3rem]! font-extrabold! tracking-tight! text-[#071B4D]!">
                No results found
              </h3>
              <p className="!mb-6 text-[0.92rem] font-normal leading-[1.6] text-[#5B667A]">
                Nothing matches that combination. Try a different keyword, or reset
                the filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border-2 border-green-600 bg-white px-6 py-2.5 text-[0.9rem] font-semibold text-green-600 transition-all duration-300 hover:bg-[#EAFBF1]"
              >
                Clear all filters
                <X size={15} strokeWidth={2.4} />
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                {filtered.slice(0, visible).map((post, index) => (
                  <Reveal key={post.id} delay={Math.min(index, 5) * 0.04} className="h-full">
                    <PostCard post={post} />
                  </Reveal>
                ))}
              </div>

              {filtered.length > visible && (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisible((count) => count + PAGE_SIZE)}
                    className="inline-flex items-center justify-center gap-2 rounded-[10px] border-2 border-green-600 bg-white px-6 py-2.5 text-[0.9rem] font-semibold text-green-600 transition-all duration-300 hover:bg-[#EAFBF1]"
                  >
                    Load more articles
                    <ChevronDown size={16} strokeWidth={2.4} />
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      ) : (
        <>
          {/* ── EDITORIAL MOSAIC — bento grid under the filters ─────── */}
          <section className={`${SHELL} pt-6 sm:pt-7`}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
              {/* Column 1 */}
              <div className="flex flex-col gap-3 sm:gap-4">
                <Reveal delay={0.00} className="max-sm:h-full">
                  {React.createElement(MOSAIC_VARIANTS[0], { post: mosaicPosts[0] })}
                </Reveal>
                <Reveal delay={0.05} className="max-sm:h-full">
                  {React.createElement(MOSAIC_VARIANTS[1], { post: mosaicPosts[1] })}
                </Reveal>
              </div>

              {/* Column 2 */}
              <div className="flex flex-col gap-3 sm:gap-4">
                <Reveal delay={0.10} className="max-sm:h-full">
                  {React.createElement(MOSAIC_VARIANTS[2], { post: mosaicPosts[2] })}
                </Reveal>
                <Reveal delay={0.15} className="max-sm:h-full">
                  {React.createElement(MOSAIC_VARIANTS[3], { post: mosaicPosts[3] })}
                </Reveal>
                <Reveal delay={0.25}>
                  <MiniCarouselCard />
                </Reveal>
              </div>

              {/* Column 3 */}
              <div className="flex flex-col gap-3 sm:gap-4 sm:col-span-2 lg:col-span-1 sm:grid sm:grid-cols-2 lg:flex lg:flex-col sm:gap-4">
                <Reveal delay={0.20} className="max-sm:h-full">
                  {React.createElement(MOSAIC_VARIANTS[4], { post: mosaicPosts[4] })}
                </Reveal>
                <Reveal delay={0.25} className="max-sm:h-full">
                  {React.createElement(MOSAIC_VARIANTS[5], { post: mosaicPosts[5] })}
                </Reveal>
              </div>
            </div>
          </section>

          {/* ── LATEST NEWS — big card left, 2×2 grid right ─────────── */}
          <section className={`${SHELL} pt-8 sm:pt-9`}>
            {/* Heading row */}
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div className="min-w-0">
                <h2 className="mt-0! mb-1.5! text-[clamp(1.4rem,2.4vw,1.9rem)]! font-extrabold! leading-[1.2]! tracking-tight! text-[#071B4D]!">
                  Latest <span className="text-[#10b957]">news</span>
                </h2>
                <p className="!mb-0 max-w-[480px] text-[0.9rem] font-normal leading-[1.6] text-[#5B667A]">
                  Stay informed — our latest updates on messaging, delivery and
                  platform changes.
                </p>
              </div>
              <a
                href="#all-articles"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#BDEFD0] bg-[#EAFBF1] px-4 py-2 text-[0.84rem] font-semibold text-[#047857] no-underline! transition-all duration-200 hover:border-green-600 hover:bg-white"
              >
                View all blogs
                <ArrowRight size={14} strokeWidth={2.4} />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
              {/* Big card — image with overlaid content at the bottom */}
              {latestPosts[0] && (
                <Link
                  to={`/blog/${latestPosts[0].id}`}
                  className="group relative block min-h-[340px] overflow-hidden rounded-[16px] border border-[#E2E8F3] no-underline! shadow-[0_14px_36px_rgba(15,23,42,0.1)] transition-all duration-300 hover:shadow-[0_22px_48px_rgba(16,185,87,0.18)] sm:min-h-[420px] lg:min-h-full"
                >
                  <CoverImage post={latestPosts[0]} className="absolute inset-0 h-full w-full" />
                  {/* Bottom gradient so the text stays readable */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071B4D]/92 via-[#071B4D]/45 to-transparent"
                  />
                  <span className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
                    <span className="block text-[1.25rem]! font-extrabold! leading-[1.3]! tracking-tight! text-white! sm:text-[1.4rem]!">
                      {latestPosts[0].title}
                    </span>
                    <span className="mt-2 line-clamp-2 block text-[0.86rem] font-normal leading-[1.6] text-white/75">
                      {latestPosts[0].excerpt}
                    </span>
                    <span className="mt-3.5 inline-flex items-center gap-1.5 text-[0.76rem] font-medium text-white/65">
                      <Clock3 size={13} strokeWidth={2.2} />
                      {latestPosts[0].date}
                    </span>
                  </span>
                </Link>
              )}

              {/* Mobile: swipe carousel under the big card. sm+: 2×2 grid. */}
              <div
                ref={latestTrackRef}
                onScroll={handleLatestScroll}
                className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
                {latestPosts.slice(1, 5).map((post) => (
                  <Link
                    key={post.id}
                    to={`/blog/${post.id}`}
                    className="group flex w-[72%] shrink-0 snap-start flex-col overflow-hidden rounded-[14px] border border-[#E2E8F3] bg-white no-underline! shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-green-600/30 hover:shadow-[0_16px_36px_rgba(16,185,87,0.14)] sm:w-auto sm:shrink"
                  >
                    <CoverImage post={post} className="h-[140px] w-full shrink-0 sm:h-[150px]" />
                    <span className="flex flex-1 flex-col p-3.5">
                      <span className="line-clamp-2 block text-[0.94rem]! font-bold! leading-[1.4]! tracking-tight! text-[#071B4D]! transition-colors duration-200 group-hover:text-green-600!">
                        {post.title}
                      </span>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-[0.74rem] font-medium text-[#8494AD]">
                        <Clock3 size={12} strokeWidth={2.2} />
                        {post.date}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>

              {/* Dots — mobile carousel indicator */}
              <div className="mt-3 flex items-center justify-center gap-1.5 sm:hidden">
                {latestPosts.slice(1, 5).map((post, index) => (
                  <button
                    key={post.id}
                    type="button"
                    aria-label={`Go to article ${index + 1}`}
                    onClick={() => scrollLatestTo(index)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                      index === latestDot ? "w-5 bg-green-600" : "w-1.5 bg-[#D3DBEA]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* ── ALL ARTICLES — full grid ────────────────────────────── */}
          <section id="all-articles" className={`${SHELL} scroll-mt-24 pb-12 pt-8 sm:pb-14 sm:pt-9`}>
            <SectionRow icon={BookOpen} title="All" accent="articles" />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {posts.slice(0, visible).map((post, index) => (
                <Reveal key={post.id} delay={Math.min(index % 3, 2) * 0.05} className="h-full">
                  <PostCard post={post} />
                </Reveal>
              ))}
            </div>

            {posts.length > visible && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisible((count) => count + PAGE_SIZE)}
                  className="inline-flex items-center justify-center gap-2 rounded-[10px] border-2 border-green-600 bg-white px-6 py-2.5 text-[0.9rem] font-semibold text-green-600 transition-all duration-300 hover:bg-[#EAFBF1]"
                >
                  Load more articles
                  <ChevronDown size={16} strokeWidth={2.4} />
                </button>
              </div>
            )}
          </section>
        </>
      )}

      {/* ── NEWSLETTER CTA ────────────────────────────────────────── */}
      <section className="border-t border-[#E8EDF6] bg-[#FAFCFF]">
        <div className={`${SHELL} flex flex-col items-start justify-between gap-6 py-10 sm:py-12 lg:flex-row lg:items-center`}>
          <div className="max-w-[560px]">
            <h2 className="mt-0! mb-3! text-[clamp(1.25rem,2.1vw,1.6rem)]! font-extrabold! leading-[1.25]! tracking-tight! text-[#071B4D]!">
              One useful email a month. <span className="text-[#10b957]">No noise.</span>
            </h2>
            <p className="!mb-0 max-w-[560px] text-[0.96rem] font-normal leading-[1.65] text-[#5B667A]">
              Meta policy changes, delivery-rate tactics and product updates —
              summarised in five minutes of reading. Unsubscribe anytime.
            </p>
          </div>

          <a
            href="mailto:info@vertexsuite.in?subject=Subscribe%20me%20to%20the%20newsletter"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[10px]! border-2 border-green-600 bg-green-600 px-6 py-2.5 text-[0.9rem] font-semibold !text-white no-underline! transition-all duration-300 hover:opacity-90"
          >
            Subscribe to updates
            <ArrowRight size={16} strokeWidth={2.4} />
          </a>
        </div>
      </section>
    </main>
  );
}
