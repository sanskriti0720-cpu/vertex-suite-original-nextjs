"use client";

import { sitePath } from "../utils/sitePath.js";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "../components/Reveal";
import Link from "../components/AppLink";
import OfficeGlobe from "../components/OfficeGlobe";
import {
  countryCodes,
  DEFAULT_COUNTRY,
  NSN_LENGTH,
  NSN_MAX,
  NSN_MIN,
} from "../data/countryCodes";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock3,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  ThumbsUp,
  CircleDollarSign,
  Headphones,
  X,
} from "lucide-react";
import { FaHeadset, FaPaperPlane, FaShieldAlt, FaUsers, FaWhatsapp } from "react-icons/fa";

/* ── Shared layout shell ─────────────────────────────────────────
   One container definition for every section, so horizontal rhythm
   stays identical from 360px phones to ultrawide monitors. */
const SHELL =
  "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20";

/* Marquee keyframes for the logo strip and the review columns.
   Tracks are duplicated in the DOM, so a -50% translate loops
   seamlessly. */
const MARQUEE_CSS = `
@keyframes vs-marquee-up { from { transform: translateY(0); } to { transform: translateY(-50%); } }
@keyframes vs-marquee-down { from { transform: translateY(-50%); } to { transform: translateY(0); } }
@keyframes vs-marquee-x { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@keyframes vs-marquee-x-reverse { from { transform: translateX(-50%); } to { transform: translateX(0); } }
@keyframes rating-thumb-float {
  0% { opacity: 0; transform: translateY(0) scale(0.72); }
  18% { opacity: var(--bubble-opacity, 0.72); transform: translateY(-40px) scale(0.96); }
  72% { opacity: var(--bubble-opacity, 0.72); transform: translateY(calc(var(--bubble-rise, -360px) * 0.72)) scale(1.04); }
  100% { opacity: 0; transform: translateY(var(--bubble-rise, -360px)) scale(1.12); }
}
.vs-marquee-paused .vs-marquee-track { animation-play-state: paused; }
`;

/* ── reCAPTCHA v3 — DISABLED for now ─────────────────────────────
   To enable later:
   1. Create a v3 key at https://www.google.com/recaptcha/admin
      (domains: vertexsuite.in + localhost)
   2. .env.local →
        NEXT_PUBLIC_RECAPTCHA_SITE_KEY=<v3 site key>
        RECAPTCHA_SECRET_KEY=<v3 secret>      (server only)
   3. Uncomment the site-key line below and the two blocks marked
      "reCAPTCHA v3" inside the component (script loader +
      executeRecaptcha call in handleSubmit).
   v3 has no checkbox — Google shows its own badge bottom-right and
   scores the user silently. The API route already verifies tokens
   server-side and skips verification while the secret is unset, so
   nothing breaks either way. */
const RECAPTCHA_SITE_KEY = ""; // process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";

/* Bots fill forms instantly — anything submitted faster than this
   after page load is silently dropped. */
const MIN_FILL_TIME_MS = 4000;

/* Same details the footer shows — keep both in sync if they ever change. */
const CONTACT = {
  phone: "+91-9322641811",
  phoneHref: "tel:+919322641811",
  whatsapp: "+91-9243334163",
  whatsappHref: "https://wa.me/919243334163",
  email: "info@vertexsuite.in",
  hours: "Mon - Sat · 9 AM - 7 PM IST",
  /* One entry per office; each line opens its own pin on Google Maps.
     `href` pins an exact place — without it the address is searched instead. */
  address: [
    { text: "R/O: 18/10, Radhika Nagar, Supela, Durg, Chhattisgarh, 490023" },
    {
      text: "H/O: Block-86, Plot-2, Nehru Nagar East, Bhilai, Chhattisgarh, 490020",
      href: "https://www.google.com/maps/place/ATMIK+BHARAT/@21.2087444,81.3293451,17z/data=!3m1!4b1!4m6!3m5!1s0x3a293d7a1cda0cfb:0xc6ad364536dacd0f!8m2!3d21.2087444!4d81.3293451!16s%2Fg%2F11n8vyqnkm?hl=en&entry=ttu&g_ep=EgoyMDI2MDcyOS4wIKXMDSoASAFQAw%3D%3D",
    },
    {
      text: "Raipur - CBD Building, C Block, Sector 21, Tuta, Atal Nagar-Nava Raipur, Chhattisgarh 492018",
      href: "https://maps.app.goo.gl/6oiXtguEBQMJSuHX9",
    },
  ],
};

/* Drops the "R/O:" / "H/O:" prefix, which Google reads as part of the address. */
const mapHrefFor = (address) =>
  `https://maps.google.com/?q=${encodeURIComponent(
    address.replace(/^(R\/O|H\/O)\s*:\s*/i, "")
  )}`;

const breadcrumbs = [{ label: "Home", to: "/" }, { label: "Contact Us" }];

const contactStats = [
  { icon: FaPaperPlane, value: "100M+", label: "Messages Delivered" },
  { icon: FaShieldAlt, value: "99.9%", label: "Platform Uptime" },
  { icon: FaUsers, value: "500+", label: "Businesses Trust Us" },
  { icon: FaHeadset, value: "24×7", label: "Priority Support" },
];

/* Compact contact channels — label + value only, no filler copy. */
const quickChannels = [
  { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Phone, label: "Phone", value: CONTACT.phone, href: CONTACT.phoneHref },
  { icon: FaWhatsapp, label: "WhatsApp", value: CONTACT.whatsapp, href: CONTACT.whatsappHref },
  { icon: Clock3, label: "Hours", value: CONTACT.hours },
];

const offices = [
  {
    city: "Durg",
    tag: "Registered Office",
    address: "18/10, Radhika Nagar, Supela, Durg, Chhattisgarh 490023",
  },
  {
    city: "Bhilai",
    tag: "Branch Office",
    address: "Block-86, Plot-2, Nehru Nagar East, Bhilai, Chhattisgarh 490020",
    href: CONTACT.address[1].href,
  },
  {
    city: "Raipur",
    tag: "Branch Office",
    address: "CBD Building, C Block, Sector 21, Atal Nagar-Nava Raipur, C.G. 492018",
    href: CONTACT.address[2].href,
  },
];

/* Promo strip rotates through these — headline, copy, CTA and image all change together. */
const promoSlides = [
  {
    title: "Your data stays secure",
    copy: "India-hosted infrastructure with encryption, audit logs & signed DPAs.",
    cta: "Talk to us",
    image: sitePath("/assets/images/promo-security.svg"),
  },
  {
    title: "Real people, real support",
    copy: "A dedicated specialist from Vertex Suite guides your setup from day one.",
    cta: "Learn more",
    image: sitePath("/assets/images/promo-support.svg"),
  },
];

/* Drop real logo files into /public/assets/images/clients/.
   A cell falls back to the client's name if its image is missing. */
const clients = [
  {
    name: "Government of Chhattisgarh",
    logo: sitePath("/assets/images/contactlogo1.webp"),
    logoClassName: "max-h-[96px] max-w-[280px]",
  },
  { name: "Balmer Lawrie & Co. Ltd.", logo: sitePath("/assets/images/contactlogo2.webp") },
  { name: "CHiPS", logo: sitePath("/assets/images/contactlogo3.webp") },
  {
    name: "CGPSC",
    logo: sitePath("/assets/images/contactlogo4.webp"),
    logoClassName: "max-h-[96px] max-w-[280px]",
  },
  { name: "IFMIS, Finance Dept. CG", logo: sitePath("/assets/images/contactlogo5.webp") },
  { name: "Client 6", logo: sitePath("/assets/images/contactlogo6.webp") },
  { name: "Client 7", logo: sitePath("/assets/images/contactlogo7.webp") },
  { name: "Client 8", logo: sitePath("/assets/images/contactlogo8.webp") },
  { name: "Client 9", logo: sitePath("/assets/images/contactlogo9.webp") },
  { name: "Client 10", logo: sitePath("/assets/images/contactlogo10.webp") },
  { name: "Client 11", logo: sitePath("/assets/images/contactlogo11.webp") },
  { name: "Client 12", logo: sitePath("/assets/images/contactlogo12.webp") },
  { name: "Client 13", logo: sitePath("/assets/images/contactlogo13.webp") },
  { name: "Client 14", logo: sitePath("/assets/images/contactlogo14.webp") },
  { name: "Client 15", logo: sitePath("/assets/images/contactlogo15.webp") },
  { name: "Client 16", logo: sitePath("/assets/images/contactlogo16.webp") },
];

/* Replace with signed-off customer quotes before go-live.
   Ten unique quotes: the first five scroll in the left column, the
   last five in the right — no repeats across columns. */
const reviewsLeft = [
  {
    rating: 5,
    quote:
      "Approval, template setup and migration were handled end to end. We were sending live campaigns in under a week instead of the month we had budgeted.",
    name: "Operations Lead",
    role: "Travel & logistics enterprise",
  },
  {
    rating: 5,
    quote:
      "Our citizen helpline runs on their chatbot. Uptime has held through festival-season peak load, and the team ships the changes we ask for in the same week.",
    name: "Project Officer",
    role: "State government department",
  },
  {
    rating: 4,
    quote:
      "Template approvals took one round longer than promised, but campaign delivery has been flawless since we went live.",
    name: "Growth Manager",
    role: "EdTech startup",
  },
  {
    rating: 5,
    quote:
      "The chatbot now handles two-thirds of our guest queries before they reach the front desk. Setup took a single afternoon with their team on the call.",
    name: "Support Head",
    role: "Hospitality chain",
  },
  {
    rating: 5,
    quote:
      "OTP and transaction alerts land in seconds, every time. Our previous vendor could not hold that consistency during month-end load.",
    name: "Digital Officer",
    role: "Co-operative bank",
  },
];

const reviewsRight = [
  {
    rating: 5,
    quote:
      "Delivery reports are accurate and support actually picks up the phone when something looks off. That combination is genuinely rare with messaging vendors in India.",
    name: "Marketing Head",
    role: "D2C retail brand",
  },
  {
    rating: 5,
    quote:
      "Migrated our number from another BSP with zero downtime. Quality rating and messaging limits carried over exactly as they said they would.",
    name: "CRM Lead",
    role: "NBFC",
  },
  {
    rating: 5,
    quote:
      "Straightforward pricing with no markup games on Meta rates. The invoice matches the quote, every single month.",
    name: "Founder",
    role: "Healthcare D2C",
  },
  {
    rating: 5,
    quote:
      "The API docs are clean and the webhooks just work. Our integration went from staging to production in three days flat.",
    name: "IT Manager",
    role: "Manufacturing exporter",
  },
  {
    rating: 4,
    quote:
      "Abandoned-cart reminders on WhatsApp paid for the platform in the first month. It ships scheduler improvements fast too.",
    name: "E-commerce Manager",
    role: "Fashion brand",
  },
];

/* Light-tint avatar pairs, assigned round-robin to reviewers. */
const avatarPalette = [
  { bg: "#EAFBF1", fg: "#0E7A46" },
  { bg: "#EAF3FF", fg: "#0B4EA2" },
  { bg: "#FFF4E5", fg: "#8A4B00" },
  { bg: "#F3EFFF", fg: "#6D28D9" },
  { bg: "#E8FAF8", fg: "#0F766E" },
  { bg: "#FDEEF4", fg: "#9D174D" },
];

const initialsOf = (name) =>
  name
    .split(" ")
    .map((word) => word[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

/* Rating summary card. Audit before go-live — this prints. */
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

const enquiryTypes = [
  "Sales Enquiry",
  "Request a Demo",
  "Partnership",
  "Technical Support",
  "Government or Enterprise Project",
  "Other",
];

const jobTitles = [
  "Founder / CEO",
  "Marketing Head",
  "Sales Head",
  "Customer Support Head",
  "Product Manager",
  "Developer / Engineer",
  "Other",
];

const productInterests = [
  "WhatsApp Business API",
  "WhatsApp Marketing & Broadcast",
  "WhatsApp Payments",
  "Chatbot & Automation",
  "SMS, RCS & Voice",
  "Complete Vertex Suite Platform",
  "Not sure yet",
];

const volumeRanges = [
  "Under 10,000 messages",
  "10,000 – 50,000 messages",
  "50,000 – 2,00,000 messages",
  "2,00,000 – 10,00,000 messages",
  "Over 10,00,000 messages",
];

/* India is the default the phone field opens on. */
const defaultCountry =
  countryCodes.find((item) => item.code === DEFAULT_COUNTRY) || countryCodes[0];

/* `website` is a honeypot — hidden from people, filled by bots. */
const emptyForm = {
  enquiryType: "Sales Enquiry",
  firstName: "",
  lastName: "",
  email: "",
  company: "",
  country: DEFAULT_COUNTRY,
  phone: "",
  jobTitle: "",
  product: "",
  volume: "",
  useCase: "",
  consent: false,
  website: "",
};

/* Hard input caps, mirrored by the API route — keep the two in sync. */
const FIELD_LIMITS = {
  firstName: 60,
  lastName: 60,
  email: 120,
  company: 120,
  useCase: 2000,
};

const inputClass =
  "contact-field-control w-full min-w-0 rounded-[10px] border border-[#BDEFD0] bg-white px-3 py-[11px] text-[0.9rem] font-normal tracking-[0] text-[#111827] outline-none transition-all duration-200 placeholder:text-[0.78rem] placeholder:font-light placeholder:leading-[1.75] placeholder:text-[#B3BAC7] focus:border-green-600 focus:ring-2 focus:ring-green-600/12 sm:px-3.5 sm:py-[13px] sm:text-[0.95rem] sm:placeholder:text-[0.86rem]";

/* Applied on top of inputClass when a required field is left empty / invalid. */
const errorInputClass =
  "border-[#E4736F]! bg-[#FFF8F8]! placeholder:text-[0.86rem]! placeholder:font-light! placeholder:text-[#D3A6A4]! focus:border-[#DC2626]! focus:ring-[#DC2626]/12!";

const labelClass =
  "mb-2 block text-[0.86rem] font-semibold tracking-[0] text-[#1F2937] sm:text-[0.92rem]";

const fieldClass = (hasError) =>
  `${inputClass}${hasError ? ` contact-field-error ${errorInputClass}` : ""}`;

/* ── Small hooks ─────────────────────────────────────────────── */

/* Dropdowns become bottom sheets below this width. */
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

/* Freeze the page behind an open sheet. */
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

/* ── Bottom sheet (mobile picker) ────────────────────────────── */

function BottomSheet({ open, onClose, title, searchValue, onSearchChange, searchPlaceholder, children }) {
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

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
            aria-label={title}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "tween", duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-x-0 bottom-0 flex max-h-[80vh] flex-col rounded-t-[22px] bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-20px_60px_rgba(7,27,77,0.3)]"
          >
            {/* Grab handle */}
            <span className="mx-auto mt-3 block h-1.5 w-12 shrink-0 rounded-full bg-[#E1E7F0]" />

            <div className="flex shrink-0 items-center justify-between px-5 pb-3 pt-4">
              <span className="text-[1.05rem] font-extrabold tracking-tight text-[#071B4D]">
                {title}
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

            {/* Search pinned on top. */}
            <div className="shrink-0 border-b border-[#EDF1F8] px-5 pb-4">
              <div className="relative">
                <Search
                  size={16}
                  strokeWidth={2.2}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8494AD]"
                />
                <input
                  type="text"
                  value={searchValue}
                  onChange={(event) => onSearchChange(event.target.value)}
                  placeholder={searchPlaceholder}
                  autoComplete="off"
                  className="h-11 w-full rounded-[12px] border border-[#DDF4E8] bg-[#F8FAFD] pl-10 pr-3.5 text-[0.92rem] font-medium text-[#071B4D] outline-none placeholder:font-normal placeholder:text-[#A3AEC2] focus:border-green-600 focus:bg-white focus:ring-2 focus:ring-green-600/10"
                />
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-2">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ── Select — dropdown on desktop, bottom sheet on mobile ────── */

function SelectMenu({ id, value, onChange, options, placeholder, hasError, sheetTitle, mutedDisplay }) {
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef(null);

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  /* Desktop dropdown: close on outside click or Escape. */
  useEffect(() => {
    if (!open || isMobile) return undefined;

    const handlePointerDown = (event) => {
      if (!ref.current?.contains(event.target)) close();
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, isMobile]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((option) => option.toLowerCase().includes(q));
  }, [options, query]);

  const pick = (option) => {
    onChange(option);
    close();
  };

  const optionRow = (option) => {
    const active = option === value;

    return (
      <li key={option}>
        <button
          type="button"
          role="option"
          aria-selected={active}
          onClick={() => pick(option)}
          className={`flex w-full cursor-pointer items-center rounded-[8px] px-3.5 text-left leading-[1.35] transition-colors duration-150 ${
            isMobile ? "py-3.5 text-[0.95rem]!" : "py-[7px] text-[0.85rem]!"
          } ${
            active
              ? "bg-[#EAFBF1] font-semibold! text-green-600"
              : "font-semibold! text-[#46536B] hover:bg-[#F6F9FD]"
          }`}
        >
          <span className="min-w-0 flex-1 truncate">{option}</span>
          {active && <CheckCircle2 size={16} strokeWidth={2.2} className="ml-2 shrink-0" />}
        </button>
      </li>
    );
  };

  return (
    <div ref={ref} className="vs-select-menu relative">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`${fieldClass(hasError)} flex cursor-pointer items-center rounded-[10px]! pr-10 text-left font-medium! ${
          value && !mutedDisplay
            ? "text-[0.95rem]!"
            : "text-[0.86rem]! font-light! text-[#B3BAC7]!"
        }`}
      >
        <span className="min-w-0 flex-1 truncate">{value || placeholder}</span>
        <ChevronDown
          size={16}
          strokeWidth={2.2}
          className={`pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 ${
            hasError ? "text-[#D93A36]" : "text-[#8494AD]"
          }`}
        />
      </button>

      {isMobile ? (
        <BottomSheet
          open={open}
          onClose={close}
          title={sheetTitle || placeholder}
          searchValue={query}
          onSearchChange={setQuery}
          searchPlaceholder="Search options"
        >
          <ul role="listbox" className="!mb-0 list-none !pl-0">
            {filtered.length === 0 ? (
              <li className="px-4 py-4 text-[0.85rem] text-[#8494AD]">No match found.</li>
            ) : (
              filtered.map(optionRow)
            )}
          </ul>
        </BottomSheet>
      ) : (
        open && (
          <div className="absolute left-0 top-[calc(100%+6px)] z-30 w-full overflow-hidden rounded-[12px] border border-[#BDEFD0] bg-white shadow-[0_18px_40px_rgba(15,23,42,0.14)]">
            <ul role="listbox" className="!mb-0 max-h-[240px] list-none overflow-y-auto !pl-0">
              {options.map(optionRow)}
            </ul>
          </div>
        )
      )}
    </div>
  );
}

/* Small red asterisk used next to required field labels. */
const Required = () => (
  <span className="ml-0.5 text-[0.8rem] font-bold text-[#E4736F]">*</span>
);

function FieldError({ children }) {
  if (!children) return null;

  return (
    <p className="!mb-0 !mt-1.5 flex items-start gap-1.5 text-[0.7rem]! font-medium! leading-[1.45]! text-[#D93A36]!">
      <AlertCircle
        size={12}
        strokeWidth={2.4}
        className="mt-[2px] shrink-0 text-[#D93A36]"
      />
      {children}
    </p>
  );
}

/* Windows doesn't render emoji flags (it shows "IN"), so flags come from an image CDN. */
function Flag({ code }) {
  return (
    <img
      src={`https://flagcdn.com/w40/${code.toLowerCase()}.png`}
      alt=""
      width={21}
      height={14}
      loading="lazy"
      className="h-[14px] w-[21px] shrink-0 rounded-[2px] object-cover"
    />
  );
}

/* Logo cell that degrades to the client name if the image is missing. */
function ClientLogo({ name, logo, logoClassName = "max-h-[82px] max-w-[240px]" }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="group flex h-[92px] w-full items-center justify-center px-4">
      {failed || !logo ? (
        <span className="text-center text-[0.85rem] font-semibold leading-[1.35] text-[#5B667A]">
          {name}
        </span>
      ) : (
        <img
          src={logo}
          alt={name}
          loading="lazy"
          onError={() => setFailed(true)}
          className={`translate-y-1 w-auto object-contain grayscale transition-all duration-300 group-hover:grayscale-0 ${logoClassName}`}
        />
      )}
    </div>
  );
}

function ReviewCard({ review, paletteIndex = 0, horizontal = false }) {
  const palette = avatarPalette[paletteIndex % avatarPalette.length];

  return (
    <figure
      className={`!mb-0 flex flex-col rounded-[16px] border p-5 ${horizontal ? "h-[312px] min-h-[312px] max-h-[312px]" : ""}`}
      style={{ backgroundColor: palette.bg, borderColor: palette.bg }}
    >
      <Stars count={review.rating} />
      <blockquote className={`!mb-0 mt-3 text-[0.9rem] font-normal leading-[1.68] text-[#46536B] ${horizontal ? "min-h-0 flex-1 overflow-hidden" : ""}`}>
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

/* Review marquee: the list is rendered twice so a -50% translate
   loops seamlessly. Cards use margin (not gap) so the loop point
   lands exactly on the set boundary. */
function ReviewTrack({
  items,
  direction = "up",
  duration = 40,
  className = "",
  paletteOffset = 0,
  fullList,
  orientation = "vertical",
  paused = false,
}) {
  const list = fullList || items;
  const isHorizontal = orientation === "horizontal";

  return (
    <div className={`relative h-full overflow-hidden ${className}`}>
      <div
        className={`vs-marquee-track flex ${
          isHorizontal ? "w-max flex-row items-stretch" : "flex-col"
        }`}
        style={{
          animation: isHorizontal
            ? `${direction === "right" ? "vs-marquee-x-reverse" : "vs-marquee-x"} ${duration}s linear infinite`
            : `${direction === "up" ? "vs-marquee-up" : "vs-marquee-down"} ${duration}s linear infinite`,
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {[...list, ...list].map((review, index) => (
          <div
            key={`${review.name}-${index}`}
            className={
              isHorizontal
                ? "mr-4 h-[312px] min-h-[312px] max-h-[312px] w-[82vw] min-w-[278px] max-w-[340px] shrink-0"
                : "mb-4"
            }
          >
            <ReviewCard review={review} paletteIndex={(index % list.length) + paletteOffset} horizontal={isHorizontal} />
          </div>
        ))}
      </div>
    </div>
  );
}

function Stars({ count = 5, size = 14 }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`Rated ${count} out of 5`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          size={size}
          strokeWidth={0}
          className={index < count ? "fill-[#F5A524]" : "fill-[#DCE3EF]"}
        />
      ))}
    </span>
  );
}

function validate(form) {
  const errors = {};

  if (!form.firstName.trim()) errors.firstName = "Please enter your first name.";
  if (!form.lastName.trim()) errors.lastName = "Please enter your last name.";
  if (!form.email.trim()) {
    errors.email = "Please enter your business email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!form.company.trim()) errors.company = "Please enter your company name.";
  if (!form.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else {
    const exact = NSN_LENGTH[form.country];

    if (exact && form.phone.length !== exact) {
      errors.phone = `Phone number must be exactly ${exact} digits for the selected country.`;
    } else if (form.phone.length < NSN_MIN || form.phone.length > NSN_MAX) {
      errors.phone = `Phone number must be between ${NSN_MIN} and ${NSN_MAX} digits.`;
    }
  }
  if (!form.product) errors.product = "Please select a product.";
  if (!form.consent) errors.consent = "Please tick the consent box to submit your enquiry.";

  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [countryOpen, setCountryOpen] = useState(false);
  const [countryQuery, setCountryQuery] = useState("");
  const countryRef = useRef(null);
  const [promoIndex, setPromoIndex] = useState(0);
  const [reviewsPaused, setReviewsPaused] = useState(false);
  const isMobile = useIsMobile();

  /* Anti-bot: page-load timestamp for the time-trap check on submit. */
  const mountedAtRef = useRef(Date.now());

  /* ── reCAPTCHA v3 — DISABLED. Uncomment this block to enable. ──
  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY) return;
    if (!document.getElementById("vs-recaptcha-script")) {
      const script = document.createElement("script");
      script.id = "vs-recaptcha-script";
      script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  const executeRecaptcha = () =>
    new Promise((resolve) => {
      if (!RECAPTCHA_SITE_KEY || !window.grecaptcha) return resolve("");
      window.grecaptcha.ready(() => {
        window.grecaptcha
          .execute(RECAPTCHA_SITE_KEY, { action: "contact" })
          .then(resolve)
          .catch(() => resolve(""));
      });
    });
  ─────────────────────────────────────────────────────────────── */

  /* Promo strip auto-advances; content only, so the image stays in place. */
  useEffect(() => {
    const timer = window.setInterval(() => {
      setPromoIndex((current) => (current + 1) % promoSlides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  /* Close the desktop country list on an outside click or Escape. */
  useEffect(() => {
    if (!countryOpen || isMobile) return undefined;

    const handlePointerDown = (event) => {
      if (!countryRef.current?.contains(event.target)) setCountryOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setCountryOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [countryOpen, isMobile]);

  const filteredCountries = useMemo(() => {
    const query = countryQuery.trim().toLowerCase();

    if (!query) return countryCodes;

    return countryCodes.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query) ||
        item.dial.includes(query)
    );
  }, [countryQuery]);

  const setFieldValue = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const updateField = (field) => (event) => {
    setFieldValue(
      field,
      event.target.type === "checkbox" ? event.target.checked : event.target.value
    );
  };

  /* Phone is stored as digits only, capped at the longest number E.164 allows. */
  const updatePhone = (event) => {
    const limit = NSN_LENGTH[form.country] || NSN_MAX;
    const digits = event.target.value.replace(/\D/g, "").slice(0, limit);

    setForm((prev) => ({ ...prev, phone: digits }));
    setErrors((prev) => (prev.phone ? { ...prev, phone: undefined } : prev));
  };

  /* Switching country re-applies that country's length cap to what's typed. */
  const selectCountry = (country) => {
    const limit = NSN_LENGTH[country] || NSN_MAX;

    setForm((prev) => ({ ...prev, country, phone: prev.phone.slice(0, limit) }));
    setErrors((prev) => (prev.phone ? { ...prev, phone: undefined } : prev));
    setCountryOpen(false);
    setCountryQuery("");
  };

  const closeCountry = () => {
    setCountryOpen(false);
    setCountryQuery("");
  };

  const selectedCountry =
    countryCodes.find((item) => item.code === form.country) || defaultCountry;

  const errorCount = Object.values(errors).filter(Boolean).length;

  /* The button is always pressable (pressing surfaces what's missing);
     it only hard-locks while a submission is in flight. It renders as a
     bordered outline until every required field passes, then fills in. */
  const formComplete = useMemo(() => Object.keys(validate(form)).length === 0, [form]);

  const handleReset = () => {
    setForm(emptyForm);
    setErrors({});
    setSubmitError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    /* Honeypot filled or submitted inhumanly fast → almost certainly a
       bot. Pretend success so scripts don't learn what tripped them. */
    if (form.website || Date.now() - mountedAtRef.current < MIN_FILL_TIME_MS) {
      setSubmitted(true);
      setForm(emptyForm);
      return;
    }

    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError("");

    /* reCAPTCHA v3 — uncomment when enabling:
    const captchaToken = await executeRecaptcha(); */
    const captchaToken = "";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiryType: form.enquiryType,
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          country: form.country,
          dialCode: selectedCountry.dial,
          phone: form.phone,
          jobTitle: form.jobTitle,
          product: form.product,
          volume: form.volume,
          useCase: form.useCase.trim(),
          captchaToken,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setSubmitted(true);
      setForm(emptyForm);
    } catch (error) {
      setSubmitError(
        error.message ||
          "We could not send your enquiry. Please retry, or email us directly."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const countryRow = (item) => {
    const active = item.code === form.country;

    return (
      <li key={item.code}>
        <button
          type="button"
          role="option"
          aria-selected={active}
          onClick={() => selectCountry(item.code)}
          className={`flex w-full cursor-pointer items-center gap-2.5 rounded-[8px] px-3.5 text-left leading-[1.45] transition-colors duration-150 ${
            isMobile ? "py-3.5 text-[0.92rem]!" : "py-2 text-[0.82rem]!"
          } ${
            active
              ? "bg-[#EAFBF1] font-semibold! text-green-600"
              : "font-semibold! text-[#46536B] hover:bg-[#F6F9FD]"
          }`}
        >
          <Flag code={item.code} />
          <span className="min-w-0 flex-1 truncate">{item.name}</span>
          <span className="shrink-0 text-[#8494AD]">{item.dial}</span>
        </button>
      </li>
    );
  };

  return (
    <main className="contact-page min-h-screen overflow-hidden bg-white">
      <style>{MARQUEE_CSS}</style>
      {/* ── PAGE HEADER — green band with box-grid backdrop ────────── */}
      <section className="relative overflow-hidden bg-[#EAFBF1]">
        {/* Box grid, faded toward the edges so the title stays crisp. */}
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
        {/* One soft glow behind the title — kept faint on purpose. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[680px] max-w-full -translate-x-1/2 rounded-full bg-[#10b957]/[0.12] blur-3xl"
        />

        <div className={`${SHELL} relative pb-9 pt-10 text-center sm:pb-12 sm:pt-14 lg:pb-16 lg:pt-16`}>
          <Reveal onMount delay={0.08}>
            <h1 className="mt-0! mb-0! text-[clamp(2.1rem,5vw,3rem)]! font-extrabold! leading-[1.08]! tracking-tight! text-[#071B4D]!">
              Contact Us
            </h1>
          </Reveal>
{/* 
          <Reveal onMount delay={0.16}>
            <span className="mx-auto mt-5 block h-[3px] w-12 rounded-full bg-[#10b957]" />
          </Reveal> */}

          {/* <Reveal onMount delay={0.22}>
            <p className="!mx-auto !mb-0 mt-5 max-w-[520px] text-[1rem] font-normal leading-[1.65] text-white/65">
              Sales, support or partnerships — one form, and the right person from
              our team picks it up.
            </p>
          </Reveal> */}

          <Reveal onMount delay={0.3}>
            <nav aria-label="Breadcrumb" className="mt-7">
              <ol
                className="!mb-0 flex list-none flex-wrap items-center justify-center gap-1.5 !pl-0 text-[0.94rem] font-semibold"
                style={{ color: "#020617" }}
              >
                {breadcrumbs.map((crumb, index) => {
                  const last = index === breadcrumbs.length - 1;

                  return (
                    <li key={crumb.label} className="flex items-center gap-1.5">
                      {crumb.to && !last ? (
                        <Link
                          to={crumb.to}
                          className="!text-[#020617] no-underline! transition-colors duration-200 hover:!text-[#047857]"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span
                          aria-current="page"
                          className="font-semibold !text-[#020617]"
                          style={{ color: "#020617" }}
                        >
                          {crumb.label}
                        </span>
                      )}
                      {!last && (
                        <ChevronRight
                          size={13}
                          strokeWidth={2.2}
                          className="!text-[#020617]"
                          style={{ color: "#020617" }}
                        />
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          </Reveal>
        </div>
      </section>

      {/* ── INTRO + FORM ──────────────────────────────────────────── */}
      <section className="relative bg-white pb-10 pt-10 sm:pb-12 sm:pt-14 lg:pb-20 lg:pt-[4.5rem]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute right-[5%] top-12 h-[560px] w-[560px] rounded-full bg-[#EAFBF3] blur-3xl" />
          <div className="absolute left-0 top-20 h-[320px] w-[420px] rounded-full bg-[#F6FBFF] blur-3xl" />
        </div>

        {/* Heading — centered across the full page width on every size. */}
        <div className={`${SHELL} relative`}>
          <Reveal onMount delay={0.12} className="block w-full">
            <h2 className="mx-auto! mt-0! mb-8! w-full! text-center! text-[clamp(2rem,3vw,2.55rem)]! font-extrabold! leading-[1.08]! tracking-tight! text-[#071b3a]! sm:mb-10! lg:whitespace-nowrap">
              <span>Let&rsquo;s Build Better Customer </span>
              <span className="text-[#10b957]">Conversations</span>
            </h2>
          </Reveal>
        </div>

        <div className={`${SHELL} relative grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-stretch lg:gap-6`}>
          {/* LEFT — intro + quick contact */}
          <div className="relative z-10 flex min-w-0 flex-col gap-6 text-left">
            {/* Promo carousel — image left, copy right; rotates every 4.5s */}
             {/* Promo carousel — image left, copy right; rotates every 4.5s */}
<Reveal onMount delay={0.3}>
  <a
    href="#contact-form"
    className="contact-green-border group relative mt-0 flex min-h-[104px] items-center gap-3 overflow-hidden rounded-[14px] border border-[#BDEFD0] bg-[#EAFBF1] py-4 pl-3 pr-4 no-underline! transition-all duration-300 hover:border-green-600 sm:min-h-[128px] sm:gap-5 sm:pl-4 sm:pr-5"
  >
    {/* Image — visible on mobile + desktop */}
    <span className="relative block h-[72px] w-[72px] shrink-0 sm:h-[108px] sm:w-[108px]">
      <AnimatePresence mode="wait">
        <motion.img
          key={promoIndex}
          src={promoSlides[promoIndex].image}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94 }}
          transition={{
            duration: 0.35,
            ease: "easeOut",
          }}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain object-center"
        />
      </AnimatePresence>
    </span>

    {/* Copy */}
    <span className="relative min-w-0 flex-1 text-left text-[0.82rem] leading-snug text-[#0A3622] sm:text-[1.06rem]">
      <AnimatePresence mode="wait">
        <motion.span
          key={promoIndex}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{
            duration: 0.35,
            ease: "easeOut",
          }}
          className="block"
        >
          <strong className="font-extrabold text-[#071B4D]">
            {promoSlides[promoIndex].title}:
          </strong>{" "}

          {promoSlides[promoIndex].copy}

          <span className="ml-1.5 inline-flex items-center gap-1 text-[0.8rem] font-semibold text-green-700 sm:ml-2 sm:text-[1rem]">
            {promoSlides[promoIndex].cta}

            <ArrowRight
              size={16}
              strokeWidth={2.2}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </span>
        </motion.span>
      </AnimatePresence>
    </span>
  </a>
</Reveal>

            {/* Contact information */}
            {/* <h2 className="mt-8! mb-1.5! text-[1.15rem]! sm:mt-9! font-extrabold! tracking-tight! text-[#071B4D]!">
              Contact Information
            </h2>
            <p className="!mb-4 text-[0.9rem] font-normal leading-[1.6] text-[#5B667A]">
              Prefer a direct channel? Each of these reaches a real person on our
              team — no ticket queues.
            </p> */}

            <Reveal delay={0.4} className="relative z-20 block">
              <div className="flex flex-col gap-6">
                {/* Channels */}
                <div className="contact-green-border grid grid-cols-1 overflow-hidden rounded-[18px] border border-[#BDEFD0] bg-white shadow-[0_12px_32px_rgba(15,23,42,0.05)] sm:grid-cols-2">
                  {quickChannels.map(({ icon: Icon, label, value, href }) => {
                    const CardTag = href ? "a" : "div";

                    return (
                      <CardTag
                        key={label}
                        href={href}
                        target={href?.startsWith("http") ? "_blank" : undefined}
                        rel={href?.startsWith("http") ? "noreferrer" : undefined}
                        className="group relative flex items-center gap-3 bg-white px-4 py-3 no-underline! transition-colors duration-200 hover:bg-[#FAFCFF] sm:gap-3.5 sm:px-5 sm:py-[16px]"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] bg-gradient-to-br from-[#EAFBF1] to-[#D8F5E4] text-green-600 transition-all duration-300 group-hover:from-green-600 group-hover:to-[#0da34c] group-hover:text-white sm:h-11 sm:w-11">
                          <Icon size={19} strokeWidth={2.1} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[0.68rem] font-bold uppercase leading-[1.3] tracking-[0.09em] text-[#8494AD] sm:text-[0.76rem]">
                            {label}
                          </span>
                          <span className="mt-1 block break-words text-[0.92rem] font-bold leading-[1.35] text-[#071B4D] sm:text-[1.04rem]">
                            {value}
                          </span>
                        </span>
                        {href && (
                          <ArrowUpRight
                            size={15}
                            strokeWidth={2.2}
                            className="shrink-0 text-[#C3CCDC] opacity-0 transition-all duration-200 group-hover:text-green-600 group-hover:opacity-100"
                          />
                        )}
                      </CardTag>
                    );
                  })}
                </div>

                {/* Offices */}
                <div className="contact-green-border overflow-hidden rounded-[18px] border border-[#BDEFD0] bg-white px-4 py-4 shadow-[0_12px_32px_rgba(15,23,42,0.05)] sm:px-5 sm:py-5">
                  <div className="flex flex-col">
                    {offices.map((office) => (
                      <a
                        key={office.city}
                        href={office.href || mapHrefFor(office.address)}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-3 py-2.5 no-underline! first:pt-0 last:pb-0 sm:gap-3.5 sm:py-3"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] bg-gradient-to-br from-[#EAFBF1] to-[#D8F5E4] text-green-600 transition-all duration-300 group-hover:from-green-600 group-hover:to-[#0da34c] group-hover:text-white sm:h-11 sm:w-11">
                          <MapPin size={17} strokeWidth={2.1} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[0.66rem]! font-bold! uppercase! tracking-[0.08em]! text-green-700! sm:text-[0.72rem]!">
                            {office.tag}
                          </span>
                          <span className="mt-1 block text-[0.82rem]! font-bold! leading-[1.5]! text-[#111827]! sm:text-[0.94rem]!">
                            {office.address}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={15}
                          strokeWidth={2.2}
                          className="shrink-0 text-[#C3CCDC] transition-colors duration-200 group-hover:text-green-600"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Globe — fills the space under the offices card. Mounted
                directly (no Reveal) so no entrance animation can hold it
                at opacity 0; it hides itself below lg. */}
            <div className="[&>*]:!mt-0">
              {/* [&>*] overrides swallow OfficeGlobe's internal margins/padding
                so this gap stays exactly 24px like the rest of the stack. */}
            <div className="mt-6 [&>*]:!mt-0 [&>*]:!pt-0 [&>*]:!mb-0 [&>*]:!pb-0">
              <OfficeGlobe />
            </div>
            </div>
          </div>

          {/* RIGHT — form card */}
          <Reveal
            onMount
            direction="right"
            delay={0.2}
            className="relative z-10 w-full max-w-full min-w-0 max-md:!transform-none"
          >
            <div
              id="contact-form"
              className="contact-form-card w-full max-w-full scroll-mt-28 rounded-[20px] border bg-white p-4 shadow-[0_20px_50px_rgba(15,23,42,0.07)] sm:p-6 lg:p-8"
              style={{
                borderColor: "#BDEFD0",
                outline: "2px solid #BDEFD0",
                outlineOffset: "-2px",
              }}
            >
              {submitted ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAFBF1] text-green-600">
                    <CheckCircle2 size={34} strokeWidth={2} />
                  </span>
                  <h2 className="mt-6! mb-3! text-[1.5rem]! font-extrabold! tracking-tight! text-[#071B4D]!">
                    Thank you for reaching out!
                  </h2>
                  <p className="!mb-0 max-w-[420px] text-[0.98rem] leading-[1.65] text-[#5B667A]">
                    Your enquiry has been received. A member of our team will get in touch
                    with you shortly.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 rounded-[10px]! border-2 border-green-600 bg-green-600 px-6 py-2.5 text-[0.95rem] font-semibold !text-white no-underline! transition-all duration-300 hover:opacity-90"
                    >
                      <CalendarDays size={18} strokeWidth={2} />
                      Book a Product Demo
                    </Link>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center justify-center gap-2 rounded-[10px] border-2 border-green-600 bg-white px-6 py-2.5 text-[0.95rem] font-semibold text-green-600 transition-all duration-300 hover:bg-[#EAFBF1]"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="mt-0! mb-2! text-[1.6rem]! font-extrabold! tracking-tight! text-[#071B4D]! max-md:text-[1.35rem]!">
                    Send us a <span className="text-[#10b957]">message</span>
                  </h2>

                  <div className="mt-3 mb-4 h-px w-full bg-[#DDF4E8] sm:mb-5" />

                  <form onSubmit={handleSubmit} noValidate>
                    {/* Honeypot — invisible to people, filled by bots.
                        Kept off-screen (not display:none) so naive bots still see it. */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[-9999px] top-0 h-px w-px overflow-hidden"
                    >
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={form.website}
                        onChange={updateField("website")}
                      />
                    </div>

                    {/* Enquiry type */}
                    <div className="mb-3">
                      <label className={labelClass} htmlFor="contact-enquiry-type">
                        Enquiry Type
                      </label>
                      <SelectMenu
                        id="contact-enquiry-type"
                        value={form.enquiryType}
                        onChange={(value) => setFieldValue("enquiryType", value)}
                        options={enquiryTypes}
                        placeholder="Select enquiry type"
                        mutedDisplay={form.enquiryType === emptyForm.enquiryType}
                        sheetTitle="Enquiry type"
                      />
                    </div>

                    <div className="grid grid-cols-1 items-start gap-x-5 gap-y-4 sm:grid-cols-2 sm:gap-y-5">
                      <div>
                        <label className={labelClass} htmlFor="contact-first-name">
                          First Name <Required />
                        </label>
                        <input
                          id="contact-first-name"
                          type="text"
                          autoComplete="given-name"
                          maxLength={FIELD_LIMITS.firstName}
                          className={fieldClass(errors.firstName)}
                          placeholder="Rahul"
                          value={form.firstName}
                          onChange={updateField("firstName")}
                        />
                        <FieldError>{errors.firstName}</FieldError>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="contact-last-name">
                          Last Name <Required />
                        </label>
                        <input
                          id="contact-last-name"
                          type="text"
                          autoComplete="family-name"
                          maxLength={FIELD_LIMITS.lastName}
                          className={fieldClass(errors.lastName)}
                          placeholder="Sharma"
                          value={form.lastName}
                          onChange={updateField("lastName")}
                        />
                        <FieldError>{errors.lastName}</FieldError>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="contact-email">
                          Business Email <Required />
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          autoComplete="email"
                          maxLength={FIELD_LIMITS.email}
                          className={fieldClass(errors.email)}
                          placeholder="rahul@yourcompany.com"
                          value={form.email}
                          onChange={updateField("email")}
                        />
                        <FieldError>{errors.email}</FieldError>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="contact-company">
                          Company Name <Required />
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          autoComplete="organization"
                          maxLength={FIELD_LIMITS.company}
                          className={fieldClass(errors.company)}
                          placeholder="Your Company Pvt. Ltd."
                          value={form.company}
                          onChange={updateField("company")}
                        />
                        <FieldError>{errors.company}</FieldError>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="contact-phone">
                          Phone Number <Required />
                        </label>
                        <div className="flex min-w-0 items-stretch">
                          {/* Custom listbox rather than a native select, so each row can show a flag. */}
                          <div ref={countryRef} className="vs-select-menu relative shrink-0">
                            <button
                              type="button"
                              aria-label="Country dialling code"
                              aria-haspopup="listbox"
                              aria-expanded={countryOpen}
                              onClick={() => setCountryOpen((open) => !open)}
                              className={`relative flex h-full cursor-pointer items-center gap-1.5 rounded-l-[10px]! rounded-r-none! border border-r-0 pl-2.5 pr-6 text-[0.8rem] font-semibold transition-colors duration-200 sm:pl-3 sm:pr-7 sm:text-[0.85rem] ${
                                errors.phone
                                  ? "border-[#E4736F] bg-[#FFF8F8] text-[#D93A36]"
                                  : "border-[#BDEFD0] bg-[#F6FDF9] text-[#46536B]"
                              }`}
                            >
                              <Flag code={selectedCountry.code} />
                              <span className="text-[0.74rem] font-medium text-[#071B4D] sm:text-[0.78rem]">
                                {selectedCountry.dial}
                              </span>
                              <ChevronDown
                                size={14}
                                strokeWidth={2.2}
                                className="absolute right-2 top-1/2 -translate-y-1/2 opacity-70"
                              />
                            </button>

                            {isMobile ? (
                              <BottomSheet
                                open={countryOpen}
                                onClose={closeCountry}
                                title="Select country"
                                searchValue={countryQuery}
                                onSearchChange={setCountryQuery}
                                searchPlaceholder="Search country or code"
                              >
                                <ul role="listbox" className="!mb-0 list-none !pl-0">
                                  {filteredCountries.length === 0 ? (
                                    <li className="px-4 py-4 text-[0.85rem] text-[#8494AD]">
                                      No country found.
                                    </li>
                                  ) : (
                                    filteredCountries.map(countryRow)
                                  )}
                                </ul>
                              </BottomSheet>
                            ) : (
                              countryOpen && (
                                <div className="absolute left-0 top-[calc(100%+6px)] z-30 w-[290px] overflow-hidden rounded-[12px] border border-[#BDEFD0] bg-white shadow-[0_18px_40px_rgba(15,23,42,0.14)]">
                                  <div className="border-b border-[#DDF4E8] p-2">
                                    <input
                                      autoFocus
                                      type="text"
                                      value={countryQuery}
                                      onChange={(event) => setCountryQuery(event.target.value)}
                                      placeholder="Search country or code"
                                      autoComplete="off"
                                      className="w-full rounded-[8px] border border-[#BDEFD0] px-2.5 py-2 text-[0.82rem] font-medium text-[#071B4D] outline-none placeholder:font-normal placeholder:text-[#A3AEC2] focus:border-green-600"
                                    />
                                  </div>
                                  <ul
                                    role="listbox"
                                    className="!mb-0 max-h-[240px] list-none overflow-y-auto !pl-0"
                                  >
                                    {filteredCountries.length === 0 ? (
                                      <li className="px-3 py-3 text-[0.8rem] text-[#8494AD]">
                                        No country found.
                                      </li>
                                    ) : (
                                      filteredCountries.map(countryRow)
                                    )}
                                  </ul>
                                </div>
                              )
                            )}
                          </div>
                          <input
                            id="contact-phone"
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            maxLength={NSN_LENGTH[form.country] || NSN_MAX}
                            className={`${fieldClass(errors.phone)} min-w-0 flex-1 rounded-l-none! rounded-r-[10px]!`}
                            placeholder={
                              NSN_LENGTH[form.country]
                                ? `${NSN_LENGTH[form.country]}-digit mobile number`
                                : "Mobile number"
                            }
                            value={form.phone}
                            onChange={updatePhone}
                          />
                        </div>
                        <FieldError>{errors.phone}</FieldError>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="contact-job-title">
                          Job Title
                        </label>
                        <SelectMenu
                          id="contact-job-title"
                          value={form.jobTitle}
                          onChange={(title) => setFieldValue("jobTitle", title)}
                          options={jobTitles}
                          placeholder="Select your role"
                          sheetTitle="Job title"
                        />
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="contact-product">
                          Product Interest <Required />
                        </label>
                        <SelectMenu
                          id="contact-product"
                          value={form.product}
                          onChange={(product) => setFieldValue("product", product)}
                          options={productInterests}
                          placeholder="What are you interested in?"
                          sheetTitle="Product interest"
                          hasError={errors.product}
                        />
                        <FieldError>{errors.product}</FieldError>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="contact-volume">
                          Expected Monthly Message Volume
                        </label>
                        <SelectMenu
                          id="contact-volume"
                          value={form.volume}
                          onChange={(volume) => setFieldValue("volume", volume)}
                          options={volumeRanges}
                          placeholder="Select volume range"
                          sheetTitle="Monthly volume"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className={labelClass} htmlFor="contact-use-case">
                          Tell Us About Your Use Case
                        </label>
                        <textarea
                          id="contact-use-case"
                          rows={4}
                          maxLength={FIELD_LIMITS.useCase}
                          className={`${inputClass} resize-y leading-[1.7]`}
                          placeholder="For example, we run an e-commerce business and want to send order updates and promotional campaigns through WhatsApp. We are also looking to automate customer support."
                          value={form.useCase}
                          onChange={updateField("useCase")}
                        />
                      </div>
                    </div>

                    <div className="mt-3">
                      <label
                        className={`contact-consent-box flex cursor-pointer items-start rounded-[10px] border p-3 transition-colors duration-200 ${
                          errors.consent
                            ? "border-[#E4736F] bg-[#FFF8F8]"
                            : "border-[#BDEFD0] bg-[#FAFCFF]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="mt-0.5 mr-3! h-4 w-4 shrink-0 accent-green-600"
                          checked={form.consent}
                          onChange={updateField("consent")}
                        />
                        <span className="text-[0.78rem] font-normal leading-[1.55] text-[#6B7688]">
                          I agree to receive product updates, offers, and communications from
                          Vertex Suite. I can unsubscribe at any time.
                        </span>
                      </label>
                      <FieldError>{errors.consent}</FieldError>
                    </div>

                    {/* reCAPTCHA v3 has no visible widget — once enabled,
                        Google shows its own badge at the bottom-right. */}

                    {errorCount > 0 && (
                      <div
                        role="alert"
                        className="mt-3 flex items-start gap-3 rounded-[10px] border border-[#F2C7C5] bg-[#FFF6F6] px-4 py-3.5"
                      >
                        <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[#D93A36]">
                          <AlertCircle size={16} strokeWidth={2.4} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[0.82rem] font-semibold leading-[1.4] text-[#B3312D]">
                            {errorCount === 1
                              ? "1 field needs your attention"
                              : `${errorCount} fields need your attention`}
                          </span>
                          <span className="mt-0.5 block text-[0.76rem] font-normal leading-[1.5] text-[#9B4340]">
                            Please review the fields highlighted in red above, then submit again.
                          </span>
                        </span>
                      </div>
                    )}

                    {submitError && (
                      <div
                        role="alert"
                        className="mt-3 flex items-start gap-3 rounded-[10px] border border-[#F2C7C5] bg-[#FFF6F6] px-4 py-3.5"
                      >
                        <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[#D93A36]">
                          <AlertCircle size={16} strokeWidth={2.4} />
                        </span>
                        <span className="min-w-0 text-[0.82rem] font-medium leading-[1.5] text-[#B3312D]">
                          {submitError}
                        </span>
                      </div>
                    )}

                    <div className="mt-5 flex flex-col items-stretch gap-3 border-t border-[#DDF4E8] pt-4! sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex justify-center leading-none! text-[0.82rem]! font-medium! text-[#111827] underline underline-offset-4 transition-colors duration-200 hover:text-green-600 sm:shrink-0 sm:justify-start"
                      >
                        Reset form
                      </button>

                      <button
                        type="submit"
                        disabled={submitting}
                        className={`inline-flex w-full items-center justify-center gap-2 rounded-[14px]! border-2 border-green-600 px-6 py-2.5 text-[0.85rem]! font-semibold! tracking-[0.01em] transition-all duration-300 sm:w-auto sm:shrink-0 ${
                          formComplete || submitting
                            ? "bg-green-600 text-white shadow-[0_8px_20px_rgba(16,185,87,0.22)] hover:bg-[#0da34c]"
                            : "bg-white text-green-600 hover:bg-[#EAFBF1]"
                        } ${submitting ? "cursor-wait opacity-90" : ""}`}
                      >
                        {submitting && (
                          <Loader2 size={15} strokeWidth={2.4} className="animate-spin" />
                        )}
                        {submitting ? "Sending…" : "Submit Enquiry"}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CLIENTS ───────────────────────────────────────────────── */}
      <section className="border-y border-[#E8EDF6] bg-[#FAFCFF]">
        <div className={`${SHELL} py-10 sm:py-14`}>
          <Reveal>
            <div className="mx-auto max-w-[760px] text-center">
              <div className="flex items-center gap-5">
                <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D6DEEC]" />
                <h2 className="mt-0! mb-0! text-[clamp(1.5rem,2.4vw,1.95rem)]! font-extrabold! leading-[1.2]! tracking-tight! text-[#071B4D]!">
                  Trusted by enterprises &amp;{" "}
                  <span className="text-[#10b957]">government teams</span>
                </h2>
                <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D6DEEC]" />
              </div>
              {/* <p className="!mx-auto !mb-0 mt-2.5 max-w-[520px] text-[0.9rem] font-normal leading-[1.6] text-[#5B667A]">
                From listed enterprises to state departments running citizen services —
                on the same platform.
              </p> */}
            </div>
          </Reveal>

          {/* Auto-scrolling logo marquee — hover to pause. */}
          <div className="vs-marquee-zone relative mt-14 overflow-hidden sm:mt-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FAFCFF] to-transparent sm:w-28"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FAFCFF] to-transparent sm:w-28"
            />
            <div
              className="vs-marquee-track flex w-max items-center"
              style={{ animation: "vs-marquee-x 26s linear infinite" }}
            >
              {[...clients, ...clients].map((client, index) => (
                <div key={`${client.name}-${index}`} className="mr-16 shrink-0 sm:mr-24">
                  <ClientLogo {...client} />
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ── REVIEWS — summary left, staggered columns right ───────── */}
      <section className="bg-white">
        <div className={`${SHELL} grid grid-cols-1 items-start gap-8 py-12 sm:pb-8 sm:pt-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.35fr)] lg:gap-10 lg:pb-8 lg:pt-20`}>
          {/* LEFT — Amazon-style rating summary */}
          <Reveal direction="left" className="w-full max-w-full min-w-0 max-md:!transform-none">
            <div className="w-full max-w-full min-w-0 lg:sticky lg:top-28">
              <h2 className="mt-0! mb-3! text-center! lg:text-left! text-[clamp(1.5rem,2.4vw,1.95rem)]! font-extrabold! leading-[1.2]! tracking-tight! text-[#071B4D]!">
                Every quote is from a team running {" "}
                <span className="text-[#10b957]">production traffic</span>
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
                    <Stars count={5} size={17} />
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

          {/* RIGHT — dual auto-scroll columns inside one card: left runs
              up, right runs down; 5 unique reviews per column. Hover or
              touch pauses both. */}
          <div
            className={`vs-marquee-zone relative mt-6 min-w-0 ${
              reviewsPaused ? "vs-marquee-paused" : ""
            }`}
            onMouseEnter={() => setReviewsPaused(true)}
            onMouseLeave={() => setReviewsPaused(false)}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setReviewsPaused(true);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setReviewsPaused(false);
            }}
            onTouchStart={() => setReviewsPaused(true)}
            onTouchMove={() => setReviewsPaused(false)}
            onTouchEnd={() => setReviewsPaused(false)}
            onTouchCancel={() => setReviewsPaused(false)}
            onWheel={() => setReviewsPaused(false)}
          >
              {/* Fade masks so cards dissolve at the edges. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:hidden"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white/90 to-transparent sm:hidden"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-10 bg-gradient-to-b from-white to-transparent sm:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden h-8 bg-gradient-to-t from-white/90 to-transparent sm:block"
              />

              <div className="grid h-[640px] grid-cols-1 grid-rows-[312px_312px] gap-4 sm:h-[520px] sm:grid-cols-2 sm:grid-rows-1 lg:h-[590px]">
                {/* Mobile maps the up column to left movement. */}
                <ReviewTrack
                  items={reviewsLeft}
                  direction="left"
                  duration={44}
                  className="sm:hidden"
                  orientation="horizontal"
                  paused={reviewsPaused}
                />
                {/* Mobile maps the down column to right movement. */}
                <ReviewTrack
                  items={reviewsRight}
                  direction="right"
                  duration={52}
                  className="sm:hidden"
                  orientation="horizontal"
                  paletteOffset={5}
                  paused={reviewsPaused}
                />
                <ReviewTrack
                  items={reviewsLeft}
                  direction="up"
                  duration={44}
                  className="hidden sm:block"
                  paused={reviewsPaused}
                />
                <ReviewTrack
                  items={reviewsRight}
                  direction="down"
                  duration={52}
                  className="hidden sm:block pt-10"
                  paletteOffset={5}
                  paused={reviewsPaused}
                />
              </div>
          </div>
        </div>
      </section>

      {/* ── STATS ──────────────────────────────────────────────────── */}
      <section className="bg-white">
        <div className={`${SHELL} pt-0 pb-10 sm:pb-14`}>
          <div
            className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
            aria-label="Vertex Suite platform statistics"
          >
            {contactStats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center gap-2.5 rounded-[16px] border border-[#BDEFD0] bg-white px-3 py-4 text-center shadow-[0_10px_28px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center sm:justify-center sm:gap-3.5 sm:px-4 sm:py-[18px] sm:text-left"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAFBF1] text-[1.05rem] text-green-600 ring-4 ring-[#F3FCF7] sm:h-12 sm:w-12 sm:text-[1.15rem]">
                  <Icon />
                </span>
                <span className="min-w-0 sm:text-left">
                  <span className="block text-[1.2rem] font-extrabold leading-none tracking-tight text-[#071B4D] sm:text-left sm:text-[1.4rem]">
                    {value}
                  </span>
                  <span className="mt-1 block whitespace-nowrap text-[0.72rem] font-semibold leading-[1.35] text-[#5B667A] sm:text-left sm:text-[0.82rem]">
                    {label}
                  </span>
                </span>
              </div>
            ))}
          </div>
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

// import React, { useEffect, useRef, useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import Reveal from "../components/Reveal";
// import Link from "../components/AppLink";
// import {
//   ArrowRight,
//   Award,
//   Bot,
//   CalendarCheck,
//   CheckCircle2,
//   ChevronDown,
//   CircleDollarSign,
//   Eye,
//   FileUp,
//   Headphones,
//   Headset,
//   Loader2,
//   Mail,
//   Megaphone,
//   MessageSquareText,
//   MousePointerClick,
//   ReceiptText,
//   Send,
//   Settings,
//   ShieldCheck,
//   ShoppingBag,
//   Star,
//   Target,
//   ThumbsUp,
//   UploadCloud,
//   Users,
//   X,
//   Zap,
// } from "lucide-react";
// import {
//   FaFacebookMessenger,
//   FaGoogle,
//   FaInstagram,
//   FaLinkedinIn,
//   FaTelegram,
//   FaWhatsapp,
//   FaYoutube,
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
// @keyframes vs-marquee-x-reverse {
//   from { transform: translateX(-50%); } to { transform: translateX(0); }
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
// @media (prefers-reduced-motion: reduce) {
//   .vs-anim, .vs-marquee-track { animation: none !important; }
// }
// `;

// /* Orbiting platform icons — angle in degrees, ring: outer/inner. */
// const orbitIcons = [
//   { icon: FaWhatsapp, label: "WhatsApp", angle: -90, ring: "outer", color: "#25D366" },
//   { icon: FaInstagram, label: "Instagram", angle: -35, ring: "outer", color: "#E1306C" },
//   { icon: FaGoogle, label: "Google Ads", angle: 20, ring: "outer", color: "#4285F4" },
//   { icon: FaYoutube, label: "YouTube", angle: 75, ring: "outer", color: "#FF0000" },
//   { icon: FaFacebookMessenger, label: "Messenger", angle: 130, ring: "outer", color: "#0084FF" },
//   { icon: FaLinkedinIn, label: "LinkedIn", angle: 185, ring: "outer", color: "#0A66C2" },
//   { icon: Mail, label: "Email", angle: -145, ring: "inner", color: "#047857" },
//   { icon: MessageSquareText, label: "SMS & RCS", angle: 35, ring: "inner", color: "#071B4D" },
//   { icon: FaTelegram, label: "Telegram", angle: 145, ring: "inner", color: "#229ED9" },
// ];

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

// /* Why Vertex Suite — slides for the vertical carousel. */
// /* Why Vertex Suite — expandable vertical panels (fruits-accordion
//    style). `word` is the giant background word on the open panel. */
// const whyCards = [
//   {
//     title: "One inbox",
//     word: "Unified",
//     copy: "WhatsApp, Instagram, email, SMS and web chat land in a single shared inbox — one context, one history, no tab-hopping between five dashboards.",
//     icon: Users,
//     bg: "#10b957",
//     soft: "rgba(255,255,255,0.16)",
//     text: "#FFFFFF",
//     sub: "rgba(255,255,255,0.82)",
//     word_color: "rgba(255,255,255,0.16)",
//   },
//   {
//     title: "Meta Partner",
//     word: "Official",
//     copy: "Verified APIs, priority template approvals and early access to platform features — you build on official rails, not workarounds.",
//     icon: ShieldCheck,
//     bg: "#071B4D",
//     soft: "rgba(255,255,255,0.12)",
//     text: "#FFFFFF",
//     sub: "rgba(255,255,255,0.72)",
//     word_color: "rgba(124,240,180,0.14)",
//   },
//   {
//     title: "AI that acts",
//     word: "Agents",
//     copy: "Agents that qualify leads, book slots, take payments and hand off to humans with full context — trained on your own data.",
//     icon: Bot,
//     bg: "#FCE96A",
//     soft: "rgba(7,27,77,0.08)",
//     text: "#071B4D",
//     sub: "rgba(7,27,77,0.72)",
//     word_color: "rgba(7,27,77,0.1)",
//   },
//   {
//     title: "Live in days",
//     word: "Fast",
//     copy: "Approvals, migration and templates handled end to end by a named specialist. Most teams send their first campaign within a week.",
//     icon: Zap,
//     bg: "#14B8A6",
//     soft: "rgba(255,255,255,0.16)",
//     text: "#FFFFFF",
//     sub: "rgba(255,255,255,0.82)",
//     word_color: "rgba(255,255,255,0.16)",
//   },
//   {
//     title: "Gov-grade",
//     word: "Reliable",
//     copy: "The same stack runs state helplines through festival-season peaks — India-hosted, audit-logged, DPA-backed.",
//     icon: Award,
//     bg: "#F59E0B",
//     soft: "rgba(255,255,255,0.18)",
//     text: "#FFFFFF",
//     sub: "rgba(255,255,255,0.85)",
//     word_color: "rgba(255,255,255,0.18)",
//   },
// ];

// /* Achievements & recognitions — real credentials, keep audited. */
// const achievements = [
//   { title: "Meta Business Partner", detail: "Verified WhatsApp & Instagram APIs", logo: "/assets/images/achievements/meta.webp" },
//   { title: "CHiPS Empanelment", detail: "Govt. of Chhattisgarh — messaging & chatbots", logo: "/assets/images/achievements/chips.webp" },
//   { title: "MeitY Recognition", detail: "AI Impact Summit 2026", logo: "/assets/images/achievements/meity.webp" },
//   { title: "NVIDIA Inception", detail: "AI startup program", logo: "/assets/images/achievements/nvidia.webp" },
//   { title: "STPI × MeitY NGIS", detail: "Next-Gen Incubation Scheme, 2024", logo: "/assets/images/achievements/stpi.webp" },
//   { title: "IIIT Delhi IIC", detail: "Innovation & Incubation Centre", logo: "/assets/images/achievements/iiitd.webp" },
//   { title: "IIM Lucknow EIC", detail: "Enterprise Incubation Centre", logo: "/assets/images/achievements/iiml.webp" },
//   { title: "Salesforce Partner", detail: "Partner ecosystem association", logo: "/assets/images/achievements/salesforce.webp" },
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
//         className={`vs-marquee-track flex ${isHorizontal ? "w-max flex-row items-stretch" : "flex-col"}`}
//         style={{
//           animation: isHorizontal
//             ? `${direction === "right" ? "vs-marquee-x-reverse" : "vs-marquee-x"} ${duration}s linear infinite`
//             : `${direction === "up" ? "vs-marquee-up" : "vs-marquee-down"} ${duration}s linear infinite`,
//           animationPlayState: paused ? "paused" : "running",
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
//       className={`relative w-full overflow-hidden rounded-[16px] border border-[#E2E8F3] ${className}`}
//       style={{ background: "linear-gradient(135deg, #dcfce7 0%, #EAFBF1 60%, #d9f3ff 100%)" }}
//     >
//       {!failed && (
//         <img
//           src={src}
//           alt={alt}
//           loading="lazy"
//           onError={() => setFailed(true)}
//           className="absolute inset-0 h-full w-full object-cover"
//         />
//       )}
//     </div>
//   );
// }

// /* Achievement logo with Award fallback. */
// function AchievementLogo({ logo, title }) {
//   const [failed, setFailed] = useState(false);

//   if (failed || !logo) {
//     return (
//       <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAFBF1] text-green-600 ring-4 ring-[#F3FCF7]">
//         <Award size={19} strokeWidth={2.1} />
//       </span>
//     );
//   }

//   return (
//     <img
//       src={logo}
//       alt={title}
//       loading="lazy"
//       onError={() => setFailed(true)}
//       className="h-11 w-auto max-w-[140px] object-contain"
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
//     <span className="relative block h-[1.35em] overflow-hidden">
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
//     name: "Founder Name", // TODO: real name
//     role: "Co-founder & CEO",
//     bio: "Product and partnerships — the reason enterprise and government teams trust the platform.",
//     linkedin: "https://www.linkedin.com/", // TODO
//   },
//   {
//     name: "Founder Name", // TODO: real name
//     role: "Co-founder & CTO",
//     bio: "Architecture and AI — the reason it holds up at festival-season scale.",
//     linkedin: "https://www.linkedin.com/", // TODO
//   },
// ];

// /* Center logo — falls back to a monogram if the file is missing. */
// function CenterLogo() {
//   const [failed, setFailed] = useState(false);

//   return (
//     <div className="absolute left-1/2 top-1/2 z-10 flex h-[96px] w-[96px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[24px] border border-[#BDEFD0] bg-white shadow-[0_18px_44px_rgba(16,185,87,0.25)] sm:h-[118px] sm:w-[118px]">
//     {failed ? (
//         <span className="text-[2.4rem] font-extrabold tracking-tight text-green-600 sm:text-[2.8rem]">
//           V
//         </span>
//       ) : (
//         <img
//           src="/assets/images/vertex-logo.png"
//           alt="Vertex Suite"
//           onError={() => setFailed(true)}
//           className="h-[64%] w-[64%] object-contain"
//         />
//       )}
//     </div>
//   );
// }

// /* The hero visual: pulsing rings + orbiting platform icons. */
// function OrbitVisual() {
//   return (
//     <div className="relative mx-auto mt-10 h-[300px] w-[300px] select-none sm:mt-12 sm:h-[400px] sm:w-[400px] lg:h-[440px] lg:w-[440px]">
//       {/* Pulsing rings from the center */}
//       {[0, 1, 2].map((ring) => (
//         <span
//           key={ring}
//           aria-hidden="true"
//           className="vs-anim absolute inset-0 rounded-full border-2 border-green-600/35 bg-[#10b957]/[0.05]"
//           style={{ animation: `vs-pulse 3.2s ease-out ${ring * 1.05}s infinite` }}
//         />
//       ))}

//       {/* Static dashed orbit tracks */}
//       <span
//         aria-hidden="true"
//         className="absolute inset-[6%] rounded-full border border-dashed border-green-600/30"
//       />
//       <span
//         aria-hidden="true"
//         className="absolute inset-[26%] rounded-full border border-dashed border-green-600/20"
//       />

//       {/* Rotating icon layer — icons revolve, counter-rotate to stay upright */}
//       <div
//         className="vs-anim absolute inset-0"
//         style={{ animation: "vs-orbit 46s linear infinite" }}
//       >
//         {orbitIcons.map(({ icon: Icon, label, angle, ring, color }, index) => {
//           const radius = ring === "outer" ? 44 : 24; // % from center
//           const rad = (angle * Math.PI) / 180;
//           const left = 50 + radius * Math.cos(rad);
//           const top = 50 + radius * Math.sin(rad);

//           return (
//             <span
//               key={label}
//               className="absolute"
//               style={{
//                 left: `${left}%`,
//                 top: `${top}%`,
//                 transform: "translate(-50%, -50%)",
//               }}
//             >
//               <span
//                 className="vs-anim block"
//                 style={{ animation: "vs-orbit-rev 46s linear infinite" }}
//               >
//                 <span
//                   title={label}
//                   className="vs-anim flex h-11 w-11 items-center justify-center rounded-[14px] border border-[#E2E8F3] bg-white text-[1.15rem] shadow-[0_10px_26px_rgba(15,23,42,0.12)] sm:h-[52px] sm:w-[52px] sm:text-[1.35rem]"
//                   style={{ color, animation: `vs-float 3.6s ease-in-out ${index * 0.35}s infinite` }}
//                 >
//                   <Icon />
//                 </span>
//               </span>
//             </span>
//           );
//         })}
//       </div>

//       <CenterLogo />
//     </div>
//   );
// }

// /* ── Page ──────────────────────────────────────────────────────── */
// export default function About() {
//   const [reviewsPaused, setReviewsPaused] = useState(false);
//   const [achIndex, setAchIndex] = useState(0);

//   /* Recognition showcase auto-advances every 4.2s. */
//   useEffect(() => {
//     const timer = window.setInterval(() => {
//       setAchIndex((current) => (current + 1) % achievements.length);
//     }, 4200);
//     return () => window.clearInterval(timer);
//   }, []);
//   const reviewsResumeTimer = useRef(null);

//   const pauseReviews = () => {
//     if (reviewsResumeTimer.current) window.clearTimeout(reviewsResumeTimer.current);
//     setReviewsPaused(true);
//   };

//   const resumeReviewsAfter = (delay) => {
//     if (reviewsResumeTimer.current) window.clearTimeout(reviewsResumeTimer.current);
//     reviewsResumeTimer.current = window.setTimeout(() => setReviewsPaused(false), delay);
//   };

//   useEffect(
//     () => () => {
//       if (reviewsResumeTimer.current) window.clearTimeout(reviewsResumeTimer.current);
//     },
//     []
//   );

//   return (
//     <main className="about-page min-h-screen overflow-hidden bg-white">
//       <style>{ABOUT_CSS}</style>

//       {/* ── HERO — green band, pulsing center, orbiting platforms ── */}
//       <section className="relative overflow-hidden bg-[#EAFBF1]">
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

//         <div className={`${SHELL} relative pb-14 pt-10 text-center sm:pb-16 sm:pt-14`}>
//           <Reveal onMount delay={0.08}>
//             <h1 className="mx-auto! mt-0! mb-0! max-w-[880px] text-[clamp(2.1rem,4.6vw,3rem)]! font-extrabold! leading-[1.1]! tracking-tight! text-[#071B4D]!">
//               One platform for every{" "}
//               <span className="text-[#10b957]">customer conversation</span>
//             </h1>
//           </Reveal>

//           <Reveal onMount delay={0.18}>
//             <p className="!mx-auto !mb-0 mt-4 max-w-[640px] text-[1rem] font-normal leading-[1.65] text-[#5B667A] sm:text-[1.05rem]">
//               Vertex Suite connects your business to customers on WhatsApp,
//               Instagram, email, SMS and every channel in between — and runs
//               marketing, commerce, support and AI agents on top of them.
//             </p>
//           </Reveal>

//           <Reveal onMount delay={0.26}>
//             <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
//               <Link
//                 to="/contact"
//                 className="inline-flex items-center justify-center gap-2 rounded-[10px]! border-2 border-green-600 bg-green-600 px-6 py-2.5 text-[0.9rem] font-semibold !text-white no-underline! transition-all duration-300 hover:opacity-90"
//               >
//                 Talk to our team
//                 <ArrowRight size={16} strokeWidth={2.4} />
//               </Link>
//               <Link
//                 to="/pricing"
//                 className="inline-flex items-center justify-center gap-2 rounded-[10px] border-2 border-green-600 bg-white px-6 py-2.5 text-[0.9rem] font-semibold text-green-600 no-underline! transition-all duration-300 hover:bg-[#EAFBF1]"
//               >
//                 See pricing
//               </Link>
//             </div>
//           </Reveal>

//           {/* Pulsing centre + orbiting platforms */}
//           <Reveal onMount delay={0.34}>
//             <OrbitVisual />
//           </Reveal>
//         </div>
//       </section>

//       {/* ── LEADERSHIP + VISION & MISSION ─────────────────────────── */}
//       <section className="bg-white">
//         <div className={`${SHELL} pt-12 sm:pt-16`}>
//           <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
//             {/* LEFT — animated headline + founders */}
//             <Reveal direction="left">
//               <h2 className="mt-0! mb-0! text-[clamp(1.7rem,3vw,2.4rem)]! font-extrabold! leading-[1.22]! tracking-tight! text-[#071B4D]!">
//                 Visionary leadership that transforms ideas into
//                 <RotatingWords />
//               </h2>

//               {/* Founders */}
//               <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 {founders.map(({ name, role, bio, linkedin }) => (
//                   <div
//                     key={role}
//                     className="group flex h-full flex-col rounded-[18px] border border-[#E2E8F3] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-green-600/30 hover:shadow-[0_18px_40px_rgba(16,185,87,0.12)]"
//                   >
//                     <div className="flex items-center gap-3.5">
//                       <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#10b957] to-[#047857] text-[1.05rem] font-extrabold text-white shadow-[0_10px_26px_rgba(16,185,87,0.3)]">
//                         {initialsOf(name)}
//                       </span>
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
//       <section className="bg-white">
//         <div className={`${SHELL} pt-12 sm:pt-16`}>
//           <Reveal>
//             <div className="mx-auto max-w-[720px] text-center">
//               <h2 className="mt-0! mb-3! text-[clamp(1.5rem,2.4vw,1.95rem)]! font-extrabold! leading-[1.2]! tracking-tight! text-[#071B4D]!">
//                 Why teams pick <span className="text-[#10b957]">Vertex Suite</span>
//               </h2>
//             </div>
//           </Reveal>

//           <Reveal>
//             <div className="mt-8">
//               <WhyExpandable />
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* ── CAPABILITIES — everything, on every platform ──────────── */}
//       <section className="bg-white">
//         <div className={`${SHELL} py-12 sm:py-16`}>
//           <Reveal>
//             <div className="mx-auto max-w-[720px] text-center">
//               <h2 className="mt-0! mb-3! text-[clamp(1.5rem,2.4vw,1.95rem)]! font-extrabold! leading-[1.2]! tracking-tight! text-[#071B4D]!">
//                 Everything your business does,{" "}
//                 <span className="text-[#10b957]">on every platform</span>
//               </h2>
//               <p className="!mb-0 text-[0.95rem] font-normal leading-[1.65] text-[#5B667A]">
//                 The same suite powers each channel — build a flow once, and it
//                 works wherever your customers message you.
//               </p>
//             </div>
//           </Reveal>

//           <Reveal>
//             <div className="mt-9">
//               <CapabilityDiagram />
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* ── IMPACT — collage + copy + stats strip ─────────────────── */}
//       <section className="border-y border-[#E8EDF6] bg-[#FAFCFF]">
//         <div className={`${SHELL} py-12 sm:py-16`}>
//           <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
//             {/* Photo collage — staggered 2×2 like the reference */}
//             <Reveal direction="left">
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="flex flex-col gap-4 pt-8">
//                   <AboutPhoto
//                     src="/assets/images/about/about-1.webp"
//                     alt="Team working with a client"
//                     className="h-[170px] sm:h-[190px]"
//                   />
//                   <AboutPhoto
//                     src="/assets/images/about/about-3.webp"
//                     alt="Customer chatting with a business"
//                     className="h-[130px] sm:h-[150px]"
//                   />
//                 </div>
//                 <div className="flex flex-col gap-4">
//                   <AboutPhoto
//                     src="/assets/images/about/about-2.webp"
//                     alt="Support specialist on a call"
//                     className="h-[190px] sm:h-[210px]"
//                   />
//                   <AboutPhoto
//                     src="/assets/images/about/about-4.webp"
//                     alt="Dashboard in use"
//                     className="h-[150px] sm:h-[170px]"
//                   />
//                 </div>
//               </div>
//             </Reveal>

//             {/* Copy + mini features + CTA */}
//             <Reveal direction="right">
//               <span className="mb-2 block text-[0.7rem] font-bold uppercase tracking-[0.12em] text-green-600">
//                 The impact so far
//               </span>
//               <h2 className="mt-0! mb-4! text-[clamp(1.5rem,2.4vw,1.95rem)]! font-extrabold! leading-[1.25]! tracking-tight! text-[#071B4D]!">
//                 Built in India, for how{" "}
//                 <span className="text-[#10b957]">India talks business</span>
//               </h2>
//               <p className="!mb-3 text-[0.96rem] font-normal leading-[1.75] text-[#46536B]">
//                 Vertex Suite is built by Atmik Bharat Engineering — a Meta Business
//                 Partner working with enterprises and government departments across
//                 the country. For Indian customers, the chat thread is the storefront,
//                 the support desk and the payment counter, all at once.
//               </p>
//               <p className="!mb-6 text-[0.96rem] font-normal leading-[1.75] text-[#46536B]">
//                 So we built the whole stack around it — verified APIs, AI agents,
//                 payments and reporting.
//               </p>

//               <div className="mb-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
//                 <div className="flex items-start gap-3.5">
//                   <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#EAFBF1] text-green-600">
//                     <ShieldCheck size={20} strokeWidth={2.1} />
//                   </span>
//                   <span className="min-w-0">
//                     <span className="block text-[0.98rem] font-extrabold tracking-tight text-[#071B4D]">
//                       India-hosted data
//                     </span>
//                     <span className="mt-1 block text-[0.84rem] font-normal leading-[1.55] text-[#5B667A]">
//                       Encryption, audit logs and signed DPAs by default.
//                     </span>
//                   </span>
//                 </div>
//                 <div className="flex items-start gap-3.5">
//                   <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#EAFBF1] text-green-600">
//                     <Headset size={20} strokeWidth={2.1} />
//                   </span>
//                   <span className="min-w-0">
//                     <span className="block text-[0.98rem] font-extrabold tracking-tight text-[#071B4D]">
//                       Named specialist
//                     </span>
//                     <span className="mt-1 block text-[0.84rem] font-normal leading-[1.55] text-[#5B667A]">
//                       A real person owns your setup and answers in 24 hours.
//                     </span>
//                   </span>
//                 </div>
//               </div>

//               <Link
//                 to="/contact"
//                 className="inline-flex items-center justify-center gap-2 rounded-[10px]! border-2 border-green-600 bg-green-600 px-6 py-2.5 text-[0.9rem] font-semibold !text-white no-underline! transition-all duration-300 hover:opacity-90"
//               >
//                 Contact us
//                 <ArrowRight size={16} strokeWidth={2.4} />
//               </Link>
//             </Reveal>
//           </div>

//           {/* Stats — one block per number */}
//           <Reveal>
//             <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
//               {[
//                 { icon: Send, value: "100M+", label: "Messages Delivered" },
//                 { icon: ShieldCheck, value: "99.9%", label: "Platform Uptime" },
//                 { icon: Users, value: "500+", label: "Businesses Trust Us" },
//                 { icon: Headphones, value: "24×7", label: "Priority Support" },
//               ].map(({ icon: Icon, value, label }) => (
//                 <div
//                   key={label}
//                   className="flex flex-col items-center justify-center gap-2.5 rounded-[16px] border border-[#BDEFD0] bg-white px-3 py-5 text-center shadow-[0_10px_28px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(16,185,87,0.12)] sm:flex-row sm:justify-center sm:gap-3.5 sm:text-left"
//                 >
//                   <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAFBF1] text-green-600 ring-4 ring-[#F3FCF7] sm:h-12 sm:w-12">
//                     <Icon size={19} strokeWidth={2} />
//                   </span>
//                   <span className="min-w-0">
//                     <span className="block text-[1.25rem] font-extrabold leading-none tracking-tight text-[#071B4D] sm:text-[1.4rem]">
//                       {value}
//                     </span>
//                     <span className="mt-1 block whitespace-nowrap text-[0.72rem] font-semibold text-[#5B667A] sm:text-[0.8rem]">
//                       {label}
//                     </span>
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* ── ACHIEVEMENTS — auto-scrolling logo carousel ───────────── */}
//       <section className="bg-white">
//         <div className={`${SHELL} py-12 sm:py-16`}>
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
//                 <div className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2">
//                   <span
//                     aria-hidden="true"
//                     className="vs-anim absolute left-1/2 top-1/2 h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white/25"
//                     style={{ animation: "vs-pulse 2.8s ease-out infinite" }}
//                   />
//                   <AnimatePresence mode="wait">
//                     <motion.span
//                       key={achIndex}
//                       initial={{ opacity: 0, scale: 0.9 }}
//                       animate={{ opacity: 1, scale: 1 }}
//                       exit={{ opacity: 0, scale: 0.9 }}
//                       transition={{ duration: 0.3, ease: "easeOut" }}
//                       className="relative flex h-[110px] w-[110px] items-center justify-center rounded-[24px] bg-white p-4 shadow-[0_18px_44px_rgba(0,0,0,0.3)]"
//                     >
//                       <AchievementLogo
//                         logo={achievements[achIndex].logo}
//                         title={achievements[achIndex].title}
//                       />
//                     </motion.span>
//                   </AnimatePresence>
//                 </div>

//                 {/* Bottom overlay card — title, detail, dots (reference style) */}
//                 <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-[16px] bg-white p-4 shadow-[0_14px_36px_rgba(0,0,0,0.22)] sm:inset-x-5 sm:bottom-5">
//                   <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-[12px] border border-[#EDF1F8] bg-[#FAFCFF] p-1.5">
//                     <AchievementLogo
//                       logo={achievements[achIndex].logo}
//                       title={achievements[achIndex].title}
//                     />
//                   </span>
//                   <AnimatePresence mode="wait">
//                     <motion.span
//                       key={achIndex}
//                       initial={{ opacity: 0, y: 6 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       exit={{ opacity: 0, y: -6 }}
//                       transition={{ duration: 0.28, ease: "easeOut" }}
//                       className="min-w-0 flex-1"
//                     >
//                       <span className="block truncate text-[0.98rem] font-extrabold leading-[1.3] tracking-tight text-[#071B4D]">
//                         {achievements[achIndex].title}
//                       </span>
//                       <span className="mt-0.5 block text-[0.78rem] font-medium leading-[1.45] text-[#8494AD]">
//                         {achievements[achIndex].detail}
//                       </span>
//                     </motion.span>
//                   </AnimatePresence>

//                   {/* Vertical dots */}
//                   <span className="flex shrink-0 flex-col items-center gap-1.5 pl-1">
//                     {achievements.map((item, index) => (
//                       <button
//                         key={item.title}
//                         type="button"
//                         aria-label={`Show ${item.title}`}
//                         onClick={() => setAchIndex(index)}
//                         className={`w-1.5 cursor-pointer rounded-full transition-all duration-300 ${
//                           index === achIndex ? "h-5 bg-green-600" : "h-1.5 bg-[#D3DBEA] hover:bg-green-600/50"
//                         }`}
//                       />
//                     ))}
//                   </span>
//                 </div>
//               </div>
//             </Reveal>

//             {/* RIGHT — content */}
//             <Reveal direction="right">
//               <span className="mb-2 block text-[0.7rem] font-bold uppercase tracking-[0.12em] text-green-600">
//                 Recognitions
//               </span>
//               <h2 className="mt-0! mb-4! text-[clamp(1.5rem,2.4vw,1.95rem)]! font-extrabold! leading-[1.25]! tracking-tight! text-[#071B4D]!">
//                 Recognised by the ecosystem we{" "}
//                 <span className="text-[#10b957]">build for</span>
//               </h2>
//               <p className="!mb-5 text-[0.96rem] font-normal leading-[1.75] text-[#46536B]">
//                 From Meta's partner program to MeitY and the country's top
//                 incubators — every recognition here came from shipping real
//                 infrastructure that enterprises and government departments run
//                 daily.
//               </p>
//               <ul className="!mb-0 !pl-0 list-none">
//                 {[
//                   "Meta Business Partner — verified WhatsApp & Instagram APIs",
//                   "Recognised by MeitY at the AI Impact Summit 2026",
//                   "Incubated at IIIT Delhi, IIM Lucknow and STPI × MeitY NGIS",
//                   "Empanelled with CHiPS, Govt. of Chhattisgarh",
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

//           {/* Bottom carousel — all recognitions, auto-scroll, hover pauses.
//               Drop logos into /public/assets/images/achievements/ — a card
//               falls back to an award icon if its logo is missing. */}
//           <div className="vs-marquee-zone relative mt-10 overflow-hidden">
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-white to-transparent sm:w-24"
//             />
//             <div
//               aria-hidden="true"
//               className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-white to-transparent sm:w-24"
//             />

//             <div
//               className="vs-marquee-track flex w-max items-stretch"
//               style={{ animation: "vs-marquee-x 36s linear infinite" }}
//             >
//               {[...achievements, ...achievements].map(({ title, detail, logo }, index) => (
//                 <div
//                   key={`${title}-${index}`}
//                   className="relative mr-4 flex w-[250px] shrink-0 flex-col overflow-hidden rounded-[16px] border border-[#E2E8F3] bg-white p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)] sm:w-[270px]"
//                 >
//                   {/* Certificate watermark behind the content */}
//                   <span
//                     aria-hidden="true"
//                     className="pointer-events-none absolute -bottom-5 -right-5 rotate-12 text-green-600/[0.07]"
//                   >
//                     <Award size={110} strokeWidth={1.6} />
//                   </span>
//                   <span
//                     aria-hidden="true"
//                     className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#10b957] to-[#047857]"
//                   />

//                   <span className="relative flex h-14 items-center">
//                     <AchievementLogo logo={logo} title={title} />
//                   </span>
//                   <span className="relative mt-3 block text-[0.95rem] font-extrabold leading-[1.35] tracking-tight text-[#071B4D]">
//                     {title}
//                   </span>
//                   <span className="relative mt-1 block text-[0.78rem] font-medium leading-[1.5] text-[#8494AD]">
//                     {detail}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ── REVIEWS — summary left, marquee columns right (Contact) ── */}
//       <section className="border-y border-[#E8EDF6] bg-[#FAFCFF]">
//         <div className={`${SHELL} grid grid-cols-1 items-start gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.35fr)] lg:gap-10`}>
//           {/* LEFT — rating summary */}
//           <Reveal direction="left" className="w-full max-w-full min-w-0 max-md:!transform-none">
//             <div className="w-full max-w-full min-w-0 lg:sticky lg:top-28">
//               <h2 className="mt-0! mb-3! text-center! lg:text-left! text-[clamp(1.5rem,2.4vw,1.95rem)]! font-extrabold! leading-[1.2]! tracking-tight! text-[#071B4D]!">
//                 Every quote is from a team running{" "}
//                 <span className="text-[#10b957]">production traffic</span>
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
//             className={`vs-marquee-zone relative mt-6 min-w-0 ${reviewsPaused ? "vs-marquee-paused" : ""}`}
//             onPointerEnter={pauseReviews}
//             onPointerLeave={() => resumeReviewsAfter(200)}
//             onPointerDown={pauseReviews}
//             onTouchStart={pauseReviews}
//             onTouchEnd={() => resumeReviewsAfter(2000)}
//             onTouchCancel={() => resumeReviewsAfter(2000)}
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
//                 duration={44}
//                 className="sm:hidden"
//                 orientation="horizontal"
//                 paused={reviewsPaused}
//               />
//               <ReviewTrack
//                 items={reviewsRight}
//                 direction="right"
//                 duration={52}
//                 className="sm:hidden"
//                 orientation="horizontal"
//                 paletteOffset={5}
//                 paused={reviewsPaused}
//               />
//               <ReviewTrack
//                 items={reviewsLeft}
//                 direction="up"
//                 duration={44}
//                 className="hidden sm:block"
//                 paused={reviewsPaused}
//               />
//               <ReviewTrack
//                 items={reviewsRight}
//                 direction="down"
//                 duration={52}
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

//       {/* ── CLOSING CTA ───────────────────────────────────────────── */}
//       <section className="bg-white">
//         <div className={`${SHELL} flex flex-col items-start justify-between gap-6 py-12 sm:py-14 lg:flex-row lg:items-center`}>
//           <div className="max-w-[620px]">
//             <h2 className="mt-0! mb-3! text-[clamp(1.5rem,2.4vw,1.95rem)]! font-extrabold! leading-[1.2]! tracking-tight! text-[#071B4D]!">
//               Ready to transform conversations{" "}
//               <span className="text-[#10b957]">into conversions?</span>
//             </h2>
//             <p className="!mb-0 text-[0.96rem] font-normal leading-[1.65] text-[#5B667A]">
//               Tell us the channels you are on and what you want them to do — a
//               specialist will map the setup with you on one call.
//             </p>
//           </div>

//           <Link
//             to="/contact"
//             className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[10px]! border-2 border-green-600 bg-green-600 px-6 py-2.5 text-[0.9rem] font-semibold !text-white no-underline! transition-all duration-300 hover:opacity-90"
//           >
//             Get in touch
//             <ArrowRight size={16} strokeWidth={2.4} />
//           </Link>
//         </div>
//       </section>
//     </main>
//   );
// }
