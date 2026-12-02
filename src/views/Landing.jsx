"use client";

import { sitePath } from "../utils/sitePath.js";
import { useEffect, useMemo, useRef, useState, useCallback, createContext, useContext } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView, animate, useScroll, useSpring, useTransform } from "framer-motion";
import { FaFacebookMessenger, FaRobot, FaWhatsapp, FaPaperPlane, FaShieldAlt, FaUsers, FaHeadset, FaEnvelope } from "react-icons/fa";
import { MdOutlinePayments, MdSms, MdMessage, MdWidgets } from "react-icons/md";
import { OmnichannelLeadCaptureVisual } from "../components/OmnichannelLeadCaptureVisual";
export { OmnichannelLeadCaptureVisual };
import { BroadcastAndTargetingVisual } from "../components/BroadcastAndTargetingVisual";
export { BroadcastAndTargetingVisual };
import { AIQualificationBotVisual } from "../components/AIQualificationBotVisual";
export { AIQualificationBotVisual };
import { MultiChannelDripVisual } from "../components/MultiChannelDripVisual";
export { MultiChannelDripVisual };
import { StorefrontConversationVisual } from "../components/StorefrontConversationVisual";
export { StorefrontConversationVisual };
import { AISalesCopilotVisual } from "../components/AISalesCopilotVisual";
export { AISalesCopilotVisual };
import { Sparkles,
  ShoppingBag,
  Landmark,
  Truck,
  Building2,
  Wallet,
  Plane,
  Stethoscope,
  GraduationCap,
  LayoutGrid,
  Workflow,
  MessagesSquare,
  Gauge,
  Users,
  Plug,
  Code2,
  Cloud,
  Database,
  Server,
  Bot,
  Cpu,
  Globe,
  Layers,
  Terminal,
  Zap,
  Boxes,
  Activity,
  HardDrive,
  ShieldCheck,
  CheckCircle2,
  Mail,
  MessageSquareText,
  Sparkle,
  Send,
  HeartPulse,
  IndianRupee,
  CircleDollarSign,
  ClipboardList,
  CalendarCheck,
  Headset,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock3,
  CalendarDays,
  PhoneCall,
  LogIn,
  MousePointerClick,
  Megaphone,
  Star,
  ThumbsUp,
  Headphones,
  Settings,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
  Search,
  Copy,
  Check,
  Filter,
  Webhook,
  Braces,
  FileCode,
  ReceiptText } from "lucide-react";
import { FaInstagram } from "react-icons/fa6";
import Reveal from "../components/Reveal";


const slides = [
  {
    id: "vertex-suite",
    image: sitePath("/assets/images/landingbg.webp"),
    eyebrow: "VERTEX SUITE",
    title: "One platform to automate customer communication across every major channel.",
    description: "",
    primaryCta: "Request a Demo",
    secondaryCta: "Explore Platform",
    highlights: [
      "AI Automation",
      "Omnichannel Communication",
      "Industry-Ready Workflows",
    ],
  },
  {
    id: "intelligent-automation",
    image: sitePath("/assets/images/landingbg.webp"),
    eyebrow: "Intelligent Automation",
    title: "Turn repetitive processes into automated journeys.",
    description:
      "Automate customer alerts, lead follow-ups, support requests, campaigns, and internal workflows without constant manual effort.",
    primaryCta: "Talk to sales",
    secondaryCta: "Explore products",
    highlights: [
      "Unified communication",
      "Workflow automation",
      "Real-time analytics",
    ],
  },
  {
    id: "business-insights",
    image: sitePath("/assets/images/landingbg.webp"),
    eyebrow: "Real-Time Business Insights",
    title: "Understand every interaction and improve every outcome.",
    description:
      "Track conversations, campaign performance, customer engagement, and operational results through one connected analytics layer.",
    primaryCta: "Talk to sales",
    secondaryCta: "Explore products",
    highlights: [
      "Unified communication",
      "Workflow automation",
      "Real-time analytics",
    ],
  },
  {
    id: "team-workflows",
    image: sitePath("/assets/images/landingbg.webp"),
    eyebrow: "Connected Team Workflows",
    title: "Help every team work with the same customer context.",
    description:
      "Connect marketing, sales, support, operations, and management through shared data, automated workflows, and clear visibility.",
    primaryCta: "Talk to sales",
    secondaryCta: "Explore products",
    highlights: [
      "Unified communication",
      "Workflow automation",
      "Real-time analytics",
    ],
  },
];

const highlights = [
  "Unified communication",
  "Workflow automation",
  "Real-time analytics",
];

const showcaseCards = [
  {
    category: "Platform",
    eyebrow: "Vertex Suite Platform",
    title: "Vertex Suite Platform",
    description:
      "All-in-one growth platform for connected customer communication, workflows, and business visibility.",
    statOne: "All-in-one",
    statOneLabel: "growth platform",
    statTwo: "Unified",
    statTwoLabel: "business dashboard",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=95",
    background: "#EAF6FF",
  },
  {
    category: "Communication",
    eyebrow: "Communication Suite",
    title: "Communication Suite",
    description:
      "Unified messaging console to manage conversations and customer replies from one workspace.",
    statOne: "Unified",
    statOneLabel: "messaging console",
    statTwo: "Live",
    statTwoLabel: "customer conversations",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1400&q=95",
    background: "#F1F4FF",
  },
  {
    category: "Marketing",
    eyebrow: "Marketing Suite",
    title: "Marketing Suite",
    description:
      "Campaigns, broadcasts, and growth automation for high-volume customer outreach.",
    statOne: "32.8K",
    statOneLabel: "sent",
    statTwo: "Growth",
    statTwoLabel: "automation workflows",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=95",
    background: "#FFF7DA",
  },
  {
    category: "Analytics",
    eyebrow: "Analytics Suite",
    title: "Analytics Suite",
    description:
      "AI-powered business insights with clean reporting for performance and operational trends.",
    statOne: "AI-powered",
    statOneLabel: "business insights",
    statTwo: "Live",
    statTwoLabel: "analytics charts",
    image:
      "https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&w=1400&q=95",
    background: "#FFF0E9",
  },
  {
    category: "Customer Rating",
    eyebrow: "Customer Rating Suite",
    title: "Customer Rating Suite",
    description:
      "Feedback and experience intelligence to understand customer sentiment and service quality.",
    statOne: "+26",
    statOneLabel: "customer responses",
    statTwo: "+25",
    statTwoLabel: "experience signals",
    image:
      "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=1400&q=95",
    background: "#EFFFF6",
  },
  {
    category: "Billing",
    eyebrow: "Billing & Payment Suite",
    title: "Billing & Payment Suite",
    description:
      "Payments, invoices, and checkout workflows with clear transaction status visibility.",
    statOne: "Rs 2,540.00",
    statOneLabel: "paid",
    statTwo: "Checkout",
    statTwoLabel: "payment workflows",
    image:
      "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=1400&q=95",
    background: "#EDF7FF",
  },
  {
    category: "Orders",
    eyebrow: "Order & Shipment Suite",
    title: "Order & Shipment Suite",
    description:
      "Orders, delivery, and logistics automation for connected fulfillment operations.",
    statOne: "Orders",
    statOneLabel: "delivery tracking",
    statTwo: "Logistics",
    statTwoLabel: "automation workflows",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=95",
    background: "#F4F1FF",
  },
  {
    category: "Broadcasts",
    eyebrow: "Marketing Suite",
    title: "Marketing Suite",
    description:
      "Campaigns, broadcasts, and growth automation with real-time campaign progress.",
    statOne: "68%",
    statOneLabel: "campaign progress",
    statTwo: "Broadcasts",
    statTwoLabel: "growth automation",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=95",
    background: "#FFF6E8",
  },
  {
    category: "Office",
    eyebrow: "Office Suite",
    title: "Office Suite",
    description:
      "Connected workplace operations to coordinate teams, tasks, and internal activity.",
    statOne: "Connected",
    statOneLabel: "workplace operations",
    statTwo: "Workflow",
    statTwoLabel: "team activity",
    image:
      "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&w=1400&q=95",
    background: "#EAFBFA",
  },
  {
    category: "Social Commerce",
    eyebrow: "Social Commerce Suite",
    title: "Social Commerce Suite",
    description:
      "Sell across social channels and manage commerce journeys across Instagram, Facebook, and WhatsApp.",
    statOne: "Social",
    statOneLabel: "commerce channels",
    statTwo: "Sell",
    statTwoLabel: "across social channels",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=95",
    background: "#F3F7FF",
  },
];


const certificationTopRow = [
  {
    badge: "ISO",
    badgeCode: "20000-1:2018",
    title: "ISO 20000-1:2018",
    text: "IT Service Management Excellence",
    badgeColor: "#84B6D8",
  },
  {
    badge: "ISO",
    badgeCode: "27001:2022",
    title: "ISO 27001:2022",
    text: "Advanced Information Security Governance",
    badgeColor: "#1A5B91",
  },
  {
    badge: "ISO",
    badgeCode: "42001:2023",
    title: "ISO 42001:2023",
    text: "Responsible Artificial Intelligence Management",
    badgeColor: "#195A91",
  },
  {
    badge: "ISO",
    badgeCode: "27018:2019",
    title: "ISO 27018:2019",
    text: "Cloud Privacy Protection Excellence",
    badgeColor: "#7AB7DA",
  },
  {
    badge: "CMMI",
    badgeCode: "LEVEL 3",
    title: "CMMI Level 3 Certification",
    text: "Mature Software Development Processes",
    badgeColor: "#5879A0",
  },
];

const certificationBottomRow = [
  {
    badge: "PSM I",
    badgeCode: "Scrum.org",
    title: "Professional Scrum Master I",
    text: "Agile Scrum Leadership Expertise",
    badgeColor: "#82AFC4",
  },
  {
    badge: "PSM II",
    badgeCode: "Scrum.org",
    title: "Professional Scrum Master II",
    text: "Advanced Scrum Leadership Excellence",
    badgeColor: "#337B9C",
  },
  {
    badge: "PSPO I",
    badgeCode: "Scrum.org",
    title: "Professional Scrum Product Owner I",
    text: "Product Value Management Expertise",
    badgeColor: "#8BAE48",
  },
  {
    badge: "PSPO II",
    badgeCode: "Scrum.org",
    title: "Professional Scrum Product Owner II",
    text: "Advanced Product Leadership",
    badgeColor: "#AAC77A",
  },
  {
    badge: "SAFe",
    badgeCode: "AGILIST",
    title: "SAFe Agilist Certification",
    text: "Scaled Agile Delivery Expertise",
    badgeColor: "#397BA5",
  },
];



const messagingSolutions = [
  {
    title: "WhatsApp Business API",
    description:
      "Build trust, engage customers, and grow your brand with WhatsApp Business API.",
    accent: "#DFF4E8",
    panel:
      "linear-gradient(135deg, #F9FFFB 0%, #E4F7EC 55%, #D7F2E5 100%)",
    glow:
      "radial-gradient(circle at 20% 20%, rgba(122,214,164,0.32), transparent 42%)",
    badge: "WA",
    link: "/products/whatsapp-business-api",
    type: "whatsapp",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=95",
    imagePosition: "center",
  },
  {
    title: "RCS Messaging",
    description:
      "Rich media and guided responses create an app-like experience right in the user's SMS inbox.",
    accent: "#E4EEFF",
    panel:
      "linear-gradient(135deg, #FBFDFF 0%, #E7EEFF 55%, #DDE8FF 100%)",
    glow:
      "radial-gradient(circle at 20% 20%, rgba(127,160,255,0.30), transparent 42%)",
    badge: "RCS",
    link: "/products/rcs",
    type: "rcs",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=95",
    imagePosition: "center",
  },
  {
    title: "Bulk SMS",
    description:
      "Send instant, reliable, and high-volume messages for alerts, promotions and transactional updates.",
    accent: "#F1E7FF",
    panel:
      "linear-gradient(135deg, #FDFCFF 0%, #EEE7FF 55%, #E7DDFD 100%)",
    glow:
      "radial-gradient(circle at 20% 20%, rgba(180,130,255,0.26), transparent 42%)",
    badge: "SMS",
    link: "/products/sms",
    type: "sms",
    image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=1200&q=95",
    imagePosition: "center",
  },
  {
    title: "AI Automation",
    description:
      "Automate conversations, workflows, and support with intelligent AI-driven agents.",
    accent: "#FFECDD",
    panel:
      "linear-gradient(135deg, #FFFDFC 0%, #FDECDD 55%, #F9E1D0 100%)",
    glow:
      "radial-gradient(circle at 20% 20%, rgba(255,174,117,0.28), transparent 42%)",
    badge: "AI",
    link: "/products/ai-automation",
    type: "ai",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=95",
    imagePosition: "center",
  },
];



const technologyStacks = [
  {
    category: "Web (Frontend and Backend)",
    count: 16,
    title: "Web (Frontend and Backend)",
    summary:
      "Modern, responsive, and scalable web experiences built for customer-facing journeys and operational platforms.",
    tags: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React",
      "Next.js",
      "Node.js",
      "Express.js",
      "TypeScript",
      "Java",
      ".NET",
      "PHP",
      "Go",
      "Vue.js",
      "Angular",
      "REST APIs",
      "WebSockets",
    ],
  },
  {
    category: "Cloud",
    count: 5,
    title: "Cloud Infrastructure",
    summary:
      "Reliable cloud architecture designed for secure deployments, elastic scaling, and resilient business operations.",
    tags: [
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "DigitalOcean",
      "Cloudflare",
    ],
  },
  {
    category: "Database",
    count: 9,
    title: "Database",
    summary:
      "Flexible transactional and analytical data systems that keep business information structured, available, and connected.",
    tags: [
      "MySQL",
      "SQLite",
      "PostgreSQL",
      "MongoDB",
      "Oracle",
      "Azure SQL Database",
      "Amazon RDS",
      "Amazon S3",
      "Google Cloud SQL",
    ],
  },
  {
    category: "Big Data",
    count: 15,
    title: "Big Data & Intelligence",
    summary:
      "High-volume data processing and analytics foundations for reporting, event streams, and operational intelligence.",
    tags: [
      "Apache Spark",
      "Hadoop",
      "Kafka",
      "Databricks",
      "Snowflake",
      "Redshift",
      "BigQuery",
      "Elasticsearch",
      "Flink",
      "Presto",
      "Airflow",
      "Data Lakes",
      "ETL Pipelines",
      "Stream Processing",
      "Business Intelligence",
    ],
  },
  {
    category: "Machine Learning",
    count: 14,
    title: "AI & Machine Learning",
    summary:
      "Applied AI systems for intelligent automation, predictive insights, personalization, and conversational experiences.",
    tags: [
      "TensorFlow",
      "PyTorch",
      "OpenCV",
      "Scikit-learn",
      "Keras",
      "XGBoost",
      "LangChain",
      "Hugging Face",
      "Pandas",
      "NumPy",
      "LLMs",
      "RAG",
      "NLP",
      "Computer Vision",
    ],
  },
  {
    category: "DevOps",
    count: 22,
    title: "DevOps & Engineering",
    summary:
      "Automated delivery, monitoring, and infrastructure workflows that help teams release reliably and scale confidently.",
    tags: [
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "GitLab CI",
      "Jenkins",
      "Terraform",
      "Ansible",
      "Prometheus",
      "Grafana",
      "Nginx",
      "Linux",
      "CI/CD",
      "Microservices",
      "Load Balancing",
      "API Gateway",
      "Observability",
      "Sentry",
      "Redis",
      "RabbitMQ",
      "Security Scanning",
      "Automated Testing",
      "Release Management",
    ],
  },
];


const industries = [
  {
    title: "Retail & D2C",
    description: "Automate product discovery, orders, support, and returns.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=92",
    imagePosition: "center",
    position: "left-top",
    compact: true,
  },
  {
    title: "Government Services",
    description: "Digitize citizen queries, applications, updates, and service delivery.",
    image:
      "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=900&q=92",
    imagePosition: "center",
    position: "left-middle",
    compact: true,
  },
  {
    title: "Logistics",
    description: "Automate shipment updates, delivery coordination, and exceptions.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=92",
    imagePosition: "center",
    position: "left-bottom",
    compact: true,
  },
  {
    title: "Real Estate",
    description: "Capture leads, qualify buyers, schedule visits, and move deals faster.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=92",
    imagePosition: "center",
    position: "bottom-left",
    compact: true,
  },
  {
    title: "Finance",
    description: "Handle KYC, account queries, alerts, collections, and customer support.",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=92",
    imagePosition: "center",
    position: "bottom-right",
  },
  {
    title: "Travel & Hospitality",
    description: "Manage bookings, itinerary updates, guest requests, and service support.",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=92",
    imagePosition: "center",
    position: "right-bottom",
  },
  {
    title: "Healthcare",
    description: "Coordinate appointments, care reminders, reports, and patient support.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=92",
    imagePosition: "center",
    position: "right-middle",
  },
  {
    title: "Education",
    description: "Manage admissions, reminders, student support, and campus updates.",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=92",
    imagePosition: "center",
    position: "right-top",
  },
];

const industryFeatures = [
  "Omnichannel Conversations",
  "Workflow Automation",
  "Real-time Intelligence",
  "Secure & Compliant",
  "Scalable by Design",
];

const stageCardsData = {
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
      customCard: true,
      badge: "WhatsApp Commerce",
      badgeColor: "#10B981",
      badgeBg: "rgba(16, 185, 129, 0.08)",
      title: "Storefront Inside Every Conversation",
      subtitle: "Native catalogs, product cards, and smart links across every channel.",
      metric: "1-Click Catalog",
      widget: <StorefrontConversationVisual />,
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
      customCard: true,
      badge: "Agent Intelligence",
      badgeColor: "#0284C7",
      badgeBg: "rgba(2, 132, 199, 0.08)",
      title: "AI Sales Copilot in One Inbox",
      subtitle: "Reps answer every channel from one screen with live objection handling, margin checks and 1-tap quotes.",
      metric: "2.8x Sales Velocity",
      widget: <AISalesCopilotVisual />,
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

function BusinessNeedsSection() {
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
      {/* Rich ambient blue lights matching first section */}
      <div className="pointer-events-none absolute left-1/2 top-[-100px] h-[500px] w-[920px] -translate-x-1/2 rounded-full bg-[#CFEAFF]/60 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-[-100px] right-[4%] h-[420px] w-[580px] rounded-full bg-[#DDF3FF]/70 blur-[160px]" />
      <div className="pointer-events-none absolute -left-40 bottom-20 h-[400px] w-[450px] rounded-full bg-[#CFEAFF]/50 blur-[150px]" />

      {/* SINGLE UNIFIED CONTAINER (100% matched with developer segment) */}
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
                        layoutId="businessStageActivePill"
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
                    <div className="group h-full min-h-[560px] sm:min-h-[640px] lg:min-h-[700px] flex flex-col justify-between rounded-[16px] border border-slate-200/80 bg-gradient-to-br from-[#FAFCFF] via-[#F8FAFC] to-[#F1F5F9]/60 pt-4 sm:pt-7 lg:pt-8 px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6 lg:pb-8 shadow-xs hover:border-slate-300 hover:shadow-md transition-all duration-300 font-sans">
                      {/* Header */}
                      <div className="w-full max-w-[717px] mx-auto text-center mt-0">
                        <h3 className="mt-0! mb-0! text-[16px]! sm:text-[21px]! lg:text-[23px]! font-extrabold! tracking-tight! text-[#071B4D]! leading-tight! text-center!">
                          {card.title}
                        </h3>
                        <p className="mt-1.5! sm:mt-2.5! mb-0! text-[12.5px]! sm:text-[14.5px]! lg:text-[15.5px]! font-normal! leading-relaxed! text-slate-500! text-center! max-w-[540px]! mx-auto!">
                          {card.subtitle}
                        </p>
                      </div>

                      {/* Feature Inner Widget */}
                      <div className="mt-5 sm:mt-6 flex-1 flex flex-col justify-center">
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
                      <div className="w-full text-center mt-0">
                        <h3 className="mt-0! mb-0! text-[16px]! min-[390px]:text-[17px]! font-extrabold! tracking-tight! text-[#071B4D]! leading-tight! text-center!">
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

      {/* FULL-WIDTH PLAYGROUND TOUCHING LEFT, RIGHT & BOTTOM (Commented out as requested) */}
      {/*
      <div className="relative w-full h-[140px] sm:h-[160px] lg:h-[175px] overflow-hidden select-none mt-4 sm:mt-6">
        <MessagingIconPhysicsPlayground triggerReset={activeStageId} />
      </div>
      */}
    </section>
  );
}


const PHYSICS_DISCS_DATA = [
  // WhatsApp (Multiple)
  { id: "wa-1", label: "WhatsApp", icon: FaWhatsapp, color: "#25D366", bg: "#EAFBF1", radius: 26 },
  { id: "wa-2", label: "WhatsApp API", icon: FaWhatsapp, color: "#25D366", bg: "#EAFBF1", radius: 27 },
  { id: "wa-3", label: "WhatsApp Flows", icon: FaWhatsapp, color: "#25D366", bg: "#EAFBF1", radius: 25 },
  { id: "wa-4", label: "Green Tick BSP", icon: CheckCircle2, color: "#25D366", bg: "#EAFBF1", radius: 26 },

  // Instagram (Multiple)
  { id: "ig-1", label: "Instagram", icon: FaInstagram, color: "#E4405F", bg: "#FDF0F5", radius: 26 },
  { id: "ig-2", label: "IG Direct", icon: FaInstagram, color: "#E4405F", bg: "#FDF0F5", radius: 25 },
  { id: "ig-3", label: "IG Automation", icon: FaInstagram, color: "#E4405F", bg: "#FDF0F5", radius: 27 },

  // Messenger & RCS & SMS (Multiple)
  { id: "msg-1", label: "Messenger", icon: FaFacebookMessenger, color: "#0084FF", bg: "#EFF6FF", radius: 26 },
  { id: "msg-2", label: "FB Chatbot", icon: FaFacebookMessenger, color: "#0084FF", bg: "#EFF6FF", radius: 25 },
  { id: "rcs-1", label: "RCS Messaging", icon: MessagesSquare, color: "#1A73E8", bg: "#EBF3FE", radius: 27 },
  { id: "rcs-2", label: "Rich Cards", icon: MessagesSquare, color: "#1A73E8", bg: "#EBF3FE", radius: 25 },
  { id: "sms-1", label: "SMS Gateway", icon: MdSms, color: "#FF6B00", bg: "#FFF2EB", radius: 26 },
  { id: "sms-2", label: "Bulk SMS", icon: MdSms, color: "#FF6B00", bg: "#FFF2EB", radius: 25 },

  // Payments & Checkout (Multiple)
  { id: "pay-1", label: "UPI 1-Click", icon: MdOutlinePayments, color: "#10B981", bg: "#ECFDF5", radius: 26 },
  { id: "pay-2", label: "Razorpay", icon: IndianRupee, color: "#1D4ED8", bg: "#DBEAFE", radius: 27 },
  { id: "pay-3", label: "Instant Collect", icon: MdOutlinePayments, color: "#059669", bg: "#D1FAE5", radius: 25 },
  { id: "pay-4", label: "Auto-Reconcile", icon: ReceiptText, color: "#047857", bg: "#D1FAE5", radius: 26 },

  // AI & Copilot (Multiple)
  { id: "ai-1", label: "Vertex AI", icon: Sparkles, color: "#7C3AED", bg: "#F5EEFF", radius: 27 },
  { id: "ai-2", label: "AI Copilot", icon: Bot, color: "#8B5CF6", bg: "#F5F3FF", radius: 26 },
  { id: "ai-3", label: "Smart Intent", icon: Sparkles, color: "#6366F1", bg: "#EEF2FF", radius: 25 },
  { id: "ai-4", label: "Sub-20s AI", icon: Activity, color: "#16A34A", bg: "#DCFCE7", radius: 26 },

  // CTWA & Lead Gen
  { id: "ctwa-1", label: "Click-to-WhatsApp", icon: MousePointerClick, color: "#25D366", bg: "#EAFBF1", radius: 26 },
  { id: "ctwa-2", label: "Meta Ads", icon: Globe, color: "#4285F4", bg: "#EEF4FF", radius: 26 },
  { id: "lead-1", label: "Audience Sync", icon: Users, color: "#0A66C2", bg: "#EBF3FB", radius: 25 },
  { id: "mega-1", label: "Broadcast Drops", icon: Megaphone, color: "#FF0000", bg: "#FFF0F0", radius: 27 },
  { id: "mega-2", label: "Flash Broadcast", icon: Megaphone, color: "#E11D48", bg: "#FFE4E6", radius: 25 },

  // Telegram & Omni Channels
  { id: "tg-1", label: "Telegram", icon: Send, color: "#229ED9", bg: "#EBF7FD", radius: 26 },
  { id: "tg-2", label: "TG Bot", icon: Send, color: "#229ED9", bg: "#EBF7FD", radius: 25 },
  { id: "mail-1", label: "Email Warmup", icon: Mail, color: "#8B5CF6", bg: "#F5F3FF", radius: 26 },
  { id: "voice-1", label: "Voice IVR", icon: PhoneCall, color: "#6366F1", bg: "#EEF2FF", radius: 26 },

  // Support & Desk (Multiple)
  { id: "desk-1", label: "Support Desk", icon: Headset, color: "#7C3AED", bg: "#F3E8FF", radius: 26 },
  { id: "desk-2", label: "24/7 SLA", icon: Headset, color: "#0284C7", bg: "#E0F2FE", radius: 25 },
  { id: "csat-1", label: "99.2% CSAT", icon: Star, color: "#EAB308", bg: "#FEF9C3", radius: 26 },
  { id: "x-1", label: "X Support", icon: MessageSquareText, color: "#1DA1F2", bg: "#EDF8FE", radius: 25 },

  // Automations & Webhooks
  { id: "zap-1", label: "Automations", icon: Zap, color: "#F59E0B", bg: "#FEF3C7", radius: 26 },
  { id: "zap-2", label: "Drip Flows", icon: Workflow, color: "#9333EA", bg: "#FAF5FF", radius: 27 },
  { id: "hook-1", label: "Webhooks", icon: Webhook, color: "#0EA5E9", bg: "#F0F9FF", radius: 26 },
  { id: "code-1", label: "API SDKs", icon: Code2, color: "#2563EB", bg: "#DBEAFE", radius: 26 },
  { id: "plug-1", label: "Connectors", icon: Plug, color: "#10B981", bg: "#ECFDF5", radius: 25 },

  // Storefront & Delivery
  { id: "shop-1", label: "Storefront", icon: ShoppingBag, color: "#84CC16", bg: "#F7FEE7", radius: 26 },
  { id: "shop-2", label: "Catalog Pack", icon: Boxes, color: "#C026D3", bg: "#FAE8FF", radius: 26 },
  { id: "truck-1", label: "Dispatch Sync", icon: Truck, color: "#D97706", bg: "#FEF3C7", radius: 26 },

  // ERP & Enterprise
  { id: "erp-1", label: "Tally Prime", icon: Layers, color: "#EA580C", bg: "#FFEDD5", radius: 26 },
  { id: "erp-2", label: "Zoho Books", icon: Building2, color: "#0369A1", bg: "#E0F2FE", radius: 26 },
  { id: "gst-1", label: "GST Invoice", icon: ReceiptText, color: "#047857", bg: "#D1FAE5", radius: 26 },
  { id: "sec-1", label: "Enterprise Security", icon: ShieldCheck, color: "#059669", bg: "#D1FAE5", radius: 27 },
  { id: "cloud-1", label: "99.9% Cloud", icon: Cloud, color: "#0284C7", bg: "#E0F2FE", radius: 26 },
  { id: "cpu-1", label: "Fast Engine", icon: Cpu, color: "#0891B2", bg: "#CFFAFE", radius: 25 },
];

function MessagingIconPhysicsPlayground({ triggerReset = 0 }) {
  const stageRef = useRef(null);
  const discRefs = useRef([]);
  const bodiesRef = useRef([]);
  const hasStartedRef = useRef(false);
  const pointerRef = useRef({
    active: false,
    id: null,
    index: null,
    offsetX: 0,
    offsetY: 0,
    x: 0,
    y: 0,
    prevX: 0,
    prevY: 0,
  });

  const resetBodies = () => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const width = rect.width || 1200;
    const height = rect.height || 175;

    const totalCols = Math.max(12, Math.min(22, Math.floor(width / 52)));

    bodiesRef.current = PHYSICS_DISCS_DATA.map((item, index) => {
      const col = index % totalCols;
      const row = Math.floor(index / totalCols);
      const colWidth = width / totalCols;
      const initialX = col * colWidth + colWidth / 2 + ((index % 3) - 1) * 6;
      // Staggered cascade fall from well above the container
      const initialY = -80 - row * 65 - ((index * 23) % 55);

      return {
        x: Math.max(item.radius, Math.min(width - item.radius, initialX)),
        y: initialY,
        vx: ((index % 5) - 2) * 0.6,
        vy: 3.2 + (index % 4) * 0.7,
        radius: item.radius,
        rotation: ((index % 7) - 3) * 4,
        angularVelocity: 0,
      };
    });
  };

  useEffect(() => {
    resetBodies();
  }, [triggerReset]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    let frameId = 0;
    let width = 0;
    let height = 0;
    let running = true;

    const updateSize = () => {
      const rect = stage.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
    };

    const resizeObserver = new ResizeObserver(() => {
      updateSize();
    });
    resizeObserver.observe(stage);
    updateSize();
    resetBodies();

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          running = true;
          if (!hasStartedRef.current) {
            hasStartedRef.current = true;
            resetBodies();
          }
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(stage);

    const applyPointer = () => {
      const pointer = pointerRef.current;
      if (!pointer.active || pointer.index === null) return;

      const body = bodiesRef.current[pointer.index];
      if (!body) return;

      const targetX = pointer.x - pointer.offsetX;
      const targetY = pointer.y - pointer.offsetY;

      body.vx = (pointer.x - pointer.prevX) * 0.85;
      body.vy = (pointer.y - pointer.prevY) * 0.85;
      body.x += (targetX - body.x) * 0.5;
      body.y += (targetY - body.y) * 0.5;
      body.angularVelocity = body.vx * 0.03;
    };

    const resolveBounds = (body) => {
      const bounce = 0.42;
      const floorFriction = 0.88;

      // Left Wall (Touch 0)
      if (body.x < body.radius) {
        body.x = body.radius;
        body.vx = Math.abs(body.vx) * bounce;
        body.angularVelocity *= 0.7;
      }

      // Right Wall (Touch width)
      if (body.x > width - body.radius) {
        body.x = width - body.radius;
        body.vx = -Math.abs(body.vx) * bounce;
        body.angularVelocity *= 0.7;
      }

      // Floor (Touch bottom edge)
      if (body.y > height - body.radius) {
        body.y = height - body.radius;
        body.vy = -Math.abs(body.vy) * bounce;
        body.vx *= floorFriction;
        body.angularVelocity *= 0.5;
        if (Math.abs(body.vy) < 0.25) {
          body.vy = 0;
          body.angularVelocity *= 0.2;
        }
      }

      // Ceiling (only bounce if thrown upwards when already inside)
      if (body.y < body.radius + 2 && body.vy < 0 && body.y > 0) {
        body.y = body.radius + 2;
        body.vy = Math.abs(body.vy) * bounce;
        body.angularVelocity *= 0.7;
      }
    };

    const resolveCollisions = () => {
      const bodies = bodiesRef.current;

      for (let i = 0; i < bodies.length; i += 1) {
        for (let j = i + 1; j < bodies.length; j += 1) {
          const first = bodies[i];
          const second = bodies[j];
          const dx = second.x - first.x;
          const dy = second.y - first.y;
          const minDistance = first.radius + second.radius + 1;
          const distance = Math.hypot(dx, dy) || 0.001;

          if (distance >= minDistance) continue;

          const overlap = minDistance - distance;
          const nx = dx / distance;
          const ny = dy / distance;
          const firstDragging = pointerRef.current.index === i;
          const secondDragging = pointerRef.current.index === j;
          const firstShare = firstDragging ? 0.05 : secondDragging ? 0.95 : 0.5;
          const secondShare = secondDragging ? 0.05 : firstDragging ? 0.95 : 0.5;

          first.x -= nx * overlap * firstShare;
          first.y -= ny * overlap * firstShare;
          second.x += nx * overlap * secondShare;
          second.y += ny * overlap * secondShare;

          const relativeVx = second.vx - first.vx;
          const relativeVy = second.vy - first.vy;
          const impulse = (relativeVx * nx + relativeVy * ny) * 0.42;

          first.vx += impulse * nx;
          first.vy += impulse * ny;
          second.vx -= impulse * nx;
          second.vy -= impulse * ny;

          // Suppress continuous rotational feed during collisions
          first.angularVelocity *= 0.85;
          second.angularVelocity *= 0.85;
        }
      }
    };

    const tick = () => {
      const pointer = pointerRef.current;
      const bodies = bodiesRef.current;

      if (!running || width <= 0) {
        frameId = window.requestAnimationFrame(tick);
        return;
      }

      applyPointer();

      bodies.forEach((body, index) => {
        if (pointer.index !== index) {
          body.vy += 0.42; // gravity
          body.vx *= 0.985; // air drag
          body.vy *= 0.988;
          body.angularVelocity *= 0.90; // strong rotational damping to prevent perpetual spinning

          if (Math.abs(body.vx) < 0.02) body.vx = 0;
          if (Math.abs(body.vy) < 0.02) body.vy = 0;
          if (Math.abs(body.angularVelocity) < 0.005) body.angularVelocity = 0;

          body.x += body.vx;
          body.y += body.vy;
          body.rotation += body.angularVelocity;
        }

        resolveBounds(body);
      });

      resolveCollisions();

      bodies.forEach((body, index) => {
        resolveBounds(body);
        const node = discRefs.current[index];
        if (node) {
          node.style.transform = `translate3d(${body.x - body.radius}px, ${body.y - body.radius}px, 0) rotate(${body.rotation}deg)`;
        }
      });

      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      observer.disconnect();
    };
  }, []);

  const getLocalPointer = (event) => {
    const rect = stageRef.current.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  };

  const handlePointerDown = (event, index) => {
    const point = getLocalPointer(event);
    const body = bodiesRef.current[index];
    const offsetX = body ? point.x - body.x : 0;
    const offsetY = body ? point.y - body.y : 0;

    pointerRef.current = {
      active: true,
      id: event.pointerId,
      index,
      offsetX,
      offsetY,
      x: point.x,
      y: point.y,
      prevX: point.x,
      prevY: point.y,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const pointer = pointerRef.current;
    if (!pointer.active || pointer.id !== event.pointerId) return;

    const point = getLocalPointer(event);
    pointer.x = point.x;
    pointer.y = point.y;
  };

  const handlePointerUp = (event) => {
    const pointer = pointerRef.current;
    if (pointer.id !== event.pointerId) return;

    if (pointer.index !== null) {
      const body = bodiesRef.current[pointer.index];
      if (body) {
        body.vx = (pointer.x - pointer.prevX) * 1.4;
        body.vy = (pointer.y - pointer.prevY) * 1.4;
        body.angularVelocity = body.vx * 0.1;
      }
    }

    pointer.active = false;
    pointer.id = null;
    pointer.index = null;
  };

  return (
    <div
      ref={stageRef}
      className="relative h-full w-full touch-none overflow-hidden select-none"
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {/* Subtle floor shadow / reflection line */}
      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-4 bg-gradient-to-t from-slate-200/40 to-transparent" />

      {PHYSICS_DISCS_DATA.map((item, index) => {
        const Icon = item.icon;
        const size = item.radius * 2;

        return (
          <button
            key={item.id}
            ref={(node) => {
              discRefs.current[index] = node;
            }}
            type="button"
            aria-label={item.label}
            onPointerDown={(event) => handlePointerDown(event, index)}
            className="group absolute left-0 top-0 z-10 grid cursor-grab place-items-center rounded-full border border-white bg-white shadow-[0_6px_18px_rgba(7,27,77,0.11)] active:cursor-grabbing active:z-30 select-none"
            style={{
              height: size,
              width: size,
              transform: "translate3d(-100px, -100px, 0)",
            }}
          >
            <span
              className="flex h-[78%] w-[78%] items-center justify-center rounded-full shadow-2xs transition-transform duration-200 group-hover:scale-110 group-active:scale-95"
              style={{ backgroundColor: item.bg, color: item.color }}
            >
              <Icon className="h-[56%] w-[56%]" />
            </span>
          </button>
        );
      })}
    </div>
  );
}

function TechnologiesSection() {
  const [activeTech, setActiveTech] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;

    const interval = window.setInterval(() => {
      setActiveTech((current) => (current + 1) % technologyStacks.length);
    }, 4200);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  const activeItem = technologyStacks[activeTech];
  const progress = ((activeTech + 1) / technologyStacks.length) * 100;

  const categoryIconMap = {
    "Web (Frontend and Backend)": Code2,
    Cloud: Cloud,
    Database: Database,
    "Big Data": Server,
    "Machine Learning": Bot,
    DevOps: Workflow,
  };

  const getTagIcon = (tag, categoryName) => {
    const lower = tag.toLowerCase();
    if (lower.includes("react") || lower.includes("vue") || lower.includes("angular") || lower.includes("html") || lower.includes("css") || lower.includes("js") || lower.includes("typescript") || lower.includes("api") || lower.includes("web")) return Code2;
    if (lower.includes("cloud") || lower.includes("aws") || lower.includes("azure") || lower.includes("digitalocean") || lower.includes("cloudflare")) return Cloud;
    if (lower.includes("db") || lower.includes("sql") || lower.includes("mongo") || lower.includes("oracle") || lower.includes("postgres") || lower.includes("data") || lower.includes("rds") || lower.includes("s3")) return Database;
    if (lower.includes("spark") || lower.includes("hadoop") || lower.includes("kafka") || lower.includes("snowflake") || lower.includes("stream") || lower.includes("flink") || lower.includes("lake")) return Server;
    if (lower.includes("tensor") || lower.includes("torch") || lower.includes("ai") || lower.includes("ml") || lower.includes("learning") || lower.includes("llm") || lower.includes("rag") || lower.includes("vision") || lower.includes("nlp")) return Bot;
    if (lower.includes("docker") || lower.includes("kuber") || lower.includes("git") || lower.includes("devops") || lower.includes("ci/cd") || lower.includes("ansible") || lower.includes("terraform") || lower.includes("linux")) return Workflow;

    const CatIcon = categoryIconMap[categoryName];
    return CatIcon || Terminal;
  };

  const ActiveCategoryIcon = categoryIconMap[activeItem.category] || Code2;

  return (
    <section
      className="relative isolate flex min-h-[105vh] w-full flex-col justify-center overflow-hidden bg-white px-5 pt-32 pb-32 sm:px-8 sm:pt-40 sm:pb-40 lg:px-12 lg:pt-48 lg:pb-48 xl:px-20 border-t border-slate-100/80"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-[380px] w-[380px] rounded-full bg-[#CFEAFF]/35 blur-[130px]" />
      <div className="pointer-events-none absolute right-0 top-10 h-[460px] w-[460px] rounded-full bg-[#DDF3FF]/35 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-[-160px] left-1/2 h-[360px] w-[860px] -translate-x-1/2 rounded-full bg-[#DDF3FF]/30 blur-[160px]" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1650px] flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
          className="max-w-[940px]"
        >
          <h2 className="text-[32px] font-extrabold leading-[1.08] tracking-[-0.04em] text-[#071B4D] sm:text-[42px] lg:text-[52px]">
            <span className="text-[#0B5FC6]">Technologies</span> that Power
            Digital Revolution
          </h2>

          <p className="mt-4 max-w-[900px] text-[14px] font-medium leading-7 text-[#3C5878] sm:text-[16px]">
            We build on modern technology stacks, combining proven frameworks
            and intelligent tools to deliver enterprise-grade performance,
            scalability, security, and long-term engineering flexibility.
          </p>
        </motion.div>

        <div className="mt-14 sm:mt-16 lg:mt-20 grid gap-6 lg:grid-cols-[0.82fr_3px_1.28fr] lg:gap-8">
          {/* Left list card */}
          <div className="flex flex-col justify-center overflow-hidden rounded-[16px] border border-[#CBE4FF] bg-white/80 p-5 shadow-[0_20px_50px_rgba(11,95,198,0.12),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur sm:p-6">
            {technologyStacks.map((item, index) => {
              const isActive = index === activeTech;
              const CategoryIcon = categoryIconMap[item.category] || Code2;

              return (
                <button
                  key={item.category}
                  type="button"
                  onClick={() => setActiveTech(index)}
                  className={`group relative flex w-full items-center justify-between rounded-[16px] border transition-all duration-300 my-1 px-4 py-4 text-left sm:px-5 sm:py-[18px] ${
                    isActive
                      ? "border-[#0B5FC6]/30 bg-[#F0F7FF] shadow-sm"
                      : "border-transparent bg-transparent hover:bg-slate-50/80"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0 pr-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition duration-300 ${
                        isActive
                          ? "bg-[#0B5FC6] text-white shadow-md shadow-[#0B5FC6]/30"
                          : "bg-[#EBF4FE] text-[#0B5FC6] group-hover:bg-[#0B5FC6] group-hover:text-white"
                      }`}
                    >
                      <CategoryIcon size={20} />
                    </div>

                    <span
                      className={`text-[15px] font-extrabold leading-tight transition duration-300 sm:text-[17px] ${
                        isActive
                          ? "translate-x-1 text-[#071B4D]"
                          : "text-[#557396] group-hover:translate-x-1 group-hover:text-[#071B4D]"
                      }`}
                    >
                      {item.category}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span
                      className={`flex h-8 min-w-[38px] items-center justify-center rounded-lg border px-2.5 text-[12.5px] font-bold transition duration-300 ${
                        isActive
                          ? "border-[#0B5FC6]/35 bg-white text-[#0B5FC6] shadow-sm"
                          : "border-[#CBE4FF] bg-white/80 text-[#5D7898]"
                      }`}
                    >
                      {item.count}
                    </span>

                    <motion.span
                      animate={{
                        x: isActive ? 0 : -6,
                        opacity: isActive ? 1 : 0,
                      }}
                      transition={{ duration: 0.25 }}
                      className="text-[20px] text-[#0B5FC6]"
                    >
                      →
                    </motion.span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Vertical progress bar */}
          <div className="relative hidden overflow-hidden rounded-full bg-[#CBE4FF] lg:block">
            <motion.div
              animate={{ height: `${progress}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 22 }}
              className="absolute left-0 top-0 w-full rounded-full bg-[#0B5FC6] shadow-[0_0_18px_rgba(11,95,198,0.35)]"
            />
          </div>

          {/* Right detail card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[16px] border border-[#CBE4FF] bg-[linear-gradient(145deg,rgba(255,255,255,0.98)_0%,rgba(238,247,255,0.96)_48%,rgba(224,241,255,0.96)_100%)] p-7 shadow-[0_28px_80px_rgba(11,95,198,0.16)] sm:p-9 lg:p-10">
            <div className="pointer-events-none absolute -right-16 -top-20 h-[260px] w-[260px] rounded-full bg-[#47BFFF]/24 blur-[90px]" />
            <div className="pointer-events-none absolute bottom-[-100px] left-[-80px] h-[250px] w-[250px] rounded-full bg-[#D9C8FF]/32 blur-[100px]" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.category}
                initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex h-full min-h-0 flex-col"
              >
                <div className="flex items-start justify-between gap-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] bg-[#0B5FC6] text-white shadow-lg shadow-[#0B5FC6]/30">
                      <ActiveCategoryIcon size={28} />
                    </div>

                    <div>
                      <p className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-[#0B5FC6]">
                        Stack {String(activeTech + 1).padStart(2, "0")}
                      </p>

                      <h3 className="mt-1 text-[24px] font-black leading-[1.1] tracking-[-0.035em] text-[#071B4D] sm:text-[32px]">
                        {activeItem.title}
                      </h3>
                    </div>
                  </div>

                  <span className="rounded-full border border-[#CBE4FF] bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#0B5FC6] shadow-sm">
                    {activeItem.count} tools
                  </span>
                </div>

                <p className="mt-4 max-w-[780px] text-[13.5px] font-medium leading-6 text-[#4D6685] sm:text-[15px]">
                  {activeItem.summary}
                </p>

                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: {
                      transition: { staggerChildren: 0.04 },
                    },
                  }}
                  className="mt-6 flex flex-wrap content-start gap-2.5"
                >
                  {activeItem.tags.map((tag) => {
                    const TagIcon = getTagIcon(tag, activeItem.category);

                    return (
                      <motion.span
                        key={tag}
                        variants={{
                          hidden: { opacity: 0, y: 9, scale: 0.96 },
                          visible: { opacity: 1, y: 0, scale: 1 },
                        }}
                        transition={{ duration: 0.24 }}
                        whileHover={{ y: -3, scale: 1.04 }}
                        className="cursor-default rounded-xl border border-[#CBE4FF] bg-white px-4 py-2.5 text-[13px] font-extrabold leading-none text-[#17446F] shadow-[0_6px_18px_rgba(11,95,198,0.08)] transition-all duration-300 hover:border-[#0B5FC6] hover:bg-[#F2FAFF] hover:shadow-md sm:text-[14px] flex items-center gap-2.5"
                      >
                        <TagIcon size={16} className="text-[#0B5FC6]" />
                        {tag}
                      </motion.span>
                    );
                  })}
                </motion.div>

                {/* Enterprise Ready Feature Badge Banner */}
                <div className="mt-6 rounded-[16px] border border-[#CBE4FF]/80 bg-[#F4F9FF]/80 p-4 sm:p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B5FC6] text-white shadow-md shadow-[#0B5FC6]/25">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <p className="text-[13px] font-extrabold text-[#071B4D]">
                        Enterprise-Ready Architecture
                      </p>
                      <p className="text-[11.5px] font-medium text-[#4D6685]">
                        High availability, production security, and seamless engineering integration.
                      </p>
                    </div>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#0B5FC6]/10 px-3 py-1 text-[11px] font-extrabold text-[#0B5FC6]">
                    <Zap size={13} /> Production Stacks
                  </span>
                </div>

                <div className="mt-6 flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
                  <div className="flex items-center gap-2">
                    {technologyStacks.map((item, index) => (
                      <button
                        key={item.category}
                        type="button"
                        aria-label={`Show ${item.category}`}
                        onClick={() => setActiveTech(index)}
                        className={`h-2.5 rounded-full transition-all duration-300 ${
                          activeTech === index
                            ? "w-9 bg-[#0B5FC6]"
                            : "w-2.5 bg-[#B7D6F4] hover:bg-[#7DBCEF]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}


/* `wide` cards span two columns and lay their icon beside the number,
   which is what gives the grid its alternating bento rhythm. */
const statHighlights = [
  {
    Icon: LayoutGrid,
    prefix: "",
    number: 10,
    suffix: "+",
    label: "Industry Suites",
    chip: "from-[#3B8EF6] to-[#1F62D8]",
    wide: true,
  },
  {
    Icon: Workflow,
    prefix: "",
    number: 50,
    suffix: "+",
    label: "Smart Automation Workflows",
    chip: "from-[#F9A23B] to-[#EF6C1F]",
  },
  {
    Icon: MessagesSquare,
    prefix: "",
    number: 1,
    suffix: "M+",
    label: "Customer Conversations Managed",
    chip: "from-[#C46BF0] to-[#8B3FE0]",
  },
  {
    Icon: Gauge,
    prefix: "",
    number: 98,
    suffix: "%",
    label: "Message Delivery Rate",
    chip: "from-[#22C99B] to-[#0E9E76]",
  },
  {
    Icon: Users,
    prefix: "",
    number: 500,
    suffix: "+",
    label: "Businesses Onboarded",
    chip: "from-[#F56E8A] to-[#E0355F]",
  },
  {
    Icon: Plug,
    prefix: "",
    number: 25,
    suffix: "+",
    label: "Apps & API Integrations",
    chip: "from-[#7C8BF5] to-[#4B5BE0]",
    wide: true,
  },
];

function CountUpValue({ value, prefix, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    if (!isInView || !ref.current) return undefined;

    const node = ref.current;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        node.textContent = `${prefix}${Math.round(latest)}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [isInView, value, prefix, suffix]);

  return (
    <span ref={ref}>
      {prefix}0{suffix}
    </span>
  );
}

function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#F6FAFF_40%,#EEF6FF_75%,#FFFFFF_100%)] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28 xl:px-20 border-t border-slate-100">
      <div className="pointer-events-none absolute left-1/2 top-[-150px] h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[#CFEAFF]/60 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-[-180px] right-[6%] h-[400px] w-[550px] rounded-full bg-[#DDF3FF]/70 blur-[160px]" />

      {/* Luminous Tech Grid for this section */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          maskImage:
            "radial-gradient(ellipse 90% 70% at 50% 50%, black 25%, rgba(0,0,0,0.5) 60%, transparent 95%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 50% 50%, black 25%, rgba(0,0,0,0.5) 60%, transparent 95%)",
        }}
      >
        <svg
          className="absolute inset-0 h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <defs>
            <pattern
              id="stats-luminous-grid"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="rgba(185, 202, 222, 0.5)"
                strokeWidth="1"
              />
              <path
                d="M -3.5 0 L 3.5 0 M 0 -3.5 L 0 3.5"
                fill="none"
                stroke="rgba(255, 255, 255, 0.95)"
                strokeWidth="1.1"
              />
              <circle cx="0" cy="0" r="1.1" fill="#38BDF8" opacity="0.85" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#stats-luminous-grid)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="text-[30px] font-extrabold leading-[1.12] tracking-[-0.04em] text-[#071B4D] sm:text-[40px] lg:text-[48px]"
        >
          Powering Smarter Customer Conversations at Scale
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mx-auto mt-4 max-w-[640px] text-[15px] font-medium leading-7 text-[#4F6683] sm:text-[17px]"
        >
          One platform for campaigns, support, automation, and AI-powered
          engagement.
        </motion.p>

        <div className="mt-12 grid grid-cols-1 gap-4 text-left sm:mt-14 sm:grid-cols-2 lg:grid-cols-10 lg:gap-5">
          {statHighlights.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative min-h-[112px] overflow-hidden rounded-[16px] border border-white/80 bg-white/85 p-5 shadow-[0_16px_36px_rgba(7,27,77,0.07)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/95 hover:shadow-[0_22px_44px_rgba(7,27,77,0.12)] sm:p-6 ${
                stat.wide
                  ? "flex gap-5 lg:col-span-4"
                  : "flex flex-col lg:col-span-3"
              }`}
            >
              <span
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] bg-gradient-to-br text-white shadow-[0_10px_22px_rgba(11,95,198,0.22)] ${stat.chip}`}
              >
                <stat.Icon size={26} strokeWidth={2.2} />
              </span>

              {/* Wide cards sit their number beside the icon; narrow ones stack it below. */}
              <div className={stat.wide ? "min-w-0" : "contents"}>
                <p
                  className={`!mb-0 text-[34px]! font-extrabold! leading-none! tracking-[-0.035em] !text-[#071B4D] sm:text-[40px]! lg:text-[46px]! ${
                    stat.wide ? "" : "mt-auto pt-3"
                  }`}
                >
                  <CountUpValue value={stat.number} prefix={stat.prefix} suffix={stat.suffix} />
                </p>

                <p className="!mb-0 !mt-2 text-[14px]! font-medium! leading-6! !text-[#5B667A] sm:text-[15px]!">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* `delay` lets the desktop ring hand each card the same timing as its orbit icon. */
function IndustryNode({ industry, index, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.58,
        delay: delay ?? index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex items-center gap-4"
    >
      <div className="relative shrink-0">
        <div
          className={`absolute left-1/2 top-[72%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#93D7FF_0%,#D9F1FF_44%,rgba(255,255,255,0)_75%)] opacity-95 blur-[3px] ${
            industry.compact ? "h-[16px] w-[96px]" : "h-[20px] w-[120px]"
          }`}
        />
        <div
          className={`absolute left-1/2 top-[73%] -translate-x-1/2 rounded-full border border-[#E1F2FF] bg-[linear-gradient(180deg,rgba(255,255,255,0.7),rgba(234,246,255,0.8))] shadow-[0_10px_30px_rgba(43,137,248,0.08)] ${
            industry.compact ? "h-[26px] w-[118px]" : "h-[32px] w-[146px]"
          }`}
        />
        <div
          className={`absolute left-1/2 top-[78%] -translate-x-1/2 rounded-full bg-[#CFEFFF] blur-[5px] ${
            industry.compact ? "h-[9px] w-[86px]" : "h-[11px] w-[106px]"
          }`}
        />

        <div
          className={`relative flex items-center justify-center rounded-[16px] border border-white/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.98)_0%,rgba(241,248,255,0.95)_100%)] shadow-[0_22px_48px_rgba(35,123,214,0.10)] transition duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_28px_56px_rgba(35,123,214,0.14)] ${
            industry.compact ? "h-[84px] w-[112px]" : "h-[104px] w-[138px]"
          }`}
        >
          <div className="absolute inset-[8px] rounded-[12px] bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0)_55%)]" />
          <img
            src={industry.image}
            alt={industry.title}
            draggable={false}
            className={`relative z-10 rounded-[16px] object-cover shadow-[0_12px_24px_rgba(11,76,145,0.12)] transition duration-700 group-hover:scale-[1.05] ${
              industry.compact ? "h-[60px] w-[89px]" : "h-[74px] w-[110px]"
            }`}
            style={{ objectPosition: industry.imagePosition }}
          />
        </div>
      </div>

      <div className={industry.compact ? "min-w-0 max-w-[190px]" : "min-w-0 max-w-[196px]"}>
        <h3 className={`font-extrabold leading-[1.1] tracking-[-0.03em] text-[#071B4D] ${industry.compact ? "text-[13px]" : "text-[15px]"}`}>
          {industry.title}
        </h3>
        <p className={`mt-2 font-medium leading-6 text-[#566C89] ${industry.compact ? "text-[11.5px]" : "text-[12.5px]"}`}>
          {industry.description}{" "}
          <span className="inline-flex h-6 w-6 shrink-0 -translate-y-0.5 items-center justify-center rounded-full border border-[#CDE2F7] bg-white/94 align-middle text-[12px] text-[#2A84F6] shadow-[0_6px_14px_rgba(26,96,188,0.08)] transition duration-300 group-hover:translate-x-1 group-hover:border-[#2A84F6]">
            →
          </span>
        </p>
      </div>
    </motion.div>
  );
}

function IndustriesSection() {
  const desktopNodes = [
    { ...industries[0], style: "left-[2.5%] top-[18%]" },
    { ...industries[1], style: "left-[1.5%] top-[39%]" },
    { ...industries[2], style: "left-[5%] top-[62%]" },
    { ...industries[3], style: "left-[16%] top-[80%]" },
    { ...industries[4], style: "right-[15.5%] top-[80%]" },
    { ...industries[5], style: "right-[3.5%] top-[62%]" },
    { ...industries[6], style: "right-[1.8%] top-[39%]" },
    { ...industries[7], style: "right-[4.8%] top-[18%]" },
  ];

  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-24 xl:px-20 border-t border-slate-100/80">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(112,208,255,0.08)_0%,rgba(112,208,255,0.03)_28%,rgba(255,255,255,0)_58%)]" />
      <div className="pointer-events-none absolute left-[-12%] top-[36%] h-[420px] w-[560px] rounded-full border border-[#EBF4FD] opacity-40" />
      <div className="pointer-events-none absolute right-[-10%] top-[36%] h-[420px] w-[560px] rounded-full border border-[#EBF4FD] opacity-40" />
      <div className="pointer-events-none absolute left-[-10%] top-[39%] h-[300px] w-[520px] rounded-full border border-[#EEF6FD] opacity-35" />
      <div className="pointer-events-none absolute right-[-9%] top-[39%] h-[300px] w-[520px] rounded-full border border-[#EEF6FD] opacity-35" />
      <div className="pointer-events-none absolute left-[-8%] top-[18%] h-[360px] w-[360px] rounded-full bg-[#CFEAFF]/35 blur-[120px]" />
      <div className="pointer-events-none absolute right-[-8%] top-[16%] h-[360px] w-[360px] rounded-full bg-[#DDF3FF]/35 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-[1640px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-[1400px] text-center"
        >
          <h2 className="text-[30px] font-extrabold leading-[1.08] tracking-[-0.045em] text-[#071B4D] sm:text-[42px] lg:whitespace-nowrap lg:text-[52px]">
            Built for Every Industry That Runs on{" "}
            <span className="bg-[linear-gradient(90deg,#2A7FFF_0%,#58BFFF_100%)] bg-clip-text text-transparent">Conversations</span>
          </h2>

          <p className="mx-auto mt-6 max-w-[860px] text-[15px] font-medium leading-7 text-[#536B89] sm:text-[17px] sm:leading-8">
            Vertex automates conversations, workflows, and customer interactions across industries,
            driving efficiency, compliance, and exceptional experiences.
          </p>
        </motion.div>

        <div className="relative mt-14 hidden min-h-[980px] lg:block">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={{ hidden: {}, visible: {} }}
            className="absolute left-1/2 top-[44%] z-20 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="absolute inset-0 rounded-full border border-[#E1EDFB]" />

            <motion.div
              className="absolute inset-0"
              animate={{ rotate: 360 }}
              transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            >
              {[
                { Icon: ShoppingBag, angle: 135, color: "#EA4C89" },
                { Icon: Landmark, angle: 180, color: "#7C3AED" },
                { Icon: Truck, angle: 225, color: "#F5A524" },
                { Icon: Building2, angle: 270, color: "#0EA5E9" },
                { Icon: Wallet, angle: 315, color: "#16A34A" },
                { Icon: Plane, angle: 0, color: "#2563EB" },
                { Icon: Stethoscope, angle: 45, color: "#EF4444" },
                { Icon: GraduationCap, angle: 90, color: "#F97316" },
              ].map(({ Icon, angle, color }, index) => {
                const radius = 205;
                const rad = (angle * Math.PI) / 180;
                const x = Math.cos(rad) * radius;
                const y = -Math.sin(rad) * radius;

                return (
                  <div
                    key={angle}
                    className="absolute left-1/2 top-1/2 z-30"
                    style={{ transform: `translate(-50%, -50%) translate(${x}px, ${y}px)` }}
                  >
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, scale: 0 },
                        visible: {
                          opacity: 1,
                          scale: 1,
                          transition: { duration: 0.5, delay: index * 0.35, type: "spring", stiffness: 180, damping: 16 },
                        },
                      }}
                    >
                      <motion.div
                        className="flex h-14 w-14 items-center justify-center rounded-full border border-[#E4EEF9] bg-white shadow-[0_14px_30px_rgba(20,90,180,0.12)]"
                        style={{ color }}
                        animate={{ rotate: -360 }}
                        transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
                      >
                        <Icon size={22} strokeWidth={2.1} />
                      </motion.div>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>

            <div className="absolute inset-[64px] rounded-full bg-[radial-gradient(circle_at_50%_34%,rgba(255,255,255,0.98)_0%,rgba(247,251,255,0.96)_60%,rgba(236,244,255,0.92)_100%)] shadow-[0_40px_110px_rgba(28,110,220,0.14)]" />
            <div className="absolute inset-[64px] rounded-full border border-[#DCEAFA]" />

            <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-white shadow-[0_18px_38px_rgba(28,110,220,0.18)]">
                <img
                  src={sitePath("/assets/images/logo.png")}
                  alt="Vertex"
                  className="h-16 w-16 object-contain"
                />
              </div>
            </div>
          </motion.div>

          {desktopNodes.map((industry, index) => (
            <div key={industry.title} className={`absolute z-30 ${industry.style}`}>
              <IndustryNode industry={industry} index={index} />
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:hidden">
          {industries.map((industry, index) => (
            <div key={industry.title} className="rounded-[16px] border border-[#D8EAF9] bg-white/76 p-4 shadow-[0_18px_44px_rgba(19,90,170,0.08)] backdrop-blur-sm">
              <IndustryNode industry={industry} index={index} />
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 grid overflow-hidden rounded-[16px] border border-[#D9EAF8] bg-white/82 shadow-[0_18px_50px_rgba(16,90,170,0.08)] backdrop-blur-md sm:grid-cols-2 lg:grid-cols-5"
        >
          {industryFeatures.map((feature, index) => (
            <div
              key={feature}
              className={`flex items-center justify-center gap-3 px-5 py-5 text-center ${index !== industryFeatures.length - 1 ? "border-b border-[#DCEAF7] sm:border-r lg:border-b-0" : ""}`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EEF6FF] text-[15px] text-[#0B72E7] shadow-[0_8px_18px_rgba(11,114,231,0.08)]">
                {index === 0 ? "◫" : index === 1 ? "⌘" : index === 2 ? "◎" : index === 3 ? "▣" : "✣"}
              </span>
              <span className="text-[12px] font-bold leading-5 text-[#314D70]">{feature}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const ABOUT_CSS = `
@keyframes vs-pulse {
  0% { transform: scale(0.55); opacity: 0.9; }
  100% { transform: scale(1.25); opacity: 0; }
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
  opacity: 0.45;
}
@media (max-width: 768px) {
  .about-page .ps-section-heading {
    white-space: normal !important;
    font-size: clamp(1.45rem, 6.4vw, 2rem) !important;
    line-height: 1.2 !important;
  }
}
`;
const SHELL =
  "mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20";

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
      className={`flex flex-col items-center text-center whitespace-nowrap ${className}`}
    >
      {/* Clean icon with mobile responsive sizing */}
      <div
        className="flex h-5 w-5 items-center justify-center sm:h-8 sm:w-8 lg:h-11 lg:w-11 transition-transform duration-300 [&>svg]:h-3.5 [&>svg]:w-3.5 sm:[&>svg]:h-5 sm:[&>svg]:w-5 lg:[&>svg]:h-6 lg:[&>svg]:w-6"
        style={{ color: iconColor }}
      >
        {children}
      </div>

      <span
        className="mt-0.5 hidden text-[6.5px] font-bold leading-none sm:block sm:mt-1.5 sm:text-[10px] lg:text-[12px]"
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
  sky: "#7DD3FC",
  mid: "#D9EFFD",
  seam: "#0EA5E9",
  deep: "#0284C7",
  ink: "#0369A1",
};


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
  userInteractedAt: { current: 0 },
  isHoveringCards: { current: false },
  setIsHoveringCards: () => {},
});

function RotaryProvider({ children }) {
  const [opAngle, setOpAngle] = useState(0);
  const [channel, setChannel] = useState("whatsapp");
  const dragDist = useRef(0);
  const userInteractedAt = useRef(0);
  const isHoveringCards = useRef(false);

  // Auto-shift active channel: exactly 8 seconds per channel transition
  useEffect(() => {
    const intervalMs = 8000; // 8 seconds
    const timer = setInterval(() => {
      // Don't auto-advance if user is hovering over foundation cards OR recently interacted (clicked or dragged within last 8s)
      if (isHoveringCards.current) return;
      if (Date.now() - userInteractedAt.current < intervalMs) return;

      setChannel((prevChannel) => {
        const currentIndex = CHANNELS.findIndex((c) => c.id === prevChannel);
        const nextIndex = (currentIndex + 1) % CHANNELS.length;
        return CHANNELS[nextIndex].id;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, []);

  const handleSetChannel = useCallback((newCh) => {
    userInteractedAt.current = Date.now();
    setChannel(newCh);
  }, []);

  const handleSetHoveringCards = useCallback((isHovering) => {
    isHoveringCards.current = isHovering;
    if (!isHovering) {
      // Reset interaction timestamp when mouse leaves so user gets a full 8s before next rotation
      userInteractedAt.current = Date.now();
    }
  }, []);

  return (
    <RotaryCtx.Provider
      value={{
        opAngle,
        setOpAngle,
        channel,
        setChannel: handleSetChannel,
        dragDist,
        userInteractedAt,
        isHoveringCards,
        setIsHoveringCards: handleSetHoveringCards,
      }}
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
  const { opAngle, setOpAngle, channel, setChannel, dragDist, userInteractedAt } = useContext(RotaryCtx);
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

  const currentChannelRef = useRef(channel);

  /* Ring 2 selection snap:
     Active channel is always centered at 12 o'clock at rest (0°).
     When switching channels (via click or auto-rotation), start at the signed offset
     so the incoming channel starts at its visual screen position, then smoothly spring
     back to 0 so the active channel rests perfectly at 12 o'clock center! */
  useEffect(() => {
    if (ring !== "op") return;

    const prevId = currentChannelRef.current;
    currentChannelRef.current = channel;

    const prevIdx = Math.max(0, CHANNELS.findIndex((item) => item.id === prevId));
    const nextIdx = Math.max(0, CHANNELS.findIndex((item) => item.id === channel));
    if (prevIdx === nextIdx) return;

    // Shortest angular step in a cycle of 8 channels (-3 to +4)
    const stepDiff = ((((nextIdx - prevIdx) % 8) + 12) % 8) - 4;
    const step = 36; // 180 / 5 visible channels
    const startAngle = stepDiff * step;

    commitRef.current(startAngle);
    velRef.current = 0;
    snapTargetRef.current = 0;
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
    if (userInteractedAt) userInteractedAt.current = Date.now();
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
    if (userInteractedAt) userInteractedAt.current = Date.now();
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

    if (ring === "op" && dragDist.current > 6) {
      const step = 36; // 180 / 5 visible channels
      const shift = Math.round(-angleRef.current / step);
      if (shift !== 0) {
        const N = CHANNELS.length;
        const currentIdx = Math.max(0, CHANNELS.findIndex((ch) => ch.id === channel));
        const newIdx = ((currentIdx + shift) % N + N) % N;
        currentChannelRef.current = CHANNELS[newIdx].id;
        commit(angleRef.current + shift * step);
        setChannel(CHANNELS[newIdx].id);
      }
      velRef.current = 0;
      snapTargetRef.current = 0;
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
  { id: "mail", icon: FaEnvelope, color: "#EAB308", label: "Email" },
  { id: "sms", icon: MdMessage, color: "#EA580C", label: "SMS" },
  { id: "ai", icon: Sparkle, color: "#8B5CF6", label: "AI" },
  { id: "whatsapp", icon: FaWhatsapp, color: "#25D366", label: "WhatsApp" },
  { id: "messenger", icon: FaFacebookMessenger, color: "#0084FF", label: "Messenger" },
  { id: "instagram", icon: FaInstagram, color: "#E1306C", label: "Instagram" },
  { id: "telegram", icon: Send, color: "#0EA5E9", label: "Telegram" },
  { id: "widget", icon: MdWidgets, color: "#0D9488", label: "Web Widget" },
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
  const lightColor = alphaColor(base, 0.36);
  const softBorder = alphaColor(base, 0.24);
  const lighterTint = alphaColor(base, 0.18);

  return {
    base,
    light: lightColor,
    softBorder,
    deep: darkenHex(base, 0.20),
    ring2Base: "transparent",
    ring2Hover: alphaColor(base, 0.06),
    ring2Selected: lighterTint,
    ring3Base: "transparent",
    ring3Hover: alphaColor(base, 0.04),
    ring4Base: "transparent",
    ring4Hover: alphaColor(base, 0.025),
    line: lightColor,
    borderStrong: lightColor,
    borderSoft: softBorder,
    shadow: alphaColor(base, 0.12),
    shadowSoft: alphaColor(base, 0.08),
    shadowRest: alphaColor(base, 0.05),
    glow: alphaColor(base, 0.14),
    pulse: alphaColor(base, 0.08),
    pulseSoft: alphaColor(base, 0.04),
    text: darkenHex(base, 0.20),
  };
}

/* Selected channel ke hisaab se ring 3 (product) ka content. */
const CHANNEL_CONTENT = {
  whatsapp: {
    product: [
      { icon: Bot, label: "Chatbot" },
      { icon: MousePointerClick, label: "Button" },
      { icon: Megaphone, label: "Broadcast" },
      { icon: IndianRupee, label: "Pay" },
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
  messenger: {
    product: [
      { icon: MessageSquareText, label: "Messenger Bot" },
      { icon: Megaphone, label: "Campaigns" },
      { icon: MousePointerClick, label: "Click Ads" },
      { icon: Users, label: "Leads" },
      { icon: Star, label: "Reviews" },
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
  widget: {
    product: [
      { icon: Bot, label: "Live AI Bot" },
      { icon: FaWhatsapp, label: "WA Launcher" },
      { icon: MousePointerClick, label: "Lead Capture" },
      { icon: Zap, label: "Co-Browsing" },
      { icon: Users, label: "Live Agent" },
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
   OrbitLoop — icons ko arc par LOOP karata hai.
   Ring ghoomta hai to icon right horizon se neeche jaate hi turant
   left horizon se upar aa jaata hai (aur ulta) — infinite carousel.
*/
function OrbitLoop({
  items,
  visibleCount = null,
  totalSlots = null,
  isMobile = false,
  radius = 41,
  textRadius = null,
  textSize = "1.6",
  ringId = "ring",
  render,
  renderText = null,
}) {
  const angle = useContext(AngleCtx);
  const N = items.length;
  const count = visibleCount || N;
  const fullN = totalSlots || (count * 2);
  const step = 180 / count; // 180 / count
  const pillWidth = isMobile ? Number(textSize) + 3.15 : Number(textSize) + 1.2;

  // Multi-slot items covering full wheel wrapping space
  const fullItems = Array.from({ length: fullN }, (_, i) => ({
    item: items[i % N],
    origIndex: i % N,
    slotIndex: i,
  }));

  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {/* 1. Sector Icons positioned along upper radius with continuous 360° wrapping */}
      {fullItems.map(({ item, origIndex, slotIndex }) => {
        const base = -90 + step / 2 + slotIndex * step; // Base angle in 360° space
        const phi = ((((base + angle + 180) % 360) + 360) % 360) - 180; // [-180, 180)
        const edge = 90 - Math.abs(phi); // Distance from horizon

        if (isMobile ? edge < 0 : edge < -10) return null;

        const rad = (phi * Math.PI) / 180;
        const left = 50 + radius * Math.sin(rad);
        const top = 50 - radius * Math.cos(rad);
        const opacity = isMobile ? 1 : Math.max(0, Math.min(1, edge / 10));

        return (
          <div
            key={`icon-${ringId}-${slotIndex}`}
            className="absolute origin-center will-change-transform"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              opacity,
              transform: `translate(-50%, -50%) rotate(${phi}deg)`,
            }}
          >
            {render(item, origIndex, phi, opacity, slotIndex)}
          </div>
        );
      })}

      {/* 2. Full-width curved text background band & text rendered along the inner curvature radius */}
      {textRadius && (
        <svg
          viewBox="0 0 100 100"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible select-none"
        >
          <defs>
            {fullItems.map(({ item, origIndex, slotIndex }) => {
              const base = -90 + step / 2 + slotIndex * step;
              const phi = ((((base + angle + 180) % 360) + 360) % 360) - 180;
              const edge = 90 - Math.abs(phi);
              if (isMobile ? edge < 0 : edge < -10) return null;

              const spanDeg = step; // Full width of the sector in curvature
              const startAngle = phi - spanDeg / 2;
              const endAngle = phi + spanDeg / 2;
              const startRad = (startAngle * Math.PI) / 180;
              const endRad = (endAngle * Math.PI) / 180;
              const x1 = (50 + textRadius * Math.sin(startRad)).toFixed(3);
              const y1 = (50 - textRadius * Math.cos(startRad)).toFixed(3);
              const x2 = (50 + textRadius * Math.sin(endRad)).toFixed(3);
              const y2 = (50 - textRadius * Math.cos(endRad)).toFixed(3);
              const pathD = `M ${x1} ${y1} A ${textRadius} ${textRadius} 0 0 1 ${x2} ${y2}`;
              const pathId = `curved-path-${ringId}-${textRadius}-${slotIndex}`;

              return <path key={pathId} id={pathId} d={pathD} fill="none" />;
            })}
          </defs>
          {fullItems.map(({ item, origIndex, slotIndex }) => {
            const base = -90 + step / 2 + slotIndex * step;
            const phi = ((((base + angle + 180) % 360) + 360) % 360) - 180;
            const edge = 90 - Math.abs(phi);

            if (isMobile ? edge < 0 : edge < -10) return null;

            const opacity = isMobile ? 1 : Math.max(0, Math.min(1, edge / 10));
            const pathId = `curved-path-${ringId}-${textRadius}-${slotIndex}`;

            if (renderText) {
              return renderText(item, origIndex, pathId, opacity, pillWidth, slotIndex);
            }

            const itemColor = item.color || "#0284C7";
            const pillBg = alphaColor(itemColor, 0.16);

            return (
              <g key={`curved-group-${ringId}-${slotIndex}`} style={{ opacity }}>
                {/* Full-width curved background ribbon along the curvature */}
                <use
                  href={`#${pathId}`}
                  stroke={pillBg}
                  strokeWidth={pillWidth}
                  strokeLinecap="butt"
                  fill="none"
                />
                <text
                  dominantBaseline="central"
                  className="select-none pointer-events-none"
                >
                  <textPath
                    href={`#${pathId}`}
                    startOffset="50%"
                    textAnchor="middle"
                    fill={darkenHex(itemColor, 0.25)}
                    fontSize={textSize}
                    fontWeight="700"
                    letterSpacing="0.025em"
                    className="font-sans"
                    dominantBaseline="central"
                    alignmentBaseline="central"
                  >
                    {item.label}
                  </textPath>
                </text>
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}

/*
   PieSectors — reusable full-circle segmented disc.
   `visibleCount` = upar ke semicircle par kitne icon/segments dikhne hain.
   Full circle me uske double sectors bante hain, isliye rotation ke waqt
   separators aur hover wedge kabhi break nahi hote.
*/
function PieSectors({
  visibleCount = 5,
  baseFill = "transparent",
  hoverFill = "transparent",
  lineColor = null,
  borderColor = null,
  selectedIndex = null,
  selectedChannelId = null,
  selectedFill = null,
  selectedShadowColor = null,
  hoverShadowColor = null,
  restShadowColor = null,
  discShadowColor = null,
  onSectorClick = null,
  separatorLength = 24,
  innerRadius = 0,
}) {
  const { channel } = useContext(RotaryCtx);
  const theme = getChannelTheme(channel);
  const [hovered, setHovered] = useState(null);
  const fullCount = visibleCount * 2;
  const step = 360 / fullCount;
  const R = 50;

  const activeBorderColor = borderColor || theme.light;
  const activeLineColor = lineColor || theme.light;
  const activeDiscShadow =
    discShadowColor ||
    `0 6px 16px -4px ${theme.shadowSoft}, inset 0 1px 4px ${theme.glow}`;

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
      className="absolute inset-0 rounded-full backdrop-blur-3xl backdrop-saturate-150 transition-all duration-500"
      style={{
        backgroundColor: baseFill && baseFill !== "transparent" ? baseFill : "rgba(255,255,255,0.35)",
        border: `1px solid ${activeBorderColor}`,
        boxShadow: activeDiscShadow,
        ...(innerRadius > 0
          ? {
              maskImage: `radial-gradient(circle at 50% 50%, transparent 0%, transparent ${innerRadius}%, black ${innerRadius + 0.3}%, black 100%)`,
              WebkitMaskImage: `radial-gradient(circle at 50% 50%, transparent 0%, transparent ${innerRadius}%, black ${innerRadius + 0.3}%, black 100%)`,
            }
          : {}),
      }}
    >
      {Array.from({ length: fullCount }, (_, index) => {
        const mid = -90 + step / 2 + index * step;
        const isHover = hovered === index;
        const isSelected = selectedChannelId
          ? CHANNELS[index % CHANNELS.length].id === selectedChannelId
          : selectedIndex !== null && index % visibleCount === selectedIndex;

        return (
          <div
            key={index}
            suppressHydrationWarning
            role={onSectorClick ? "button" : undefined}
            tabIndex={onSectorClick ? 0 : undefined}
            onPointerEnter={() => setHovered(index)}
            onPointerLeave={() =>
              setHovered((current) => (current === index ? null : current))
            }
            onClick={() => onSectorClick?.(index)}
            onKeyDown={(event) => {
              if (!onSectorClick) return;
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSectorClick(index);
              }
            }}
            className={`absolute inset-0 transition-colors duration-300 ease-out ${
              onSectorClick ? "cursor-pointer" : ""
            }`}
            style={{
              clipPath: `polygon(50% 50%, ${arcPoints(mid)})`,
              backgroundColor: isSelected
                ? selectedFill || theme.ring2Selected
                : isHover
                ? hoverFill || theme.ring2Hover
                : baseFill || "transparent",
              zIndex: isSelected ? 24 : isHover ? 20 : 1,
            }}
          />
        );
      })}

      {/* Rim-only radial separators with refined 1px thickness and matching light channel color */}
      <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-full">
        {Array.from({ length: fullCount }, (_, index) => {
          const deg = -90 + index * step;
          return (
            <span
              key={`${index}-${deg}`}
              className="absolute left-1/2 top-0 h-full w-[1px] -translate-x-1/2 transition-all duration-500"
              style={{
                background: `linear-gradient(to bottom, ${activeLineColor} 0%, ${activeLineColor} ${separatorLength}%, transparent ${separatorLength}%, transparent 100%)`,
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

/* Ring 2 — selected segment is highlighted with channel glow */
function ChannelPieSectors({ isMobile = false }) {
  const { channel, setChannel, dragDist } = useContext(RotaryCtx);
  const theme = getChannelTheme(channel);
  const visibleCount = 5;

  return (
    <PieSectors
      visibleCount={visibleCount}
      baseFill={theme.ring2Base}
      selectedIndex={2}
      selectedFill={theme.ring2Selected}
      hoverFill={theme.ring2Hover}
      lineColor={theme.light}
      borderColor={theme.light}
      discShadowColor={`0 6px 16px -4px ${theme.shadowSoft}, inset 0 1px 4px ${theme.glow}`}
      separatorLength={isMobile ? 30.0 : 39.5}
      innerRadius={isMobile ? 20.0 : 0}
      onSectorClick={(index) => {
        if (dragDist.current > 4) return;
        const N = CHANNELS.length;
        const activeIdx = Math.max(0, CHANNELS.findIndex((item) => item.id === channel));
        const targetItem = CHANNELS[((activeIdx + (index - 2)) % N + N) % N];
        if (targetItem) setChannel(targetItem.id);
      }}
    />
  );
}

/* Ring 2 — clickable channel icons (looping). Click = channel select. Curved text along inner curvature. */
function ChannelIcons({ isMobile = false }) {
  const { channel, setChannel, dragDist } = useContext(RotaryCtx);
  const theme = getChannelTheme(channel);

  const activeIdx = Math.max(0, CHANNELS.findIndex((item) => item.id === channel));
  const N = CHANNELS.length;

  // Exactly 10 slots covering full 360° circle (36° per slot).
  // Slot 2 is ALWAYS the active channel (12 o'clock, 0° apex).
  // Zero duplicate slots, zero overlapping text!
  const channelItems = Array.from({ length: 10 }, (_, i) => {
    const offset = i - 2;
    return CHANNELS[((activeIdx + offset) % N + N) % N];
  });

  return (
    <OrbitLoop
      items={channelItems}
      visibleCount={5}
      totalSlots={10}
      isMobile={isMobile}
      radius={isMobile ? 41.8 : 43.45}
      textRadius={isMobile ? 33.2 : 36.91}
      textSize={isMobile ? "2.85" : "1.65"}
      ringId={`channels-${isMobile ? "m" : "d"}-${channel}`}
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
            className="pointer-events-auto flex items-center justify-center bg-transparent select-none cursor-pointer group"
          >
            <span
              className={`flex items-center justify-center transition-all duration-300 ${
                active
                  ? "opacity-100"
                  : "opacity-90 group-hover:scale-110 group-hover:opacity-100"
              }`}
              style={{
                color: c.color,
                filter: active
                  ? isMobile
                    ? `drop-shadow(0 2px 4px ${theme.shadow})`
                    : `drop-shadow(0 4px 8px ${theme.shadow})`
                  : "none",
              }}
            >
              <Icon
                className={
                  isMobile
                    ? "h-[16px] w-[16px] min-[390px]:h-[17px] min-[390px]:w-[17px]"
                    : "h-[11px] w-[11px] min-[400px]:h-[13px] min-[400px]:w-[13px] sm:h-[16px] sm:w-[16px] md:h-[19px] md:w-[19px] lg:h-[22px] lg:w-[22px] xl:h-[25px] xl:w-[25px]"
                }
              />
            </span>
          </button>
        );
      }}
      renderText={(c, i, pathId, opacity, pillWidth, slotIndex) => {
        const active = channel === c.id;
        const pillBg = active ? alphaColor(c.color, 0.24) : alphaColor(c.color, 0.13);
        const textColor = active
          ? (isMobile ? darkenHex(c.color, 0.65) : darkenHex(c.color, 0.52))
          : (isMobile ? darkenHex(c.color, 0.55) : darkenHex(c.color, 0.40));
        const ribbonWidth = isMobile ? 6.0 : pillWidth;
        return (
          <g key={`curved-channel-${c.id}-${slotIndex}`} style={{ opacity }}>
            {/* Full-width curved background ribbon along the sector curvature */}
            <use
              href={`#${pathId}`}
              stroke={pillBg}
              strokeWidth={ribbonWidth}
              strokeLinecap="butt"
              fill="none"
            />
            <text
              dominantBaseline="central"
              className={`select-none pointer-events-none font-sans ${
                isMobile
                  ? ""
                  : "text-[7px] min-[400px]:text-[8px] sm:text-[9.5px] md:text-[11.5px] lg:text-[13.5px] xl:text-[15px]"
              }`}
            >
              <textPath
                href={`#${pathId}`}
                startOffset="50%"
                textAnchor="middle"
                fill={textColor}
                fontSize={isMobile ? "2.85" : "1.65"}
                fontWeight="700"
                letterSpacing={isMobile ? "0.012em" : "0.025em"}
                dominantBaseline="central"
                alignmentBaseline="central"
              >
                {c.label}
              </textPath>
            </text>
          </g>
        );
      }}
    />
  );
}

/* Ring 3 — selected channel ke products (looping, fade on change). Curved text along inner curvature. */
function ProductIcons({ isMobile = false }) {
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
        visibleCount={isMobile ? 5 : null}
        isMobile={isMobile}
        radius={isMobile ? 44.8 : 45.30}
        textRadius={isMobile ? 37.8 : 40.60}
        textSize={isMobile ? "2.4" : "1.5"}
        ringId={`product-${isMobile ? "m" : "d"}-${channel}`}
        render={(it, index) => {
          const Icon = it.icon;
          const iconColor = FUNCTION_ICON_COLORS[index % FUNCTION_ICON_COLORS.length];
          return (
            <div
              className={`flex items-center justify-center transition-transform duration-300 ${
                isMobile
                  ? "[&>svg]:h-[16px] [&>svg]:w-[16px] min-[390px]:[&>svg]:h-[17px] min-[390px]:[&>svg]:w-[17px]"
                  : "[&>svg]:h-[13px] [&>svg]:w-[13px] min-[400px]:[&>svg]:h-[15px] min-[400px]:[&>svg]:w-[15px] sm:[&>svg]:h-[18px] sm:[&>svg]:w-[18px] md:[&>svg]:h-[21px] md:[&>svg]:w-[21px] lg:[&>svg]:h-[24px] lg:[&>svg]:w-[24px] xl:[&>svg]:h-[27px] xl:[&>svg]:w-[27px]"
              }`}
              style={{ color: iconColor }}
            >
              <Icon size={26} strokeWidth={2.1} />
            </div>
          );
        }}
        renderText={(it, index, pathId, opacity, pillWidth, slotIndex) => {
          const iconColor = FUNCTION_ICON_COLORS[index % FUNCTION_ICON_COLORS.length];
          const pillBg = alphaColor(iconColor, 0.14);
          const ribbonWidth = isMobile ? 5.2 : pillWidth;
          return (
            <g key={`curved-product-${channel}-${slotIndex}`} style={{ opacity }}>
              {/* Full-width curved background ribbon along the sector curvature */}
              <use
                href={`#${pathId}`}
                stroke={pillBg}
                strokeWidth={ribbonWidth}
                strokeLinecap="butt"
                fill="none"
              />
              <text
                dominantBaseline="central"
                className={`select-none pointer-events-none font-sans ${
                  isMobile
                    ? ""
                    : "text-[7.5px] min-[400px]:text-[8.5px] sm:text-[10px] md:text-[12px] lg:text-[14px] xl:text-[15.5px]"
                }`}
              >
                <textPath
                  href={`#${pathId}`}
                  startOffset="50%"
                  textAnchor="middle"
                  fill={darkenHex(iconColor, 0.28)}
                  fontSize={isMobile ? "2.4" : "1.5"}
                  fontWeight="700"
                  letterSpacing={isMobile ? "0.012em" : "0.025em"}
                  dominantBaseline="central"
                  alignmentBaseline="central"
                >
                  {it.label}
                </textPath>
              </text>
            </g>
          );
        }}
      />
    </motion.div>
  );
}

/* Ring 4 — sectors served (looping). Curved text along inner curvature. */
function EcoIcons() {
  const items = TARGET_SECTORS;

  return (
    <div className="absolute inset-0">
      <OrbitLoop
        items={items}
        radius={46.33}
        textRadius={42.67}
        textSize="1.38"
        ringId="eco"
        render={(it) => {
          const Icon = it.icon;
          return (
            <div
              /* Ring 3 (Ecosystem / Sectors - Last): Clean large tier */
              className="flex items-center justify-center transition-transform duration-300 [&>svg]:h-[14px] [&>svg]:w-[14px] min-[400px]:[&>svg]:h-[16px] min-[400px]:[&>svg]:w-[16px] sm:[&>svg]:h-[19px] sm:[&>svg]:w-[19px] md:[&>svg]:h-[23px] md:[&>svg]:w-[23px] lg:[&>svg]:h-[26px] lg:[&>svg]:w-[26px] xl:[&>svg]:h-[29px] xl:[&>svg]:w-[29px]"
              style={{ color: it.color }}
            >
              <Icon size={28} strokeWidth={2.1} />
            </div>
          );
        }}
        renderText={(it, index, pathId, opacity, pillWidth, slotIndex) => {
          const pillBg = alphaColor(it.color, 0.10);
          return (
            <g key={`curved-eco-${slotIndex}`} style={{ opacity }}>
              {/* Full-width curved background ribbon along the sector curvature */}
              <use
                href={`#${pathId}`}
                stroke={pillBg}
                strokeWidth={pillWidth}
                strokeLinecap="butt"
                fill="none"
              />
              <text
                dominantBaseline="central"
                className="select-none pointer-events-none text-[8px] min-[400px]:text-[9px] sm:text-[10.5px] md:text-[12.5px] lg:text-[14.5px] xl:text-[16px]"
              >
                <textPath
                  href={`#${pathId}`}
                  startOffset="50%"
                  textAnchor="middle"
                  fill={darkenHex(it.color, 0.24)}
                  fontSize="1.38"
                  fontWeight="700"
                  letterSpacing="0.025em"
                  className="font-sans"
                  dominantBaseline="central"
                  alignmentBaseline="central"
                >
                  {it.label}
                </textPath>
              </text>
            </g>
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

function CoreLogo({ className = "h-auto w-[38px] object-contain sm:w-[64px] lg:w-[88px]" }) {
  return (
    <img
      src={sitePath("/assets/images/logo.png")}
      alt="Vertex Suite"
      className={className}
    />
  );
}

/* The dark dome dissolves on its way up: solid at the seam, gone by the time
   it reaches the logo — so the logo floats instead of sitting on a hard block. */
const DOME_FADE =
  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.16) 9%, rgba(0,0,0,0.55) 20%, rgba(0,0,0,0.88) 30%, #000 40%)";

function CoreDome() {
  const { channel } = useContext(RotaryCtx);
  const theme = getChannelTheme(channel);

  return (
    <div
      className="absolute inset-0 overflow-hidden rounded-full backdrop-blur-md transition-all duration-500"
      style={{
        border: `1px solid ${theme.light}`,
        boxShadow: `0 4px 14px ${theme.shadowRest}, inset 0 1px 0 rgba(255,255,255,0.95)`,
      }}
    >
      {/* Translucent glass background so the continuous global grid underneath shines right through */}
      <span
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(255,255,255,0.9) 0%, rgba(246,250,255,0.6) 45%, rgba(238,246,255,0.4) 80%, rgba(225,242,255,0.25) 100%)",
        }}
      />

      {/* Subtle radial spotlight in the center behind the logo */}
      <div className="pointer-events-none absolute left-1/2 top-[24%] z-20 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 blur-xl" />

      {/* Permanently fixed Vertex Suite center logo */}
      <div
        className="pointer-events-none absolute left-1/2 top-[24%] z-30 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
      >
        <CoreLogo className="h-auto w-[38px] object-contain sm:w-[64px] lg:w-[88px] drop-shadow-[0_12px_22px_rgba(4,31,78,0.22)]" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*   CHANNEL-SPECIFIC MASONRY MESSAGES (WhatsApp, SMS, Insta, Messenger, etc)  */
/* -------------------------------------------------------------------------- */

const CHANNEL_MESSAGE_DATA = {
  whatsapp: {
    col1: [
      {
        app: "WhatsApp",
        type: "catalog",
        verified: true,
        feature: "Catalog & WhatsApp Pay",
        industry: "E-Commerce",
        industryColor: "#0284C7",
        sender: "Forest Essentials",
        text: "Your bespoke Ayurvedic skincare ritual is ready for instant checkout.",
        catalogItem: {
          img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=100&h=100&fit=crop&q=80",
          title: "Kumkumadi Night Serum (30ml)",
          price: "₹2,475",
        },
        buttons: ["⚡ Pay via WhatsApp", "🛍️ View Catalog (8)"],
        time: "10:45 AM",
      },
      {
        app: "WhatsApp",
        type: "quick_reply",
        verified: true,
        feature: "Quick Reply Template",
        industry: "Airlines",
        industryColor: "#2563EB",
        sender: "IndiGo Airlines",
        text: "Flight 6E-204 to Mumbai is on time. Gate 4B boarding starts at 16:15.",
        buttons: ["🎫 Web Check-in", "🧳 Baggage Info", "📞 Support"],
        time: "10:40 AM",
      },
    ],
    col2: [
      {
        app: "WhatsApp",
        type: "flow",
        verified: true,
        feature: "WhatsApp Flows (Form)",
        industry: "Healthcare",
        industryColor: "#059669",
        sender: "Dr. Apollo Clinic",
        text: "Select consultation date & preferred doctor slot in one tap:",
        flowBadge: "Step 1 of 2: In-Clinic Consultation",
        buttons: ["📅 Open Booking Flow (Form)"],
        time: "10:48 AM",
      },
      {
        app: "WhatsApp",
        type: "otp",
        verified: true,
        feature: "1-Tap Authentication",
        industry: "Fintech",
        industryColor: "#D97706",
        sender: "Razorpay Secure",
        text: "1-Tap authentication code for merchant payout verification:",
        otpCode: "948201",
        time: "10:35 AM",
      },
    ],
    col3: [
      {
        app: "WhatsApp",
        type: "list",
        verified: true,
        feature: "Interactive List Menu",
        industry: "Banking",
        industryColor: "#1D4ED8",
        sender: "HDFC Priority Banking",
        text: "Explore your privileged banking services:",
        listMenu: {
          title: "Select Service Menu",
          items: ["1. Pre-Approved Home Loan", "2. Wealth Management", "3. Forex Rates"],
        },
        buttons: ["📋 View Options (3)"],
        time: "10:38 AM",
      },
      {
        app: "WhatsApp",
        type: "template",
        verified: true,
        feature: "Marketing Template",
        industry: "Fashion",
        industryColor: "#BE185D",
        sender: "ZARA Flagship Store",
        text: "VIP Preview: Autumn Collection is live for members with early-access 25% privilege.",
        buttons: ["🛍️ Shop Collection", "🏷️ Apply Coupon"],
        time: "10:30 AM",
      },
    ],
    col4: [
      {
        app: "WhatsApp",
        type: "flow",
        verified: true,
        feature: "Smart Flow Forms",
        industry: "EdTech",
        industryColor: "#8B5CF6",
        sender: "Allen Career Institute",
        text: "JEE Advance 2026 Scholarship Registration verified successfully!",
        flowBadge: "Applicant ID: #ALLEN-89104",
        buttons: ["📥 Download Hall Ticket (PDF)"],
        time: "10:25 AM",
      },
      {
        app: "WhatsApp",
        type: "quick_reply",
        verified: true,
        feature: "Automated Support",
        industry: "Logistics",
        industryColor: "#EA580C",
        sender: "Delhivery Direct",
        text: "Your shipment #DL-4890 is arriving today between 2:00 PM - 5:00 PM.",
        buttons: ["📍 Live Map", "📅 Reschedule", "📞 Courier"],
        time: "10:20 AM",
      },
    ],
  },

  sms: {
    col1: [
      {
        app: "SMS",
        type: "otp",
        verified: false,
        feature: "Instant OTP API",
        industry: "Fintech",
        industryColor: "#2563EB",
        sender: "HDFC Bank Alert",
        text: "Rs 5,420.00 debited via UPI to Amazon Pay. Avail Bal: Rs 78,420. OTP for transaction:",
        otpCode: "849201",
        time: "10:42 AM",
      },
      {
        app: "SMS",
        type: "tracking",
        verified: false,
        feature: "Live GPS Tracking",
        industry: "Logistics",
        industryColor: "#EA580C",
        sender: "BlueDart Express",
        text: "Shipment AWB #789214 out for delivery by courier Amit (Ph: 98231...).",
        buttons: ["📍 Track Courier Map (1.4 km)"],
        time: "10:28 AM",
      },
    ],
    col2: [
      {
        app: "RCS",
        type: "template",
        verified: true,
        feature: "RCS Action Carousel",
        industry: "Banking",
        industryColor: "#1D4ED8",
        sender: "ICICI Priority Banking",
        text: "Pre-approved instant home loan up to ₹75 Lakhs @ 8.4% p.a. Zero documentation required.",
        buttons: ["⚡ Accept Offer", "ℹ️ Loan Terms"],
        time: "10:38 AM",
      },
      {
        app: "SMS",
        type: "quick_reply",
        verified: true,
        feature: "Interactive 2-Way Survey",
        industry: "Automotive",
        industryColor: "#059669",
        sender: "Tata Motors Service",
        text: "How was your Safari scheduled service today? Reply 1 (Great) to 5 (Poor).",
        buttons: ["Reply 1 (Excellent)", "📞 Request Call"],
        time: "10:22 AM",
      },
    ],
    col3: [
      {
        app: "SMS",
        type: "template",
        verified: true,
        feature: "Civic Alerts",
        industry: "Government",
        industryColor: "#0D9488",
        sender: "DigiLocker / UIDAI",
        text: "Aadhaar e-KYC authentication successful for DigiLocker document locker verification.",
        buttons: ["📄 View Certificate"],
        time: "10:24 AM",
      },
      {
        app: "SMS",
        type: "otp",
        verified: false,
        feature: "Critical Security OTP",
        industry: "Cloud SaaS",
        industryColor: "#7C3AED",
        sender: "AWS Auth Guard",
        text: "Root sign-in request from New Delhi. Authorize with one-time verification token:",
        otpCode: "591032",
        time: "10:18 AM",
      },
    ],
    col4: [
      {
        app: "RCS",
        type: "catalog",
        verified: true,
        feature: "RCS Product Showcase",
        industry: "Retail",
        industryColor: "#D97706",
        sender: "Croma Electronics",
        text: "Sony Bravia 4K OLED (55-inch) festive deal with 3-year warranty.",
        catalogItem: {
          img: "https://images.unsplash.com/photo-1593784991095-a205069470b6?w=100&h=100&fit=crop&q=80",
          title: "Sony Bravia 55' OLED 4K",
          price: "₹89,990",
        },
        buttons: ["🛒 Buy with 1-Click", "📍 Nearest Store"],
        time: "10:14 AM",
      },
      {
        app: "SMS",
        type: "template",
        verified: false,
        feature: "Flight Gate Alert",
        industry: "Travel",
        industryColor: "#0284C7",
        sender: "Air India Express",
        text: "Gate changed: Flight AI-801 will now board at Gate 12. Departure 18:40.",
        buttons: ["🗺️ Terminal Map"],
        time: "10:10 AM",
      },
    ],
  },

  instagram: {
    col1: [
      {
        app: "Instagram",
        type: "catalog",
        verified: true,
        feature: "Instagram Shop in DM",
        industry: "Fashion",
        industryColor: "#BE185D",
        sender: "ZARA Direct DM",
        text: "Yes! The Linen Blazer in Sage Green is restocked in size M.",
        catalogItem: {
          img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=100&h=100&fit=crop&q=80",
          title: "Oversized Sage Linen Blazer",
          price: "₹4,990",
        },
        buttons: ["🛒 Buy in Instagram Shop", "💳 DM Checkout"],
        time: "10:36 AM",
      },
      {
        app: "Instagram",
        type: "quick_reply",
        verified: true,
        feature: "DM Icebreakers",
        industry: "Fitness",
        industryColor: "#0284C7",
        sender: "Gymshark Fitness",
        text: "Hey! Tap below to explore custom training routines or sizing guides:",
        buttons: ["🏋️ Workout Routines", "📏 Sizing Guide", "📦 Track Order"],
        time: "10:28 AM",
      },
    ],
    col2: [
      {
        app: "Instagram",
        type: "template",
        verified: true,
        feature: "Story Mention Trigger",
        industry: "Beauty",
        industryColor: "#DB2777",
        sender: "Nykaa Beauty DM",
        text: "Thanks for tagging us in your glow story! Exclusive 20% privilege code: NYK-GLOW.",
        buttons: ["🎁 Claim Free Mini Kit", "🛍️ Shop Serum"],
        time: "10:25 AM",
      },
      {
        app: "Instagram",
        type: "flow",
        verified: true,
        feature: "Lead Questionnaire",
        industry: "Home Services",
        industryColor: "#059669",
        sender: "Urban Company Pro",
        text: "Looking for Home Deep Cleaning? Select your apartment configuration:",
        flowBadge: "Instant Quote Calculator",
        buttons: ["🏠 2 BHK", "🏡 3 BHK / Villa"],
        time: "10:19 AM",
      },
    ],
    col3: [
      {
        app: "Instagram",
        type: "template",
        verified: true,
        feature: "VIP Concierge DM",
        industry: "Luxury Couture",
        industryColor: "#D97706",
        sender: "Sabyasachi Bridal",
        text: "Our flagship Mumbai salon consultations are now open for Autumn Brides.",
        buttons: ["📅 Book Bridal Appointment"],
        time: "10:15 AM",
      },
      {
        app: "Instagram",
        type: "quick_reply",
        verified: true,
        feature: "Comment Automation",
        industry: "Footwear",
        industryColor: "#2563EB",
        sender: "Nike Sneaker Drops",
        text: "You commented 'LINK'! Here is the private checkout link for Air Jordan 1 Retro.",
        buttons: ["👟 Buy Now (Early Access)"],
        time: "10:10 AM",
      },
    ],
    col4: [
      {
        app: "Instagram",
        type: "catalog",
        verified: true,
        feature: "Influencer Collab Shop",
        industry: "Eyewear",
        industryColor: "#7C3AED",
        sender: "Lenskart Studio",
        text: "Trending Titanium Aviator frames featured in today's reel:",
        catalogItem: {
          img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=100&h=100&fit=crop&q=80",
          title: "Titanium Aviator Gold (0-Power)",
          price: "₹3,200",
        },
        buttons: ["🕶️ 3D Virtual Try-On", "🛍️ Buy in DM"],
        time: "10:05 AM",
      },
      {
        app: "Instagram",
        type: "template",
        verified: true,
        feature: "Broadcast Channel",
        industry: "Creator Economy",
        industryColor: "#EA580C",
        sender: "Design Digest Hub",
        text: "🎨 Top 10 Design Systems of 2026 released with Figma UI kits.",
        buttons: ["📥 Download Figma Kit"],
        time: "10:00 AM",
      },
    ],
  },

  messenger: {
    col1: [
      {
        app: "Messenger",
        type: "template",
        verified: true,
        feature: "Messenger Generic Card",
        industry: "Hospitality",
        industryColor: "#2563EB",
        sender: "Marriott Bonvoy",
        text: "Welcome Mr. Kapoor! Deluxe Suite #408 contactless mobile check-in is complete.",
        buttons: ["🔑 Open Digital Key", "🍽️ Room Service Menu"],
        time: "10:30 AM",
      },
      {
        app: "Messenger",
        type: "quick_reply",
        verified: true,
        feature: "Customer Care Handoff",
        industry: "Food Delivery",
        industryColor: "#EA580C",
        sender: "Swiggy Assistant",
        text: "Connected with Senior Care Lead Rahul. Refund of ₹120 credited to Swiggy Money.",
        buttons: ["⭐ Rate Resolution", "📞 Request Callback"],
        time: "10:20 AM",
      },
    ],
    col2: [
      {
        app: "Messenger",
        type: "flow",
        verified: true,
        feature: "Click-to-Messenger Ad",
        industry: "Automotive",
        industryColor: "#0284C7",
        sender: "BMW Motorrad",
        text: "You tapped our Adventure 1250 GS ad! Choose your nearest experience center:",
        flowBadge: "Dealer: Infinity Cars Worli",
        buttons: ["🏍️ Book VIP Test Ride", "📄 Download Brochure"],
        time: "10:15 AM",
      },
      {
        app: "Messenger",
        type: "template",
        verified: true,
        feature: "Order Receipt Template",
        industry: "Apparel",
        industryColor: "#059669",
        sender: "H&M Online Shop",
        text: "Order #HM-8921 confirmed! 3 items dispatched from Bhiwandi fulfillment hub.",
        buttons: ["📦 Track Live Order", "📄 Invoice"],
        time: "10:10 AM",
      },
    ],
    col3: [
      {
        app: "Messenger",
        type: "quick_reply",
        verified: true,
        feature: "Appointment Scheduler",
        industry: "Healthcare",
        industryColor: "#7C3AED",
        sender: "Max Healthcare",
        text: "Cardiologist consultation confirmed for Monday 10:00 AM at Max Saket.",
        buttons: ["📅 Add to Calendar", "📍 Hospital GPS"],
        time: "10:05 AM",
      },
      {
        app: "Messenger",
        type: "template",
        verified: true,
        feature: "Lead Generation",
        industry: "Real Estate",
        industryColor: "#D97706",
        sender: "DLF Privana Luxury",
        text: "4 BHK Ultra-luxury golf residences masterplan & pricing sheet ready:",
        buttons: ["📑 Download Floor Plan", "📞 Private Walkthrough"],
        time: "10:00 AM",
      },
    ],
    col4: [
      {
        app: "Messenger",
        type: "flow",
        verified: true,
        feature: "Persistent Menu Bot",
        industry: "Banking",
        industryColor: "#1D4ED8",
        sender: "Axis Bank Virtual Bot",
        text: "How can Axis Assistant help your accounts today?",
        flowBadge: "Encrypted Banking Session",
        buttons: ["💳 Credit Card Statement", "⚡ Fund Transfer"],
        time: "09:55 AM",
      },
      {
        app: "Messenger",
        type: "quick_reply",
        verified: true,
        feature: "Ticket Booking",
        industry: "Entertainment",
        industryColor: "#BE185D",
        sender: "BookMyShow",
        text: "Coldplay Mumbai Concert: 2 VIP Lounge Passes reserved for 10 minutes.",
        buttons: ["🎟️ Complete Payment", "🔄 Change Seats"],
        time: "09:50 AM",
      },
    ],
  },

  widget: {
    col1: [
      {
        app: "Web Widget",
        type: "flow",
        verified: true,
        feature: "Live Website Concierge",
        industry: "Enterprise SaaS",
        industryColor: "#0284C7",
        sender: "Vertex Live Support",
        text: "Hi there! Looking for omnichannel pricing or live demo? I can guide you right here or over WhatsApp.",
        buttons: ["🚀 Book 10-Min Demo", "💬 Chat on WhatsApp"],
        time: "Just now",
      },
      {
        app: "Web Widget",
        type: "template",
        verified: true,
        feature: "Smart Lead Capture",
        industry: "Real Estate",
        industryColor: "#059669",
        sender: "DLF CyberCity Concierge",
        text: "Interested in Luxury 3BHK towers? Enter your mobile number for instant floor plans & video walkthrough:",
        buttons: ["📄 Get Floor Plans", "📞 Instant Callback"],
        time: "10:18 AM",
      },
    ],
    col2: [
      {
        app: "Web Widget",
        type: "interactive",
        verified: true,
        feature: "In-Browser Storefront",
        industry: "E-Commerce",
        industryColor: "#7C3AED",
        sender: "Nykaa Pro Assistant",
        text: "You have 2 items saved in cart! Use code FLAT15 for 15% instant checkout discount today.",
        buttons: ["🛍️ Apply Code & Checkout", "📦 Track Shipment"],
        time: "10:12 AM",
      },
      {
        app: "Web Widget",
        type: "quick_reply",
        verified: true,
        feature: "Agent Co-Browsing",
        industry: "Banking",
        industryColor: "#2563EB",
        sender: "HDFC Live Assist",
        text: "Agent Priya has joined the session. Guiding you through the Home Loan e-KYC submission form.",
        buttons: ["🔒 Start Secure Session", "📄 Upload Docs"],
        time: "10:05 AM",
      },
    ],
    col3: [
      {
        app: "Web Widget",
        type: "flow",
        verified: true,
        feature: "Instant WhatsApp Switch",
        industry: "Automotive",
        industryColor: "#D97706",
        sender: "Tata Motors Web Assistant",
        text: "Continue this test-drive reservation on WhatsApp so you don't lose progress on mobile?",
        buttons: ["📱 Switch to WhatsApp", "🖥️ Stay on Web"],
        time: "10:00 AM",
      },
      {
        app: "Web Widget",
        type: "template",
        verified: true,
        feature: "Support Knowledge Base",
        industry: "Healthcare",
        industryColor: "#059669",
        sender: "Apollo 24|7 Web Help",
        text: "Here are 3 articles matching your query regarding Lab Report downloading & doctor consults.",
        buttons: ["📄 Read Article", "👨‍⚕️ Speak to Doctor"],
        time: "09:55 AM",
      },
    ],
    col4: [
      {
        app: "Web Widget",
        type: "quick_reply",
        verified: true,
        feature: "Exit-Intent Trigger",
        industry: "EdTech",
        industryColor: "#7C3AED",
        sender: "Unacademy Counselor",
        text: "Wait! Before you leave, get an extra 20% scholarship coupon on UPSC Foundation 2026 batches.",
        buttons: ["🎁 Claim Scholarship", "❌ Close"],
        time: "09:50 AM",
      },
      {
        app: "Web Widget",
        type: "template",
        verified: true,
        feature: "Live Chat Satisfaction",
        industry: "Travel",
        industryColor: "#BE185D",
        sender: "MakeMyTrip Assist",
        text: "Flight ticket change completed! How was your live web chat experience today?",
        buttons: ["⭐⭐⭐⭐⭐ Excellent", "💬 Leave Feedback"],
        time: "09:45 AM",
      },
    ],
  },

  telegram: {
    col1: [
      {
        app: "Telegram",
        type: "quick_reply",
        verified: false,
        feature: "Inline Keyboard Bot",
        industry: "Crypto & Fintech",
        industryColor: "#059669",
        sender: "CoinDCX Price Bot",
        text: "Market Alert: ETH surged +4.2% to $3,480. MACD Bullish Crossover confirmed.",
        buttons: ["📊 View Chart", "⚡ Execute Trade", "🔔 Set Price Alert"],
        time: "10:12 AM",
      },
      {
        app: "Telegram",
        type: "template",
        verified: true,
        feature: "Live Channel Broadcast",
        industry: "EdTech",
        industryColor: "#0284C7",
        sender: "Physics Wallah Live",
        text: "🔴 JEE Advance revision marathon starting now! 18.4K students joined in lobby.",
        buttons: ["🚀 Join Live Classroom", "📥 Notes PDF"],
        time: "10:22 AM",
      },
    ],
    col2: [
      {
        app: "Telegram",
        type: "flow",
        verified: true,
        feature: "Telegram Mini App",
        industry: "Web3 & Gaming",
        industryColor: "#7C3AED",
        sender: "Vertex MiniApp Launcher",
        text: "Launch Vertex Suite WebApp directly inside Telegram without leaving chat interface.",
        buttons: ["🎮 Open Mini App", "⚡ Claim Bonus"],
        time: "10:05 AM",
      },
      {
        app: "Telegram",
        type: "template",
        verified: true,
        feature: "VIP Subscription Bot",
        industry: "Journalism",
        industryColor: "#D97706",
        sender: "The Ken Premium",
        text: "Daily investigative longform dispatch: The Future of Sovereign AI.",
        buttons: ["📖 Read Full Story", "🎧 Audio Edition"],
        time: "10:00 AM",
      },
    ],
    col3: [
      {
        app: "Telegram",
        type: "quick_reply",
        verified: false,
        feature: "Server Health Monitor",
        industry: "DevOps & Cloud",
        industryColor: "#2563EB",
        sender: "Datadog Alert Bot",
        text: "Production cluster ap-south-1 CPU load normalized to 28%. All 48 pods healthy.",
        buttons: ["📈 Metrics Dashboard", "🛠️ Incident Log"],
        time: "09:50 AM",
      },
      {
        app: "Telegram",
        type: "template",
        verified: true,
        feature: "Community Moderator",
        industry: "SaaS Community",
        industryColor: "#059669",
        sender: "Vertex Supergroup",
        text: "Welcome 124 new developers to the Vertex SDK Developer community!",
        buttons: ["📚 Read Documentation", "💬 General Chat"],
        time: "09:40 AM",
      },
    ],
    col4: [
      {
        app: "Telegram",
        type: "flow",
        verified: true,
        feature: "Customer Billing Bot",
        industry: "E-Commerce",
        industryColor: "#EA580C",
        sender: "Telegram Stars Checkout",
        text: "Digital asset pack #490 purchased with 250 Telegram Stars. Download ready.",
        buttons: ["📥 Download ZIP", "🧾 Receipt"],
        time: "09:30 AM",
      },
      {
        app: "Telegram",
        type: "quick_reply",
        verified: false,
        feature: "AI Query Bot",
        industry: "AI Tools",
        industryColor: "#7C3AED",
        sender: "Claude Code Companion",
        text: "Analyzed 12 Git commits. Refactoring pull request PR #104 ready for review.",
        buttons: ["🔍 Review Diff", "✅ Approve PR"],
        time: "09:20 AM",
      },
    ],
  },

  ai: {
    col1: [
      {
        app: "AI Widget",
        type: "template",
        verified: true,
        feature: "Enterprise AI Copilot",
        industry: "SaaS Enterprise",
        industryColor: "#6D28D9",
        sender: "Vertex AI Copilot",
        text: "Enterprise Lead Qualified: VP of Engineering requested custom demo for 5,000+ support agents.",
        buttons: ["📅 Book Technical Demo", "📊 Enterprise SLA"],
        time: "10:26 AM",
      },
      {
        app: "AI Widget",
        type: "flow",
        verified: true,
        feature: "CRM Pipeline Sync",
        industry: "CRM Cloud",
        industryColor: "#4338CA",
        sender: "HubSpot Sync Bot",
        text: "Auto-synced 38 high-intent conversion threads into Sales Pipeline Stage 3.",
        buttons: ["📈 View Pipeline Report", "⚡ Trigger Sequences"],
        time: "10:17 AM",
      },
    ],
    col2: [
      {
        app: "AI Widget",
        type: "quick_reply",
        verified: true,
        feature: "Sentiment Escalation AI",
        industry: "Customer Support",
        industryColor: "#DC2626",
        sender: "Sentiment Guard AI",
        text: "Detected frustration marker in conversation #4901. Auto-escalated to Tier-3 support manager.",
        buttons: ["⚠️ Review Context", "📞 Live Takeover"],
        time: "10:12 AM",
      },
      {
        app: "AI Widget",
        type: "template",
        verified: true,
        feature: "Omnichannel Knowledge RAG",
        industry: "Fintech Support",
        industryColor: "#0284C7",
        sender: "Vertex Neural Search",
        text: "Retrieved RBI 2026 guidelines on digital lending compliance in 140ms.",
        buttons: ["📑 Read Regulatory Excerpt"],
        time: "10:05 AM",
      },
    ],
    col3: [
      {
        app: "AI Widget",
        type: "flow",
        verified: true,
        feature: "Autonomous Booking Agent",
        industry: "EdTech",
        industryColor: "#059669",
        sender: "Tutor Match AI",
        text: "Matched student with Cambridge Mathematics Mentor for Saturday 4:00 PM.",
        buttons: ["✅ Confirm Session", "🔄 Alternate Mentor"],
        time: "09:55 AM",
      },
      {
        app: "AI Widget",
        type: "template",
        verified: true,
        feature: "Smart Voice Agent",
        industry: "Telephony AI",
        industryColor: "#7C3AED",
        sender: "Vertex Voice Copilot",
        text: "Inbound call #8902 transcribed and summarized: Customer requested address update.",
        buttons: ["🎧 Listen Audio", "📝 Update CRM"],
        time: "09:45 AM",
      },
    ],
    col4: [
      {
        app: "AI Widget",
        type: "quick_reply",
        verified: true,
        feature: "Auto-Translation Gateway",
        industry: "Global Commerce",
        industryColor: "#D97706",
        sender: "Neural Translate",
        text: "Real-time bidirectional translation active (Spanish ⇄ English) with 99.4% confidence.",
        buttons: ["🌐 Switch Language"],
        time: "09:35 AM",
      },
      {
        app: "AI Widget",
        type: "template",
        verified: true,
        feature: "AI Sales Recommendation",
        industry: "Retail AI",
        industryColor: "#2563EB",
        sender: "Cart Optimizer AI",
        text: "Identified +18% upsell opportunity: Suggested matching travel case for laptop order.",
        buttons: ["🛍️ Apply Recommendation"],
        time: "09:25 AM",
      },
    ],
  },

  mail: {
    col1: [
      {
        app: "Email",
        type: "template",
        verified: true,
        feature: "Interactive AMP Email",
        industry: "Fintech",
        industryColor: "#2563EB",
        sender: "Stripe Billing Hub",
        text: "Invoice #INV-2026-88 ready for one-click payment without leaving inbox.",
        buttons: ["💳 Pay ₹1,450 Now", "📄 Download PDF"],
        time: "10:15 AM",
      },
      {
        app: "Email",
        type: "flow",
        verified: true,
        feature: "Drip Campaign Sequence",
        industry: "Growth Marketing",
        industryColor: "#7C3AED",
        sender: "Customer.io Automation",
        text: "User completed onboarding checklist step 4. Triggered VIP sequence step 2.",
        buttons: ["📊 View Analytics", "⚙️ Edit Funnel"],
        time: "10:08 AM",
      },
    ],
    col2: [
      {
        app: "Email",
        type: "template",
        verified: true,
        feature: "Security Alert Email",
        industry: "Cloud Infrastructure",
        industryColor: "#DC2626",
        sender: "GitHub Security Alert",
        text: "Dependabot detected critical dependency update for package auth-core v3.2.",
        buttons: ["🛡️ Merge Security PR"],
        time: "10:00 AM",
      },
      {
        app: "Email",
        type: "quick_reply",
        verified: true,
        feature: "Calendar Invite RSVP",
        industry: "Enterprise",
        industryColor: "#059669",
        sender: "Google Workspace Meet",
        text: "Vertex Suite quarterly board meeting invitation for tomorrow 2:00 PM.",
        buttons: ["✅ Accept", "❓ Maybe", "❌ Decline"],
        time: "09:50 AM",
      },
    ],
    col3: [
      {
        app: "Email",
        type: "catalog",
        verified: true,
        feature: "Personalized Newsletter",
        industry: "E-Commerce",
        industryColor: "#D97706",
        sender: "Apple Store India",
        text: "New MacBook Pro M4 Max with 128GB Unified Memory now available.",
        catalogItem: {
          img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100&h=100&fit=crop&q=80",
          title: "MacBook Pro 16' M4 Max",
          price: "₹3,49,900",
        },
        buttons: ["🛍️ Configure & Buy"],
        time: "09:40 AM",
      },
      {
        app: "Email",
        type: "template",
        verified: true,
        feature: "Transactional Dispatch",
        industry: "Logistics",
        industryColor: "#0284C7",
        sender: "Amazon India Delivery",
        text: "Your order containing 2 items will arrive today by 7:00 PM.",
        buttons: ["📦 Track Package"],
        time: "09:30 AM",
      },
    ],
    col4: [
      {
        app: "Email",
        type: "template",
        verified: true,
        feature: "Survey & Feedback",
        industry: "SaaS Feedback",
        industryColor: "#BE185D",
        sender: "Typeform Research",
        text: "How likely are you to recommend Vertex Suite to another CTO?",
        buttons: ["⭐ 10 - Highly Likely", "⭐ 9 - Likely"],
        time: "09:20 AM",
      },
      {
        app: "Email",
        type: "flow",
        verified: true,
        feature: "Enterprise Contract SLA",
        industry: "Legal Tech",
        industryColor: "#1D4ED8",
        sender: "DocuSign e-Sign",
        text: "Enterprise SLA Master Service Agreement awaiting authorized signature.",
        buttons: ["✍️ Review & Sign"],
        time: "09:10 AM",
      },
    ],
  },
};

function getChannelBrandIcon(app) {
  const norm = (app || "").toLowerCase();
  if (norm.includes("whatsapp")) {
    return {
      Icon: FaWhatsapp,
      gradient: "from-[#22C55E] to-[#15803D]",
      shadow: "shadow-[0_4px_12px_rgba(34,197,94,0.35)]",
      badgeColor: "#25D366",
      verifiedColor: "#25D366",
    };
  }
  if (norm.includes("instagram")) {
    return {
      Icon: FaInstagram,
      gradient: "from-[#F59E0B] via-[#E1306C] to-[#8B5CF6]",
      shadow: "shadow-[0_4px_12px_rgba(225,48,108,0.35)]",
      badgeColor: "#E1306C",
      verifiedColor: "#E1306C",
    };
  }
  if (norm.includes("messenger") || norm.includes("facebook")) {
    return {
      Icon: FaFacebookMessenger,
      gradient: "from-[#0084FF] to-[#0055D4]",
      shadow: "shadow-[0_4px_12px_rgba(0,132,255,0.35)]",
      badgeColor: "#0084FF",
      verifiedColor: "#0084FF",
    };
  }
  if (norm.includes("widget") || norm.includes("web")) {
    return {
      Icon: MdWidgets,
      gradient: "from-[#0D9488] to-[#0F766E]",
      shadow: "shadow-[0_4px_12px_rgba(13,148,136,0.35)]",
      badgeColor: "#0D9488",
      verifiedColor: "#0D9488",
    };
  }
  if (norm.includes("telegram")) {
    return {
      Icon: Send,
      gradient: "from-[#38BDF8] to-[#0284C7]",
      shadow: "shadow-[0_4px_12px_rgba(2,132,199,0.35)]",
      badgeColor: "#0284C7",
      verifiedColor: "#0284C7",
    };
  }
  if (norm.includes("ai")) {
    return {
      Icon: Sparkle,
      gradient: "from-[#8B5CF6] to-[#6366F1]",
      shadow: "shadow-[0_4px_12px_rgba(139,92,246,0.35)]",
      badgeColor: "#7C3AED",
      verifiedColor: "#7C3AED",
    };
  }
  if (norm.includes("mail") || norm.includes("email")) {
    return {
      Icon: FaEnvelope,
      gradient: "from-[#EAB308] to-[#CA8A04]",
      shadow: "shadow-[0_4px_12px_rgba(234,179,8,0.35)]",
      badgeColor: "#EAB308",
      verifiedColor: "#CA8A04",
    };
  }
  // Default: SMS / RCS
  return {
    Icon: MdMessage,
    gradient: "from-[#EA580C] to-[#C2410C]",
    shadow: "shadow-[0_4px_12px_rgba(234,88,12,0.35)]",
    badgeColor: "#EA580C",
    verifiedColor: "#EA580C",
  };
}

function MessageBubbleCard({ msg }) {
  const brand = getChannelBrandIcon(msg.app);
  const BrandIcon = brand.Icon;
  const isWhatsApp = (msg.app || "").toLowerCase().includes("whatsapp");
  const isInsta = (msg.app || "").toLowerCase().includes("instagram");
  const isMessenger = (msg.app || "").toLowerCase().includes("messenger") || (msg.app || "").toLowerCase().includes("facebook");
  const isTelegram = (msg.app || "").toLowerCase().includes("telegram");
  const isAI = (msg.app || "").toLowerCase().includes("ai");

  return (
    <div className={`w-full rounded-[16px] border p-3.5 shadow-[0_14px_38px_rgba(7,27,77,0.07)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(7,27,77,0.14)] ${
      isWhatsApp
        ? "bg-white/95 border-emerald-200/80 shadow-[0_12px_36px_rgba(37,211,102,0.08)]"
        : isInsta
        ? "bg-white/95 border-pink-200/80 shadow-[0_12px_36px_rgba(225,48,108,0.08)]"
        : isMessenger
        ? "bg-white/95 border-blue-200/80 shadow-[0_12px_36px_rgba(0,132,255,0.08)]"
        : isTelegram
        ? "bg-white/95 border-sky-200/80 shadow-[0_12px_36px_rgba(40,167,237,0.08)]"
        : isAI
        ? "bg-white/95 border-purple-200/80 shadow-[0_12px_36px_rgba(139,92,246,0.08)]"
        : "bg-white/95 border-slate-200/80"
    }`}>
      {/* Platform-Authentic Top Header */}
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100/80">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-tr ${brand.gradient} ${brand.shadow} text-white shrink-0`}
          >
            <BrandIcon className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="truncate text-[12px] font-bold text-[#071B4D]">
                {msg.sender}
              </span>
              {msg.verified && (
                <span
                  className="inline-flex items-center justify-center h-3.5 w-3.5 rounded-full text-[9px] font-black text-white"
                  style={{ backgroundColor: brand.verifiedColor }}
                >
                  ✓
                </span>
              )}
            </div>
            <span className="block text-[9px] font-medium text-[#64748B] truncate">
              {msg.feature}
            </span>
          </div>
        </div>
        <span
          className="rounded-full px-2 py-0.5 text-[7.5px] font-extrabold uppercase tracking-wider text-white shrink-0"
          style={{ backgroundColor: brand.badgeColor }}
        >
          {msg.app}
        </span>
      </div>

      {/* Meta / Platform Authentic Message Bubble Container */}
      <div className={`mt-2.5 rounded-[14px] p-2.5 ${
        isWhatsApp
          ? "bg-[#EFEAE2]/30 border border-[#25D366]/20 rounded-tl-sm"
          : isInsta
          ? "bg-gradient-to-br from-pink-50/40 via-white to-purple-50/30 border border-pink-100 rounded-bl-sm"
          : isMessenger
          ? "bg-slate-50/90 border border-blue-100 rounded-tl-sm"
          : isTelegram
          ? "bg-[#EFF7FC] border border-sky-200/60 rounded-br-sm"
          : "bg-slate-50/90 border border-slate-100"
      }`}>
        <p className="text-[11px] font-medium leading-[1.45] text-[#1E293B]">
          {msg.text}
        </p>

        {/* 1. Meta WhatsApp / Instagram Product Catalog Card */}
        {msg.catalogItem && (
          <div className="mt-2.5 overflow-hidden rounded-[10px] bg-white border border-slate-200/80 shadow-2xs">
            <div className="relative h-20 w-full overflow-hidden bg-slate-100">
              <img
                src={msg.catalogItem.img}
                alt={msg.catalogItem.title}
                className="h-full w-full object-cover"
              />
              <span className="absolute right-1.5 top-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[8px] font-bold text-white backdrop-blur-xs">
                {isWhatsApp ? "WhatsApp Catalog" : "Instagram Shop"}
              </span>
            </div>
            <div className="p-2 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-[10.5px] font-bold text-[#071B4D]">
                  {msg.catalogItem.title}
                </p>
                <p className="text-[11.5px] font-extrabold text-[#059669]">
                  {msg.catalogItem.price}
                </p>
              </div>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[8.5px] font-bold text-[#059669] border border-emerald-200 shrink-0">
                In Stock
              </span>
            </div>
          </div>
        )}

        {/* 2. Meta WhatsApp Flows Interactive Form Banner */}
        {msg.flowBadge && (
          <div className="mt-2 flex items-center gap-1.5 rounded-[8px] bg-[#25D366]/10 px-2.5 py-1.5 border border-[#25D366]/30 text-[9.5px] font-bold text-[#065F46]">
            <span>📋</span>
            <span>{msg.flowBadge}</span>
          </div>
        )}

        {/* 3. Meta WhatsApp List Menu Options */}
        {msg.listMenu && (
          <div className="mt-2 rounded-[8px] bg-white p-2 border border-slate-200/80 shadow-2xs">
            <div className="text-[9px] font-bold uppercase tracking-wider text-[#0B4EA2] flex items-center gap-1">
              <span>☰</span> {msg.listMenu.title}
            </div>
            <div className="mt-1.5 space-y-1">
              {msg.listMenu.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded bg-slate-50 px-2 py-1 text-[9.5px] font-medium text-[#071B4D] border border-slate-100"
                >
                  <span>{item}</span>
                  <span className="text-[#0B4EA2] text-[10px]">›</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. Instant OTP Code Box with 1-Tap Copy */}
        {msg.otpCode && (
          <div className="mt-2 flex items-center justify-between rounded-[8px] bg-sky-50/90 px-2.5 py-1.5 border border-sky-200/80">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px]">🔒</span>
              <span className="font-mono text-[12px] font-bold tracking-widest text-[#0369A1]">
                {msg.otpCode}
              </span>
            </div>
            <span className="rounded bg-sky-600 px-2.5 py-0.5 text-[8.5px] font-bold text-white shadow-2xs cursor-pointer hover:bg-sky-700">
              Copy Code
            </span>
          </div>
        )}

        {/* 5. Platform Authentic Buttons (Meta WhatsApp Stacked / Telegram Grid / Messenger Action) */}
        {msg.buttons && msg.buttons.length > 0 && (
          <div className={`mt-2.5 pt-1.5 ${
            isWhatsApp
              ? "divide-y divide-slate-200/80 rounded-[8px] bg-white border border-slate-200/80 overflow-hidden"
              : isTelegram
              ? "grid grid-cols-2 gap-1.5"
              : "flex flex-wrap gap-1.5"
          }`}>
            {msg.buttons.map((btn, bIdx) => (
              <span
                key={bIdx}
                className={
                  isWhatsApp
                    ? "block w-full py-1.5 px-2.5 text-center text-[10px] font-bold text-[#00A884] hover:bg-emerald-50/50 cursor-pointer transition-colors"
                    : isTelegram
                    ? "inline-flex items-center justify-center rounded-[6px] bg-[#2481CC]/10 py-1.5 px-2 text-center text-[9px] font-bold text-[#2481CC] border border-[#2481CC]/20 hover:bg-[#2481CC]/20 cursor-pointer transition-colors"
                    : isMessenger
                    ? "inline-flex items-center gap-1 rounded-[8px] bg-[#0084FF] px-2.5 py-1 text-[9.5px] font-bold text-white shadow-2xs hover:bg-[#0070DF] cursor-pointer transition-all"
                    : "inline-flex items-center gap-1 rounded-[8px] bg-white px-2.5 py-1 text-[9.5px] font-bold text-[#0B4EA2] border border-[#0B4EA2]/20 shadow-2xs hover:bg-[#0B4EA2]/5 cursor-pointer transition-all"
                }
              >
                {btn}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer: Industry Pill + Timestamp + Reactions */}
      <div className="mt-2 flex items-center justify-between pt-1 text-[9px] font-semibold text-slate-500">
        <span
          className="rounded px-2 py-0.5 text-[8px] font-bold"
          style={{ color: msg.industryColor, backgroundColor: `${msg.industryColor}15` }}
        >
          {msg.industry}
        </span>
        <div className="flex items-center gap-1.5">
          <span>{msg.time}</span>
          {isWhatsApp && <span className="text-[#0284C7] font-bold text-[10px]">✓✓</span>}
          {isInsta && <span className="text-pink-500 text-[10px]">❤️ 1</span>}
          {isMessenger && <span className="text-blue-500 text-[9px]">Seen</span>}
          {isTelegram && <span className="text-sky-500 font-bold text-[10px]">✓✓</span>}
        </div>
      </div>
    </div>
  );
}

function DiscBackgroundMessageGrid() {
  const { channel } = useContext(RotaryCtx);
  const activeChannelKey = channel || "whatsapp";
  const channelData =
    CHANNEL_MESSAGE_DATA[activeChannelKey] || CHANNEL_MESSAGE_DATA.whatsapp;

  const allColumns = [
    { data: channelData.col1, isDownward: true, duration: 24, isExtreme: true },
    { data: channelData.col2, isDownward: false, duration: 30, isExtreme: false },
    { data: channelData.col3, isDownward: true, duration: 26, isExtreme: false },
    { data: channelData.col4, isDownward: false, duration: 32, isExtreme: true },
  ];

  return (
    <div
      className="pointer-events-none absolute top-24 sm:top-32 lg:top-36 bottom-0 left-0 right-0 z-0 hidden justify-center overflow-hidden lg:flex"
      style={{
        maskImage:
          "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.3) 14%, rgba(0,0,0,0.95) 30%, rgba(0,0,0,0.95) 88%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.3) 14%, rgba(0,0,0,0.95) 30%, rgba(0,0,0,0.95) 88%, transparent 100%)",
      }}
    >
      <div className={`${SHELL} grid grid-cols-4 gap-6 w-full h-full`}>
        {allColumns.map((col, colIndex) => {
          const repeated = [...col.data, ...col.data, ...col.data, ...col.data];
          const animationName = col.isDownward ? "vs-marquee-down" : "vs-marquee-up";

          return (
            <div
              key={`col-${activeChannelKey}-${colIndex}`}
              className="h-full overflow-hidden w-full transition-all duration-700 text-left"
              style={{
                opacity: col.isExtreme ? 0.52 : 0.74,
                filter: col.isExtreme ? "blur(1.6px)" : "blur(0.8px)",
              }}
            >
              <div
                className="flex flex-col gap-4 will-change-transform w-full"
                style={{ animation: `${animationName} ${col.duration}s linear infinite` }}
              >
                {[0, 1].map((copyIndex) => (
                  <div
                    key={copyIndex}
                    aria-hidden={copyIndex === 1 ? "true" : undefined}
                    className="flex flex-col gap-4 shrink-0 w-full"
                  >
                    {repeated.map((msg, msgIndex) => (
                      <MessageBubbleCard
                        key={`${activeChannelKey}-${copyIndex}-${msgIndex}`}
                        msg={msg}
                      />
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
   Ring sizes on Desktop: eco 100% / product 78% / channels 56% / core 34%.
   On Mobile: eco moves to horizontal moving strip below logo,
   so product expands to 96% and channels expand to 70% (much larger & readable).
*/

/* -------------------------------------------------------------------------- */
/*   MOBILE ECO TICKER — Target Sectors horizontal moving strip below logo    */
/* -------------------------------------------------------------------------- */

function MobileEcoTicker() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="block md:hidden w-[96%] mx-auto select-none -mt-px mb-2 min-[390px]:mb-3">
      {/* Top horizontal divider line: exact circle diameter match (96%) */}
      <div
        className="w-full h-[1px]"
        style={{
          background:
            "linear-gradient(to right, transparent 0%, rgba(14,165,233,0.35) 2%, rgba(14,165,233,0.35) 98%, transparent 100%)",
        }}
      />

      {/* Sleek horizontal ticker strip resting directly below the circle — height matches the sector height of the disc (aspect-[6/1]) */}
      <div
        className="relative w-full aspect-[6/1] min-h-[54px] max-h-[72px] bg-white/75 backdrop-blur-md overflow-hidden flex items-center"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
        }}
      >
        <div
          className="vs-marquee-track flex w-max items-center"
          style={{
            animation: "vs-marquee-x 16s linear infinite",
            animationPlayState: isPaused ? "paused" : "running",
          }}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {[0, 1].map((copyIdx) => (
            <div
              key={`mobile-eco-copy-${copyIdx}`}
              aria-hidden={copyIdx === 1 ? "true" : undefined}
              className="flex shrink-0 items-center"
            >
              {TARGET_SECTORS.map((sector, idx) => {
                const Icon = sector.icon;
                return (
                  <div
                    key={`mobile-sector-${copyIdx}-${sector.label}-${idx}`}
                    className="flex shrink-0 items-center"
                  >
                    <div
                      className="flex items-center gap-2 px-2.5 min-[390px]:px-3.5 h-[32px] min-[390px]:h-[34px] border-r border-black/10"
                      style={{
                        backgroundColor: `${sector.color}16`,
                      }}
                    >
                      <Icon
                        className="h-[16px] w-[16px] min-[390px]:h-[17px] min-[390px]:w-[17px] shrink-0"
                        style={{ color: sector.color }}
                        strokeWidth={2.1}
                      />
                      <span
                        className="text-[10.5px] min-[390px]:text-[11px] font-bold tracking-[0.012em] whitespace-nowrap leading-none"
                        style={{
                          color: darkenHex(sector.color, 0.35),
                        }}
                      >
                        {sector.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom horizontal divider line: exact circle diameter match (96%) */}
      <div
        className="w-full h-[1px]"
        style={{
          background:
            "linear-gradient(to right, transparent 0%, rgba(14,165,233,0.25) 2%, rgba(14,165,233,0.25) 98%, transparent 100%)",
        }}
      />
    </div>
  );
}

function RotaryPlatformDiagram({ isMobile = false }) {
  const { channel } = useContext(RotaryCtx);
  const theme = getChannelTheme(channel);

  return (
    <div
      className={`
        relative
        mx-auto
        w-full
        max-w-[500px]
        md:max-w-[1040px]
        aspect-[2/1]
        ${
          isMobile
            ? "[clip-path:polygon(-20%_-30%,120%_-30%,120%_100%,-20%_100%)]"
            : "[clip-path:polygon(-50%_-60%,150%_-60%,150%_140%,-50%_140%)]"
        }
      `}
    >
      {/* SOLID FROSTED SHIELD BEHIND DISC THAT BLENDS SEAMLESSLY INTO FOUNDATION */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 z-[5] w-[104%] aspect-square -translate-x-1/2 translate-y-1/2 rounded-full backdrop-blur-3xl"
        style={{
          background: isMobile
            ? "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.72) 0%, rgba(240,247,254,0.38) 60%, transparent 95%)"
            : "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.94) 52%, rgba(246,250,255,0.7) 78%, transparent 98%)",
          boxShadow: isMobile ? "none" : "0 0 100px 50px rgba(255,255,255,0.95)",
        }}
      />

      {/* Ambient glow under the dome, tinted by the selected channel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-[4%] z-[6] h-[40%] w-[40%] -translate-x-1/2 rounded-full blur-3xl transition-colors duration-500"
        style={{ background: `radial-gradient(circle, ${theme.glow} 0%, transparent 72%)` }}
      />

      {/* ============================================================= */}
      {/*        RING 4 — TARGET SECTORS SERVED (desktop semi-circle)    */}
      {/* ============================================================= */}

      <RotaryLayer
        ring="eco"
        autoSpeed={-2.4}
        className="hidden md:block absolute left-1/2 bottom-0 z-10 w-[100%] aspect-square"
        spin={
          <PieSectors
            visibleCount={5}
            baseFill={theme.ring4Base}
            hoverFill={theme.ring4Hover}
            lineColor={theme.light}
            borderColor={theme.light}
            discShadowColor={`0 8px 20px -6px ${theme.shadowSoft}, inset 0 1px 6px ${theme.glow}`}
            separatorLength={22}
          />
        }
      >
        <EcoIcons />
      </RotaryLayer>

      {/* Outermost Ring 4 Decorative Circular Border Rim with subtle, clean outer shadow */}
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute left-1/2 bottom-0 z-[12] w-[100%] aspect-square -translate-x-1/2 translate-y-1/2 rounded-full border transition-all duration-500"
        style={{
          borderColor: theme.light,
          boxShadow: `0 2px 10px rgba(11, 95, 198, 0.08), 0 0 6px ${theme.shadowRest}`,
        }}
      />

      {/* ============================================================= */}
      {/*   RING 3 — PRODUCT PIE (Mobile: 96% vs Desktop: 78%)           */}
      {/* ============================================================= */}

      {/* Uniform frosted backing shield behind both rings on mobile so outermost and innermost sectors have identical base color */}
      {isMobile && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 bottom-0 z-[15] w-[96%] aspect-square -translate-x-1/2 translate-y-1/2 rounded-full bg-white/95 backdrop-blur-xl"
        />
      )}

      <RotaryLayer
        ring="product"
        autoSpeed={3.4}
        className="absolute left-1/2 bottom-0 z-20 w-[96%] md:w-[78%] aspect-square"
        spin={
          <PieSectors
            visibleCount={5}
            baseFill={isMobile ? theme.ring2Base : theme.ring3Base}
            hoverFill={theme.ring3Hover}
            lineColor={theme.light}
            borderColor={theme.light}
            discShadowColor={`0 6px 16px -4px ${theme.shadowSoft}, inset 0 1px 4px ${theme.glow}`}
            separatorLength={isMobile ? 16.7 : 28.5}
            innerRadius={isMobile ? 33.33 : 0}
          />
        }
      >
        <ProductIcons isMobile={isMobile} />
      </RotaryLayer>

      {/* Ring 3 Decorative Circular Border Rim with subtle outer shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 z-[22] w-[96%] md:w-[78%] aspect-square -translate-x-1/2 translate-y-1/2 rounded-full border transition-all duration-500"
        style={{
          borderColor: theme.light,
          boxShadow: `0 0 11px ${theme.shadowRest}`,
        }}
      />

      {/* ============================================================= */}
      {/*   RING 2 — CHANNELS (Mobile: 64% vs Desktop: 56%)              */}
      {/* ============================================================= */}

      <RotaryLayer
        ring="op"
        className="absolute left-1/2 bottom-0 z-30 w-[64%] md:w-[56%] aspect-square"
        spin={<ChannelPieSectors isMobile={isMobile} />}
      >
        <ChannelIcons isMobile={isMobile} />
      </RotaryLayer>

      {/* Ring 2 Channel Driver Rim with subtle outer shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 z-[32] w-[64%] md:w-[56%] aspect-square -translate-x-1/2 translate-y-1/2 rounded-full border transition-all duration-500"
        style={{
          borderColor: theme.light,
          boxShadow: `0 0 10px ${theme.shadowRest}`,
        }}
      />

      {/* ============================================================= */}
      {/*        RING 1 — CORE DOME (Mobile: 32% vs Desktop: 34%)        */}
      {/* ============================================================= */}

      <LayerMotion className="pointer-events-none absolute left-1/2 bottom-0 z-40 w-[32%] md:w-[34%] aspect-square -translate-x-1/2 translate-y-1/2">
        <CoreDome />
      </LayerMotion>

      {/* Ring 1 Core Dome Outer Rim with subtle outer shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-0 z-[42] w-[32%] md:w-[34%] aspect-square -translate-x-1/2 translate-y-1/2 rounded-full border transition-all duration-500"
        style={{
          borderColor: theme.light,
          boxShadow: `0 0 8px ${theme.shadowRest}`,
        }}
      />

      {/* Semi-circle flat base baseline on mobile: exact width matches diameter of the circle (96%) */}
      {isMobile && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 bottom-0 z-[45] h-[1px] w-[96%] -translate-x-1/2"
          style={{
            background:
              "linear-gradient(to right, transparent 0%, rgba(14,165,233,0.35) 2%, rgba(14,165,233,0.35) 98%, transparent 100%)",
          }}
        />
      )}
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


function LuminousGridBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* 1. Large ambient sky-blue atmospheric bloom */}
      <div
        className="pointer-events-none absolute left-1/2 -top-24 h-[680px] w-[1420px] max-w-[98vw] -translate-x-1/2 rounded-full opacity-80 blur-[130px]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 15%, rgba(186, 230, 253, 0.65) 0%, rgba(224, 242, 254, 0.45) 42%, rgba(240, 249, 255, 0.2) 70%, transparent 88%)",
        }}
      />

      {/* 2. Concentrated core cyan/blue aurora */}
      <div
        className="pointer-events-none absolute left-1/2 top-[38%] h-[440px] w-[1050px] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-65 blur-[95px]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(125, 211, 252, 0.35) 0%, rgba(186, 230, 253, 0.25) 45%, transparent 75%)",
        }}
      />

      {/* 3. SVG Grid with crosshairs and dots - covering full hero top and disc */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage:
            "linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.7) 65%, rgba(0,0,0,0.15) 88%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.7) 65%, rgba(0,0,0,0.15) 88%, transparent 100%)",
        }}
      >
        <svg
          className="absolute inset-0 h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <defs>
            <pattern
              id="luminous-tech-grid"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              {/* Grid cell lines (Sky Blue) */}
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="rgba(14, 165, 233, 0.17)"
                strokeWidth="1"
              />
              {/* White crosshair tick marks at intersection */}
              <path
                d="M -3.5 0 L 3.5 0 M 0 -3.5 L 0 3.5"
                fill="none"
                stroke="rgba(255, 255, 255, 0.9)"
                strokeWidth="1.1"
              />
              {/* Glowing intersection dot */}
              <circle cx="0" cy="0" r="1.15" fill="#0EA5E9" opacity="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#luminous-tech-grid)" />
        </svg>
      </div>
    </div>
  );
}


/* Messenger and the legacy `facebook` key are the same surface — one object, two keys. */
const MESSENGER_FOUNDATION = {
  channelName: "Messenger",
  color: "#0084FF",
  headline: "Turn your Facebook page into a",
  accent: "working sales channel",
  subtitle:
    "Click-to-Messenger ads, instant answers to the questions you get all day, and leads that land in your CRM already qualified.",
  cards: [
    {
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=700&q=90",
      badge: "CTM Ads",
      icon: FaFacebookMessenger,
      title: "Click-to-Messenger Funnels",
      copy: "Trigger automated conversational onboarding the instant a prospect clicks your Meta sponsored ads.",
    },
    {
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=90",
      badge: "AI Helpdesk",
      icon: Bot,
      title: "Page Auto-Response & FAQs",
      copy: "Zero-latency auto-replies for order tracking, store timings, warranties, and product inquiries 24/7.",
    },
    {
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=700&q=90",
      badge: "Lead Scoring",
      icon: Sparkles,
      title: "Automated Lead Scoring",
      copy: "Collect customer email, phone, location, and intent before routing high-value leads to sales reps.",
    },
    {
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=90",
      badge: "Enterprise CRM",
      icon: Layers,
      title: "Direct CRM Data Sync",
      copy: "Bi-directional syncing of customer data and conversation history into Salesforce, HubSpot, and Zoho.",
    },
  ],
};

const CHANNEL_FOUNDATION_DATA = {
  whatsapp: {
    channelName: "WhatsApp",
    color: "#10b957",
    headline: "Run your entire business on",
    accent: "WhatsApp",
    subtitle:
      "Catalogs, broadcasts, CTWA ads and support threads all resolve back to the same customer record no separate tools, no lost context.",
    cards: [
      {
        image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&w=700&q=90",
        badge: "Meta BSP",
        icon: ShieldCheck,
        title: "Official Meta Cloud API",
        copy: "Direct BSP access with 99.9% delivery rates, template pre-approvals, and green-tick verification.",
      },
      {
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=700&q=90",
        badge: "In-Chat Commerce",
        icon: ShoppingBag,
        title: "Native In-Chat Storefront",
        copy: "Interactive multi-item catalogs, cart checkouts, and 1-tap WhatsApp payments with instant auto-receipts.",
      },
      {
        image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=700&q=90",
        badge: "GenAI Bots",
        icon: Bot,
        title: "Autonomous 24/7 AI Agents",
        copy: "AI bots that resolve 80% of customer queries, handle objections, book appointments, and route to human agents.",
      },
      {
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=90",
        badge: "Team Inbox",
        icon: Users,
        title: "Multi-Agent Collaboration",
        copy: "Unified team inbox for hundreds of agents on a single WhatsApp number with skill-based auto assignments.",
      },
    ],
  },
  instagram: {
    channelName: "Instagram",
    color: "#E1306C",
    headline: "Turn Instagram engagement into",
    accent: "booked revenue",
    subtitle:
      "Comments, story mentions and reel traffic become automated DMs, product cards and qualified leads within seconds of the interaction.",
    cards: [
      {
        image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=700&q=90",
        badge: "Auto DM",
        icon: FaInstagram,
        title: "Story & Reel DM Automations",
        copy: "Instant automated keyword DMs sent within 2s whenever users comment on your posts, reels, or stories.",
      },
      {
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=90",
        badge: "Lead Capture",
        icon: Zap,
        title: "Influencer Campaign Funnels",
        copy: "Capture high-intent traffic from influencer collaborations directly into guided qualifying chat flows.",
      },
      {
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=90",
        badge: "IG Commerce",
        icon: ShoppingBag,
        title: "Direct-to-DM Catalogs",
        copy: "Share dynamic product cards with pricing and checkout links directly inside Instagram conversations.",
      },
      {
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=90",
        badge: "Unified Inbox",
        icon: Users,
        title: "Unified IG & WA Inbox",
        copy: "Manage all Instagram messages alongside WhatsApp and SMS in one single agent workspace.",
      },
    ],
  },
  messenger: MESSENGER_FOUNDATION,
  facebook: MESSENGER_FOUNDATION,
  widget: {
    channelName: "Website Widget",
    color: "#0D9488",
    headline: "Catch website visitors before they",
    accent: "click away",
    subtitle:
      "Live chat, exit-intent capture and a one-tap handover to WhatsApp — the visitor keeps their context, your team keeps the lead.",
    cards: [
      {
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=90",
        badge: "Live Chatbot",
        icon: Bot,
        title: "Autonomous Web Concierge",
        copy: "Intelligent chatbot that answers visitor questions, recommends products, and books sales demos in real time.",
      },
      {
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=700&q=90",
        badge: "Omnichannel",
        icon: FaWhatsapp,
        title: "1-Click WhatsApp Switch",
        copy: "Let website visitors seamlessly shift web conversations directly into WhatsApp with continuous context.",
      },
      {
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=90",
        badge: "Lead Modal",
        icon: Sparkles,
        title: "Smart Exit-Intent Capture",
        copy: "Trigger personalized popups and interactive lead forms right before visitors abandon your checkout pages.",
      },
      {
        image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?auto=format&fit=crop&w=700&q=90",
        badge: "Live Telemetry",
        icon: Zap,
        title: "Real-Time Visitor Telemetry",
        copy: "See active page views, scroll depth, and user cart contents to initiate proactive, high-conversion chats.",
      },
    ],
  },
  telegram: {
    channelName: "Telegram",
    color: "#0EA5E9",
    headline: "Reach Telegram communities at",
    accent: "broadcast scale",
    subtitle:
      "Bots, mini apps, channel broadcasts and automated moderation for subscriber bases that run into the millions.",
    cards: [
      {
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=700&q=90",
        badge: "Mini Apps",
        icon: Send,
        title: "Telegram Mini Apps",
        copy: "Embed rich web applications, forms, crypto wallets, and interactive dashboards right inside Telegram.",
      },
      {
        image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=700&q=90",
        badge: "Broadcasts",
        icon: Megaphone,
        title: "Channel Broadcast Engine",
        copy: "Send unlimited broadcasts, breaking news, market alerts, and flash deals to massive subscriber channels.",
      },
      {
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=90",
        badge: "Community Bot",
        icon: Bot,
        title: "Group Moderation & Gating",
        copy: "Automated user verification, anti-spam filters, payment-gated VIP group access, and community management.",
      },
      {
        image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?auto=format&fit=crop&w=700&q=90",
        badge: "Webhooks",
        icon: Zap,
        title: "Real-time Event Triggers",
        copy: "Instant webhook notifications for payments, server alerts, system telemetry, and IoT devices.",
      },
    ],
  },
  sms: {
    channelName: "SMS & DLT",
    color: "#EA580C",
    headline: "OTPs and alerts that land in",
    accent: "under two seconds",
    subtitle:
      "Direct operator routes, DLT-compliant headers and automatic failover built for the traffic you cannot afford to drop.",
    cards: [
      {
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=90",
        badge: "Sub-Second OTP",
        icon: Zap,
        title: "Ultra-Fast 2s OTP Delivery",
        copy: "Direct telecom operator links ensuring sub-second OTP and 2FA authentication across all major networks.",
      },
      {
        image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=700&q=90",
        badge: "DLT Compliant",
        icon: ShieldCheck,
        title: "100% DLT Compliance & Scrubbing",
        copy: "Automated TRAI/DLT header verification, consent logging, and smart scrubbing for zero regulatory rejections.",
      },
      {
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=90",
        badge: "Smart Fallback",
        icon: Workflow,
        title: "Intelligent Multi-Route Fallback",
        copy: "Dynamic routing with instant failover to alternate telecom gateways if any carrier connection drops.",
      },
      {
        image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=700&q=90",
        badge: "High TPS",
        icon: Landmark,
        title: "High-Throughput TPS Engine",
        copy: "Process 5,000+ SMS per second for emergency alerts, flash sales, and government notifications.",
      },
    ],
  },
  mail: {
    channelName: "Email",
    color: "#EAB308",
    headline: "Email that actually reaches the",
    accent: "primary inbox",
    subtitle:
      "Warmed IPs, aligned SPF, DKIM and DMARC, and drip journeys that trigger on what customers do across your other channels.",
    cards: [
      {
        image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?auto=format&fit=crop&w=700&q=90",
        badge: "Inbox Placement",
        icon: Mail,
        title: "99.8% Primary Deliverability",
        copy: "Dedicated IP warmup, automated SPF/DKIM/DMARC alignment, and spam trap protection.",
      },
      {
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=700&q=90",
        badge: "Visual Builder",
        icon: Workflow,
        title: "Multi-Step Drip Automation",
        copy: "Design visual nurturing journeys triggered by user actions across website, WhatsApp, and app.",
      },
      {
        image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=700&q=90",
        badge: "Transactional",
        icon: ReceiptText,
        title: "Automated GST Tax Invoices",
        copy: "Sub-second transactional dispatch of purchase receipts, order summaries, and PDF statements.",
      },
      {
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=90",
        badge: "Analytics",
        icon: Gauge,
        title: "Live Engagement Telemetry",
        copy: "Real-time open tracking, click heatmaps, bounce analytics, and automatic unsubscriber scrubbing.",
      },
    ],
  },
  ai: {
    channelName: "AI & Voice",
    color: "#8B5CF6",
    headline: "AI agents that don't just reply they",
    accent: "finish the job",
    subtitle:
      "Grounded on your own documents and catalogs, able to call your APIs, and handing off to a human with the full thread attached.",
    cards: [
      {
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=700&q=90",
        badge: "RAG Neural",
        icon: Bot,
        title: "Knowledge-Grounded GenAI",
        copy: "Train AI models on your website, PDFs, ERP catalogs, and knowledge base with strict hallucination guards.",
      },
      {
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=90",
        badge: "AI Voice",
        icon: PhoneCall,
        title: "Human-Like Voice Calling Bots",
        copy: "Ultra-low latency multilingual outbound & inbound calling for payment reminders and appointment bookings.",
      },
      {
        image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?auto=format&fit=crop&w=700&q=90",
        badge: "Action Agents",
        icon: Zap,
        title: "Autonomous Tool Execution",
        copy: "AI agents that invoke external APIs to fetch live order status, modify reservations, and initiate refunds.",
      },
      {
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=90",
        badge: "Smart Handoff",
        icon: Headset,
        title: "Seamless Smart Handoff",
        copy: "Automatic sentiment detection transfers complex customer queries to live human reps with full context.",
      },
    ],
  },
};



const CHANNEL_CAPSULE_ICONS = {
  whatsapp: FaWhatsapp,
  instagram: FaInstagram,
  messenger: FaFacebookMessenger,
  facebook: FaFacebookMessenger,
  widget: MdWidgets,
  telegram: Send,
  sms: MdMessage,
  mail: FaEnvelope,
  ai: Sparkle,
};


const FOUNDATION_CHANNEL_TABS = [
  { id: "whatsapp", label: "WhatsApp", short: "WhatsApp", icon: FaWhatsapp, color: "#25D366" },
  { id: "instagram", label: "Instagram", short: "Instagram", icon: FaInstagram, color: "#E1306C" },
  { id: "messenger", label: "Messenger", short: "Messenger", icon: FaFacebookMessenger, color: "#0084FF" },
  { id: "telegram", label: "Telegram", short: "Telegram", icon: Send, color: "#0EA5E9" },
  { id: "widget", label: "Web Widget", short: "Web Widget", icon: MdWidgets, color: "#0D9488" },
  { id: "ai", label: "AI", short: "AI", icon: Sparkle, color: "#8B5CF6" },
  { id: "sms", label: "SMS", short: "SMS", icon: MdMessage, color: "#EA580C" },
  { id: "mail", label: "Email", short: "Email", icon: FaEnvelope, color: "#EAB308" },
];

function PlatformFoundation() {
  const { channel, setChannel, setIsHoveringCards } = useContext(RotaryCtx);
  const activeKey = channel || "whatsapp";
  const activeData = CHANNEL_FOUNDATION_DATA[activeKey] || CHANNEL_FOUNDATION_DATA["whatsapp"];
  const ChannelIcon =
    activeData.channelIcon || CHANNEL_CAPSULE_ICONS[activeKey] || MessagesSquare;

  const [activeCardIndex, setActiveCardIndex] = useState(0);

  // Reset active card whenever active channel key changes
  useEffect(() => {
    setActiveCardIndex(0);
  }, [activeKey]);

  const railContainerRef = useRef(null);
  const [channelHeight, setChannelHeight] = useState(0);
  const isProgrammaticScrollRef = useRef(false);
  const scrollEndTimerRef = useRef(null);
  const hasInitializedScrollRef = useRef(false);

  // 5 full sets of the 8 channels = 40 items. Set 2 (indices 16..23) is the middle anchor.
  const REPEATED_TABS = useMemo(() => {
    return Array.from({ length: 40 }, (_, i) => ({
      ...FOUNDATION_CHANNEL_TABS[i % FOUNDATION_CHANNEL_TABS.length],
      loopIndex: i,
    }));
  }, []);

  // Measure rail container height to ensure each channel takes exactly 20% (5 channels visible)
  useEffect(() => {
    if (!railContainerRef.current) return;
    const updateHeight = () => {
      if (railContainerRef.current) {
        const h = railContainerRef.current.clientHeight;
        if (h > 0) setChannelHeight(h / 5);
      }
    };
    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(railContainerRef.current);
    window.addEventListener("resize", updateHeight);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  // Seamlessly normalizes the scroll position back to middle Set 2 (indices 16..23) with zero visual jump
  const normalizeScroll = useCallback(() => {
    if (!railContainerRef.current) return;
    const h = channelHeight || (railContainerRef.current.clientHeight / 5);
    if (!h) return;
    const currentScroll = railContainerRef.current.scrollTop;
    const currentCenterIdx = Math.round(currentScroll / h) + 2;
    const channelIdxInSet = ((currentCenterIdx % 8) + 8) % 8;
    const normalizedCenterIdx = 16 + channelIdxInSet;
    const normalizedScroll = (normalizedCenterIdx - 2) * h;

    if (Math.abs(currentScroll - normalizedScroll) > 1) {
      railContainerRef.current.style.scrollBehavior = "auto";
      railContainerRef.current.scrollTop = normalizedScroll;
      railContainerRef.current.style.scrollBehavior = "smooth";
    }
  }, [channelHeight]);

  // Initial scroll position: place active channel in Set 2 dead-center at 50%
  useEffect(() => {
    if (!railContainerRef.current || !channelHeight || hasInitializedScrollRef.current) return;
    const chIdx = FOUNDATION_CHANNEL_TABS.findIndex((t) => t.id === activeKey);
    const initialCenterIdx = 16 + (chIdx >= 0 ? chIdx : 0);
    railContainerRef.current.style.scrollBehavior = "auto";
    railContainerRef.current.scrollTop = (initialCenterIdx - 2) * channelHeight;
    railContainerRef.current.style.scrollBehavior = "smooth";
    hasInitializedScrollRef.current = true;
  }, [channelHeight, activeKey]);

  // When activeKey changes from outside, smoothly scroll active channel to center
  useEffect(() => {
    if (!railContainerRef.current || !channelHeight || !hasInitializedScrollRef.current) return;
    const chIdx = FOUNDATION_CHANNEL_TABS.findIndex((t) => t.id === activeKey);
    if (chIdx === -1) return;

    const currentScroll = railContainerRef.current.scrollTop;
    const currentCenterIdx = Math.round(currentScroll / channelHeight) + 2;
    const currentActiveChIdx = ((currentCenterIdx % 8) + 8) % 8;

    if (currentActiveChIdx !== chIdx) {
      let targetIdx = Math.floor(currentCenterIdx / 8) * 8 + chIdx;
      if (targetIdx < currentCenterIdx - 4) targetIdx += 8;
      if (targetIdx > currentCenterIdx + 4) targetIdx -= 8;

      isProgrammaticScrollRef.current = true;
      railContainerRef.current.scrollTo({
        top: (targetIdx - 2) * channelHeight,
        behavior: "smooth",
      });

      if (scrollEndTimerRef.current) clearTimeout(scrollEndTimerRef.current);
      scrollEndTimerRef.current = setTimeout(() => {
        isProgrammaticScrollRef.current = false;
        normalizeScroll();
      }, 450);
    }
  }, [activeKey, channelHeight, normalizeScroll]);

  // Click on any channel in the infinite loop: activate and smoothly glide it to vertical center
  const handleChannelClick = useCallback((idx, tabId) => {
    setChannel(tabId);
    if (!railContainerRef.current) return;
    const h = channelHeight || (railContainerRef.current.clientHeight / 5);
    isProgrammaticScrollRef.current = true;
    railContainerRef.current.scrollTo({
      top: (idx - 2) * h,
      behavior: "smooth",
    });
    if (scrollEndTimerRef.current) clearTimeout(scrollEndTimerRef.current);
    scrollEndTimerRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
      normalizeScroll();
    }, 450);
  }, [channelHeight, normalizeScroll, setChannel]);

  // Manual scroll handler: infinite loop wrapping + active channel detection on scroll
  const handleRailScroll = useCallback(() => {
    if (isProgrammaticScrollRef.current) return;
    if (!railContainerRef.current) return;
    const h = channelHeight || (railContainerRef.current.clientHeight / 5);
    if (!h) return;

    // Safety boundary wrap during fast continuous scrolling:
    const currentScroll = railContainerRef.current.scrollTop;
    if (currentScroll < 4 * h) {
      railContainerRef.current.style.scrollBehavior = "auto";
      railContainerRef.current.scrollTop += 16 * h;
      railContainerRef.current.style.scrollBehavior = "smooth";
    } else if (currentScroll > 28 * h) {
      railContainerRef.current.style.scrollBehavior = "auto";
      railContainerRef.current.scrollTop -= 16 * h;
      railContainerRef.current.style.scrollBehavior = "smooth";
    }

    if (scrollEndTimerRef.current) clearTimeout(scrollEndTimerRef.current);
    scrollEndTimerRef.current = setTimeout(() => {
      if (!railContainerRef.current) return;
      const curH = channelHeight || (railContainerRef.current.clientHeight / 5);
      if (!curH) return;
      const curScroll = railContainerRef.current.scrollTop;
      const centerIdx = Math.round(curScroll / curH) + 2;
      const tabIdx = ((centerIdx % 8) + 8) % 8;
      const targetTab = FOUNDATION_CHANNEL_TABS[tabIdx];
      if (targetTab && targetTab.id !== channel) {
        setChannel(targetTab.id);
      }
      normalizeScroll();
    }, 120);
  }, [channel, channelHeight, normalizeScroll, setChannel]);

  const totalCards = activeData.cards?.length || 4;
  const lastDirectionRef = useRef(1);

  const handleNext = useCallback(() => {
    lastDirectionRef.current = 1;
    setActiveCardIndex((prev) => (prev + 1) % totalCards);
  }, [totalCards]);

  const handlePrev = useCallback(() => {
    lastDirectionRef.current = -1;
    setActiveCardIndex((prev) => (prev - 1 + totalCards) % totalCards);
  }, [totalCards]);

  const touchStartX = useRef(null);
  const touchStartY = useRef(null);
  const isSwiping = useRef(false);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    isSwiping.current = false;
    setIsHoveringCards(true);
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
    setIsHoveringCards(false);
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
    <section className="relative isolate overflow-hidden bg-white">
      {/* ========================================================= */}
      {/* MOBILE-ONLY LEFT VERTICAL CHANNEL STRIP                   */}
      {/* - Full segment height, stuck to left edge (0 margin)      */}
      {/* - Exactly 5 channels visible in height (20% each)         */}
      {/* - Seamless infinite loop (scroll up or down forever)      */}
      {/* - Freely scrollable with touch & wheel + CSS scroll-snap  */}
      {/* - Clicking any channel smoothly centers it at 50% height  */}
      {/* - Zero gaps anywhere (gap-0, p-0, m-0)                    */}
      {/* - Text color matches icon color identically               */}
      {/* - Soft light background tint for active, ultra-light inactive */}
      {/* - Uniform 18px icon and uniform text size (no enlargement)*/}
      {/* ========================================================= */}
      <div
        ref={railContainerRef}
        onScroll={handleRailScroll}
        className="sm:hidden absolute inset-y-0 left-0 h-full w-[64px] min-[390px]:w-[70px] z-30 p-0 m-0 border-r border-slate-200/90 rounded-none overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden scroll-smooth snap-y snap-mandatory select-none touch-pan-y bg-white"
      >
        {REPEATED_TABS.map((tab, idx) => {
          const Icon = tab.icon;
          const isActive = tab.id === activeKey;

          return (
            <button
              key={`${tab.id}-${idx}`}
              type="button"
              onClick={() => handleChannelClick(idx, tab.id)}
              className="relative w-full shrink-0 flex flex-col items-center justify-center p-0 m-0 cursor-pointer select-none snap-center border-b border-black/5 transition-colors duration-200"
              style={{
                height: channelHeight ? `${channelHeight}px` : "20%",
                minHeight: channelHeight ? `${channelHeight}px` : "20%",
                backgroundColor: isActive ? `${tab.color}1C` : `${tab.color}0A`,
              }}
            >
              {/* Active right-edge vertical line (triangular tip removed) */}
              {isActive && (
                <div
                  className="absolute right-0 top-0 bottom-0 w-[3px] rounded-l-xs z-30"
                  style={{ backgroundColor: tab.color }}
                />
              )}

              {/* Channel Icon (Uniform 18px size, no box) */}
              <span
                className="flex items-center justify-center"
                style={{ color: tab.color }}
              >
                <Icon size={18} className="w-[18px] h-[18px] shrink-0" />
              </span>

              {/* Channel Label (Uniform size, color is same as icon, exact wheel label) */}
              <span
                className={`text-center leading-[1.12] tracking-tight mt-1 text-[9px] min-[390px]:text-[9.5px] px-0.5 whitespace-normal break-words ${
                  isActive ? "font-bold" : "font-medium opacity-80"
                }`}
                style={{ color: tab.color }}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Content Container (Mobile adds left padding matching rail width, desktop retains standard shell padding) */}
      <div className="relative pt-14 sm:pt-12 md:pt-16 lg:pt-20 pb-10 sm:pb-16 lg:pb-20 pl-[64px] min-[390px]:pl-[70px] pr-0 sm:px-8 lg:px-10 xl:px-16 2xl:px-20 mx-auto w-full max-w-[1440px] text-center sm:text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeKey}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {/* Header text container with breathing padding: centered in remaining space on mobile */}
            <div className="px-3.5 min-[390px]:px-4 sm:px-0">
              <h2 className="ps-section-heading mt-0! mb-3 sm:mb-4! mx-auto! max-w-[900px]! text-center! text-[1.38rem]! min-[390px]:text-[1.55rem]! sm:text-[clamp(1.60rem,3.2vw,2.5rem)]! font-extrabold! leading-[1.18]! tracking-tight! text-[#071B4D]!">
                {activeData.headline}{" "}
                <span style={{ color: activeData.color }} className="transition-colors duration-300">
                  {activeData.accent}
                </span>
              </h2>

              <p className="mx-auto! mt-0! mb-5 sm:mb-8! max-w-[660px]! text-center! text-[0.82rem]! min-[390px]:text-[0.88rem]! sm:text-[1.05rem]! font-normal! leading-[1.58]! sm:leading-[1.6]! text-[#5B667A]!">
                {activeData.subtitle}
              </p>

              <div className="mb-6 sm:mb-12 lg:mb-14 flex items-center justify-center">
                <Link
                  href="/contact"
                  className="inline-flex w-auto min-w-[190px] sm:min-w-[245px] px-4 sm:px-6 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-gradient-to-r from-[#0B5FC6] to-[#0A4F9E] py-2.5 sm:py-3 text-[13px] sm:text-[14px] font-bold text-white no-underline! shadow-[0_10px_28px_rgba(11,95,198,0.3)] transition-all hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <span>Explore {activeData.channelName} Solutions</span>
                  <ArrowRight size={14} strokeWidth={2.4} />
                </Link>
              </div>
            </div>

            {/* ========================================================= */}
            {/* 1. DESKTOP LAYOUT (4-Column Clean Grid)                   */}
            {/* ========================================================= */}
            <div
              onMouseEnter={() => setIsHoveringCards(true)}
              onMouseLeave={() => setIsHoveringCards(false)}
              className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 text-left"
            >
              {activeData.cards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={`${activeKey}-${index}`}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.06 }}
                    className="group relative isolate flex h-full flex-col overflow-hidden rounded-[16px] border border-[#E9EEF5] bg-white p-2.5 shadow-[0_8px_30px_rgba(7,27,77,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300 hover:shadow-[0_22px_48px_rgba(7,27,77,0.13)]"
                  >
                    {/* Channel-tinted bleed */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 top-[120px] -z-10 transition-colors duration-500"
                      style={{
                        background: `linear-gradient(to bottom, ${activeData.color}3D 0%, ${activeData.color}1F 32%, ${activeData.color}0D 62%, rgba(255,255,255,0) 100%)`,
                      }}
                    />

                    {/* Cover image */}
                    <div className="relative h-[160px] w-full shrink-0 overflow-hidden rounded-[14px] bg-slate-100 sm:h-[172px]">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
                        loading="lazy"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/50 via-black/15 to-transparent"
                      />

                      {/* Top-right feature badge */}
                      {card.badge && (
                        <span className="absolute top-2.5 right-2.5 inline-flex items-center rounded-full border border-white/40 bg-black/45 px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-xs backdrop-blur-md">
                          {card.badge}
                        </span>
                      )}

                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/80 px-3 py-1.5 text-[0.72rem] font-semibold tracking-tight text-[#071B4D] shadow-[0_6px_18px_rgba(7,27,77,0.22)] backdrop-blur-md">
                        <span
                          className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full"
                          style={{
                            backgroundColor: `${activeData.color}1F`,
                            color: activeData.color,
                          }}
                        >
                          <ChannelIcon size={12} />
                        </span>
                        {activeData.channelName}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="relative flex flex-1 flex-col px-3 pb-4 pt-5">
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 shadow-2xs"
                          style={{
                            backgroundColor: `${activeData.color}1F`,
                            color: activeData.color,
                          }}
                        >
                          <Icon size={24} strokeWidth={2.1} />
                        </span>
                        <h3 className="mt-0! mb-0! text-[0.90rem]! sm:text-[0.94rem]! font-extrabold! leading-snug! tracking-tight! text-[#071B4D]!">
                          {card.title}
                        </h3>
                      </div>

                      <p className="mt-2.5! mb-0! text-[0.74rem]! sm:text-[0.77rem]! font-normal! leading-[1.5]! text-[#54607A]!">
                        {card.copy}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* ========================================================= */}
            {/* 2. MOBILE LAYOUT (Enhanced 3D Stacked Coverflow Carousel) */}
            {/* ========================================================= */}
            <div
              className="block sm:hidden relative w-full overflow-hidden pt-2 pb-3 px-0 select-none"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onMouseEnter={() => setIsHoveringCards(true)}
              onMouseLeave={() => setIsHoveringCards(false)}
            >
              {/* Left edge fade gradients (Smooth fade so adjacent cards dissolve into the background instead of being hard-clipped) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 min-[390px]:w-16 z-25 bg-gradient-to-r from-white via-white/85 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 bottom-0 w-3.5 min-[390px]:w-5 z-40 bg-gradient-to-r from-white via-white/90 to-transparent"
              />

              {/* Right edge fade gradients (Smooth fade so adjacent cards dissolve into the background instead of being hard-clipped) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 min-[390px]:w-16 z-25 bg-gradient-to-l from-white via-white/85 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 bottom-0 w-3.5 min-[390px]:w-5 z-40 bg-gradient-to-l from-white via-white/90 to-transparent"
              />

              {/* 3D Coverflow Stage */}
              <div
                className="relative w-full h-[385px] flex items-center justify-center"
                style={{ perspective: 1100 }}
              >
                {activeData.cards.map((card, index) => {
                  const Icon = card.icon;

                  let diff = index - activeCardIndex;
                  while (diff > totalCards / 2) diff -= totalCards;
                  while (diff < -totalCards / 2) diff += totalCards;

                  // Boundary wrap: ensure the exiting card continues in the direction of movement without jumping across
                  if (Math.abs(diff) === totalCards / 2) {
                    diff = lastDirectionRef.current > 0 ? -Math.abs(diff) : Math.abs(diff);
                  }

                  const isCenter = diff === 0;
                  const isRight = diff === 1;
                  const isLeft = diff === -1;
                  const isHidden = Math.abs(diff) >= 2;

                  const xOffset = isCenter ? 0 : isRight ? 132 : isLeft ? -132 : (diff > 0 ? 210 : -210);
                  const scale = isCenter ? 1 : isHidden ? 0.76 : 0.88;
                  const rotateY = isCenter ? 0 : isRight ? -8 : isLeft ? 8 : (diff > 0 ? -12 : 12);
                  const opacity = isCenter ? 1 : isHidden ? 0 : 0.65;
                  const zIndex = isCenter ? 30 : isHidden ? 5 : 20;

                  return (
                    <motion.div
                      key={`mobile-${activeKey}-${index}`}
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
                      className={`absolute inset-0 m-auto w-[min(280px,calc(100%-8px))] h-[362px] select-none rounded-[16px] bg-white p-3 min-[390px]:p-3.5 text-left transition-shadow duration-300 flex flex-col overflow-hidden ${
                        isCenter
                          ? "border-[1.5px] border-[#CBDDF5] shadow-[0_20px_48px_rgba(7,27,77,0.16)] cursor-default"
                          : "border border-[#E9EEF5] shadow-[0_6px_22px_rgba(7,27,77,0.06)] cursor-pointer"
                      }`}
                      style={{
                        pointerEvents: isHidden ? "none" : "auto",
                        transformStyle: "preserve-3d",
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        willChange: "transform, opacity",
                      }}
                    >
                      {/* Channel-tinted bleed */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 top-[110px] -z-10 transition-colors duration-500"
                        style={{
                          background: `linear-gradient(to bottom, ${activeData.color}3D 0%, ${activeData.color}1F 32%, ${activeData.color}0D 62%, rgba(255,255,255,0) 100%)`,
                        }}
                      />

                      {/* Cover image */}
                      <div className="relative h-[155px] w-full shrink-0 overflow-hidden rounded-[13px] bg-slate-100">
                        <img
                          src={card.image}
                          alt={card.title}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-22 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                        />

                        {/* Top-right feature badge */}
                        {card.badge && (
                          <span className="absolute top-2.5 right-2.5 inline-flex items-center rounded-full border border-white/40 bg-black/45 px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-xs backdrop-blur-md">
                            {card.badge}
                          </span>
                        )}

                        {/* Floating channel capsule */}
                        <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[0.70rem] font-bold tracking-tight text-[#071B4D] shadow-md backdrop-blur-md">
                          <span
                            className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full"
                            style={{
                              backgroundColor: `${activeData.color}1F`,
                              color: activeData.color,
                            }}
                          >
                            <ChannelIcon size={12} />
                          </span>
                          {activeData.channelName}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="relative flex flex-1 flex-col px-3 pb-3 pt-3.5 min-[390px]:px-3.5 min-[390px]:pb-3.5">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] shadow-2xs"
                            style={{
                              backgroundColor: `${activeData.color}1A`,
                              color: activeData.color,
                            }}
                          >
                            <Icon size={22} strokeWidth={2.1} />
                          </span>
                          <h3 className="mt-0! mb-0! text-[0.89rem]! font-extrabold! leading-snug! tracking-tight! text-[#071B4D]!">
                            {card.title}
                          </h3>
                        </div>

                        <p className="mt-2! mb-0! text-[0.74rem]! font-normal! leading-[1.48]! text-[#54607A]! line-clamp-3">
                          {card.copy}
                        </p>

                        {/* Bottom capability link indicator */}
                        <div
                          className="mt-auto pt-2 flex items-center justify-between text-[11px] font-bold"
                          style={{ color: activeData.color }}
                        >
                          <span>Explore feature</span>
                          <ArrowRight size={13} strokeWidth={2.4} />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Controls and Dot Indicators */}
              <div className="mt-3 flex flex-col items-center gap-2">
                <div className="flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous card"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/90 bg-white/95 text-slate-600 shadow-xs transition-all hover:bg-slate-50 active:scale-90 cursor-pointer"
                  >
                    <ChevronLeft size={16} strokeWidth={2.4} />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {activeData.cards.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          lastDirectionRef.current = i >= activeCardIndex ? 1 : -1;
                          setActiveCardIndex(i);
                        }}
                        aria-label={`Go to slide ${i + 1}`}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                          i === activeCardIndex
                            ? "w-7 shadow-xs"
                            : "w-2 bg-slate-200 hover:bg-slate-300"
                        }`}
                        style={i === activeCardIndex ? { backgroundColor: activeData.color } : {}}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next card"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/90 bg-white/95 text-slate-600 shadow-xs transition-all hover:bg-slate-50 active:scale-90 cursor-pointer"
                  >
                    <ChevronRight size={16} strokeWidth={2.4} />
                  </button>
                </div>

                <span className="text-[10.5px] font-medium text-slate-400 select-none">
                  {activeCardIndex + 1} of {totalCards}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}


/* -------------------------------------------------------------------------- */
/*                              PLATFORM SECTION                              */
/* -------------------------------------------------------------------------- */

function PlatformSection() {
  return (
    <RotaryProvider>
      <div className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#F0F7FE_0%,#F6FAFE_22%,#FAFDFF_52%,#FFFFFF_85%,#FFFFFF_100%)]">
        {/* 1. Global Luminous Grid spanning Rotary Diagram & Core Dome - fades to white foundation */}
        <LuminousGridBackground />

        {/* Ambient background colors around the rotary disc */}
        <div className="pointer-events-none absolute left-1/2 -top-10 h-[540px] w-[1180px] -translate-x-1/2 rounded-full bg-[#E0F2FE]/55 blur-[140px]" />
        <div className="pointer-events-none absolute -left-36 top-10 h-[480px] w-[480px] rounded-full bg-[#E0F2FE]/60 blur-[145px]" />
        <div className="pointer-events-none absolute -right-36 top-10 h-[480px] w-[480px] rounded-full bg-[#E0F2FE]/60 blur-[145px]" />

        <section className="relative overflow-hidden pb-0 pt-14 sm:pt-20 lg:pt-24 flex flex-col justify-start border-t border-sky-100/40">
          {/* Background Animated Dynamic Masonry Grid connected to active Channel */}
          <DiscBackgroundMessageGrid />

          {/* ============================================================= */}
          {/*   DESKTOP & LAPTOP LAYOUT (100% UNCHANGED, ORIGINAL 1 BUTTON) */}
          {/* ============================================================= */}
          <div className={`${SHELL} relative z-10 flex-1 hidden md:flex flex-col justify-start`}>
            {/* Title & Original Single Schedule a Demo Button */}
            <Reveal onMount>
              <div className="relative z-30 mx-auto max-w-[1100px] text-center px-4">
                <h1 className="ps-section-heading mx-auto max-w-none text-center text-[clamp(2rem,3.8vw,3.25rem)] font-extrabold leading-[1.14] tracking-tight text-[#071B4D]">
                  Meet the{" "}
                  <span
                    className="ps-section-heading !text-[#10b957]"
                    style={{ color: "#10b957" }}
                  >
                    platform
                  </span>{" "}
                  keeping every conversation moving
                </h1>

                <p className="mx-auto mt-4 max-w-[860px] text-center text-[1rem] sm:text-[1.1rem] font-normal leading-[1.65] text-[#5B667A]">
                  Unified customer engagement across WhatsApp, SMS, Instagram, Messenger, and AI chatbots orchestrating real-time workflows, instant checkouts, and CRM connections.
                </p>

                <div className="mt-6 sm:mt-8 flex items-center justify-center">
                  <Link
                    href="/contact"
                    className="inline-flex w-[210px] sm:w-[225px] cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-gradient-to-r from-[#0B5FC6] to-[#0A4F9E] py-3 text-[14.5px] sm:text-[15px] font-bold text-white no-underline! shadow-[0_10px_28px_rgba(11,95,198,0.3)] transition-all hover:-translate-y-0.5"
                  >
                    <span>Schedule a Demo</span>
                    <ArrowRight size={15} strokeWidth={2.4} />
                  </Link>
                </div>
              </div>
            </Reveal>

            {/* Diagram */}
            <div className="relative mx-auto w-full mt-12 sm:mt-16 md:mt-20 lg:mt-24 pt-2 sm:pt-6 lg:pt-8">
              <Reveal onMount delay={0.15}>
                <RotaryPlatformDiagram />
              </Reveal>
            </div>
          </div>

          {/* ============================================================= */}
          {/*   MOBILE LAYOUT (Hero content on top, semi-circle at bottom) */}
          {/* ============================================================= */}
          <div className={`${SHELL} relative z-10 flex md:hidden flex-col items-center justify-start pt-0 pb-12 min-[390px]:pb-16`}>
            {/* 1. Hero Text & Two Buttons on Top */}
            <div className="w-full pt-0">
              <Reveal onMount>
                <div className="relative z-30 mx-auto max-w-[1100px] text-center px-2">
                  <h1 className="ps-section-heading mx-auto max-w-none text-center text-[clamp(1.85rem,3.4vw,3rem)] font-extrabold leading-[1.15] tracking-tight text-[#071B4D] whitespace-normal">
                    Meet the{" "}
                    <span
                      className="ps-section-heading !text-[#10b957]"
                      style={{ color: "#10b957" }}
                    >
                      platform
                    </span>{" "}
                    keeping every conversation moving
                  </h1>

                  <p className="mx-auto mt-3 max-w-[860px] text-center text-[0.98rem] min-[390px]:text-[1.02rem] font-normal leading-[1.65] text-[#5B667A]">
                    Unified customer engagement across WhatsApp, SMS, Instagram, Messenger, and AI chatbots orchestrating real-time workflows, instant checkouts, and CRM connections.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* 2. Circle Diagram Animation Below Intro Text & Above Sectors Script */}
            <div className="relative mx-auto w-full max-w-[480px] mt-6 flex flex-col items-center">
              <div className="w-full relative">
                <RotaryPlatformDiagram isMobile />
              </div>
              {/* Target Sectors horizontal animation script directly below the logo / flat baseline */}
              <MobileEcoTicker />
            </div>
          </div>
        </section>

        {/* The dome continues straight into this slab — same colour at the seam */}
        <PlatformFoundation />
      </div>
    </RotaryProvider>
  );
}



const landingReviewsLeft = [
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

const landingReviewsRight = [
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

const landingAvatarPalette = [
  { bg: "#EAFBF1", fg: "#0E7A46" },
  { bg: "#EAF3FF", fg: "#0B4EA2" },
  { bg: "#FFF4E5", fg: "#8A4B00" },
  { bg: "#F3EFFF", fg: "#6D28D9" },
  { bg: "#E8FAF8", fg: "#0F766E" },
  { bg: "#FDEEF4", fg: "#9D174D" },
];

const landingInitialsOf = (name) =>
  name
    .split(" ")
    .map((word) => word[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

const landingRatingSummary = { average: "4.9", basedOn: "Based on 500+ ratings" };

// const landingRatingCategories = [
//   { label: "Delivery reliability", score: 4.9, icon: ShieldCheck },
//   { label: "Support quality", score: 4.8, icon: Headphones },
//   { label: "Ease of setup", score: 4.7, icon: Settings },
//   { label: "Value for money", score: 4.6, icon: CircleDollarSign },
// ];

const landingRatingCategories = [
  { label: "Uptime & reliability", score: 4.9, icon: Activity },
  { label: "Delivery reliability", score: 4.9, icon: ShieldCheck },
  { label: "Support quality", score: 4.8, icon: Headphones },
  { label: "Ease of setup", score: 4.7, icon: Settings },
  { label: "Value for money", score: 4.6, icon: CircleDollarSign },
];

const landingRatingThumbBubbles = [
  { left: "68%", top: "118px", size: 34, icon: 19, opacity: 0.5, delay: "0s", duration: "4.4s", rise: "-92px" },
  { left: "79%", top: "122px", size: 42, icon: 23, opacity: 0.66, delay: "0.75s", duration: "4.8s", rise: "-104px" },
  { left: "90%", top: "118px", size: 30, icon: 16, opacity: 0.42, delay: "1.5s", duration: "4.2s", rise: "-88px" },
];

function LandingStars({ count = 5, size = 14 }) {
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

function LandingReviewCard({ review, paletteIndex = 0, horizontal = false }) {
  const palette = landingAvatarPalette[paletteIndex % landingAvatarPalette.length];

  return (
    <figure
      className={`!mb-0 flex flex-col rounded-[16px] border p-5 ${horizontal ? "h-[312px] min-h-[312px] max-h-[312px]" : ""}`}
      style={{ backgroundColor: palette.bg, borderColor: palette.bg }}
    >
      <LandingStars count={review.rating} />
      <blockquote className={`!mb-0 mt-3 text-[0.9rem] font-normal leading-[1.68] text-[#46536B] ${horizontal ? "min-h-0 flex-1 overflow-hidden" : ""}`}>
        &ldquo;{review.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-auto flex shrink-0 items-center gap-3 border-t border-[#EDF1F8] pt-3.5">
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[0.74rem] font-extrabold tracking-[0.02em]"
          style={{ backgroundColor: "#FFFFFF", border: `1px solid ${palette.fg}`, color: palette.fg }}
        >
          {landingInitialsOf(review.name)}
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

function LandingReviewTrack({
  items,
  direction = "up",
  duration = 40,
  className = "",
  paletteOffset = 0,
  orientation = "vertical",
  paused = false,
}) {
  const list = items;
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
            <LandingReviewCard review={review} paletteIndex={(index % list.length) + paletteOffset} horizontal={isHorizontal} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*   INTEGRATIONS ECOSYSTEM — footer-hero style compact card                  */
/* -------------------------------------------------------------------------- */

/* -------------------------------------------------------------------------- */
/*   INTEGRATIONS ECOSYSTEM — copy left, marquee brick wall right.             */
/*   Each course is a full-width track that scrolls in alternating directions  */
/*   and fades out at both edges. The "30+" plate stays fixed in the middle.   */
/*   Hovering the wall pauses every track (.vs-marquee-zone rule in ABOUT_CSS).*/
/*   All icons used here are already imported at the top of Landing.jsx.       */
/* -------------------------------------------------------------------------- */

const INTEGRATION_WALL_COURSES = [
  {
    direction: "left",
    duration: 26,
    bricks: [
      { label: "CRM Sync", icon: Workflow, color: "#0B5FC6" },
      { label: "Webhooks", icon: Zap, color: "#10b957", live: true },
      { label: "Custom API", icon: Plus, color: "#0B5FC6", slot: true },
      { label: "Contacts", icon: Users, color: "#0284C7" },
      { label: "Pipelines", icon: Layers, color: "#EA580C" },
      { label: "Segments", icon: Filter, color: "#7C3AED" },
    ],
  },
  {
    direction: "right",
    duration: 30,
    bricks: [
      { label: "Orders", icon: ShoppingBag, color: "#D97706" },
      { label: "Gateways", icon: CircleDollarSign, color: "#1D4ED8" },
      { label: "ERP Sync", icon: Database, color: "#7C3AED" },
      { label: "Invoices", icon: ReceiptText, color: "#047857" },
      { label: "Catalog", icon: Boxes, color: "#C026D3" },
      { label: "Refunds", icon: Wallet, color: "#0369A1" },
    ],
  },
  { plate: true },
  {
    direction: "right",
    duration: 28,
    bricks: [
      { label: "Support", icon: Headset, color: "#E11D48" },
      { label: "Storage", icon: Cloud, color: "#0284C7" },
      { label: "REST", icon: Server, color: "#047857" },
      { label: "Shipping", icon: Truck, color: "#D97706" },
      { label: "Tickets", icon: ClipboardList, color: "#0B5FC6" },
      { label: "Alerts", icon: Megaphone, color: "#C026D3" },
    ],
  },
];

/* Same fade on both edges so nothing looks chopped off. */
const WALL_EDGE_FADE =
  "linear-gradient(to right, transparent, black 8%, black 92%, transparent)";

function IntegrationBrick({ brick }) {
  const Icon = brick.icon;

  return (
    <span
      className={`flex h-[32px] sm:h-[35px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] px-3 text-[11px] font-bold transition-all sm:px-3.5 ${
        brick.slot
          ? "border-2 border-dashed border-[#0B5FC6]/45 bg-white/70 font-mono text-[#0B5FC6]"
          : brick.live
            ? "border border-emerald-400 bg-gradient-to-r from-[#EAFBF1] to-[#DCFCE7] font-extrabold text-emerald-800 shadow-[0_3px_10px_rgba(16,185,87,0.15)]"
            : "border border-slate-200/80 bg-white text-[#071B4D] shadow-[0_2px_8px_rgba(11,95,198,0.05)] hover:border-[#0B5FC6]/40"
      }`}
    >
      <Icon size={12.5} strokeWidth={brick.slot ? 3 : 2.2} style={{ color: brick.color }} />
      <span>{brick.label}</span>
      {brick.live && (
        <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-[#10b957]" />
      )}
    </span>
  );
}

function LandingIntegrationsEcosystem() {
  return (
    <div className="relative overflow-hidden rounded-[16px] border border-[#0B5FC6]/20 bg-gradient-to-r from-white via-[#EEF5FF] to-[#E3EDFD] p-6 shadow-[inset_0_0_50px_rgba(11,95,198,0.04),0_18px_45px_rgba(11,95,198,0.07)] sm:p-8 lg:p-10">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 lg:gap-12 xl:gap-16">
        {/* LEFT — copy & actions (underneath on mobile, left on desktop) */}
        <div className="relative z-10 flex flex-1 max-w-[560px] xl:max-w-[600px] flex-col items-start order-2 lg:order-1">
          <h3 className="text-[23px] sm:text-[27px] lg:text-[31px] font-extrabold leading-[1.2] tracking-tight text-[#0F2A4D]">
            Built to connect{" "}
            <span className="text-[#10b957]">&amp; ready to scale</span>
          </h3>

          <p className="mt-2.5 max-w-[540px] text-[14px] font-normal leading-[1.65] text-[#0F2A4D]/75 sm:text-[15px]">
            Connectors sync your CRM, payments, and databases seamlessly, with zero
            middleware and no downtime, keeping your business efficient, scalable,
            and ready to grow.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-center gap-3.5 w-full sm:w-auto">
            <Link
              href="/integrations"
              className="inline-flex w-full sm:w-[225px] cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-gradient-to-r from-[#0B5FC6] to-[#0A4F9E] py-3 text-[14px] font-bold text-white no-underline! shadow-[0_10px_28px_rgba(11,95,198,0.3)] transition-all hover:-translate-y-0.5"
            >
              <span>Explore Integrations</span>
              <ArrowRight size={15} strokeWidth={2.4} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex w-full sm:w-[225px] cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-[#0B5FC6]/30 bg-white py-3 text-[14px] font-bold text-[#0B5FC6] no-underline! transition-all hover:-translate-y-0.5 hover:border-[#0B5FC6] hover:bg-[#F5F9FF]"
            >
              <span>Read API Docs</span>
              <ArrowUpRight size={14} strokeWidth={2.4} />
            </Link>
          </div>
        </div>

        {/* RIGHT — 3-line marquee courses with enlarged 30+ plate in the center (top on mobile, right on desktop) */}
        <div className="vs-marquee-zone relative z-10 w-full max-w-[560px] lg:max-w-none lg:w-[500px] xl:w-[560px] lg:shrink-0 flex flex-col gap-2.5 py-3 sm:py-4 px-2 overflow-hidden order-1 lg:order-2">
          {INTEGRATION_WALL_COURSES.map((course, courseIndex) => {
            /* ---- keystone: the fixed count plate ---- */
            if (course.plate) {
              return (
                <motion.div
                  key="plate"
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative my-3.5 sm:my-4.5 flex h-[68px] sm:h-[76px] items-center justify-center rounded-[14px] border border-blue-200/90 bg-gradient-to-r from-white via-[#F4F9FF] to-white px-6 shadow-[0_6px_22px_rgba(11,95,198,0.12)] text-center"
                >
                  <div className="flex flex-col items-center justify-center leading-none">
                    <span className="select-none bg-gradient-to-r from-[#0B5FC6] via-[#0284C7] to-[#10B981] bg-clip-text text-[32px] sm:text-[38px] font-black tracking-tight text-transparent">
                      30+
                    </span>
                    <span className="mt-1 text-[12px] sm:text-[13px] font-black uppercase tracking-wider text-[#071B4D]">
                      Integration Options
                    </span>
                  </div>
                </motion.div>
              );
            }

            /* ---- a scrolling brick course ---- */
            const isRight = course.direction === "right";

            return (
              <div
                key={courseIndex}
                className="relative w-full overflow-hidden"
                style={{
                  maskImage: WALL_EDGE_FADE,
                  WebkitMaskImage: WALL_EDGE_FADE,
                }}
              >
                <div
                  className="vs-marquee-track flex w-max items-center gap-2.5"
                  style={{
                    animation: `${
                      isRight ? "vs-marquee-x-reverse" : "vs-marquee-x"
                    } ${course.duration}s linear infinite`,
                  }}
                >
                  {[0, 1].map((copyIndex) => (
                    <div
                      key={copyIndex}
                      aria-hidden={copyIndex === 1 ? "true" : undefined}
                      className="flex shrink-0 items-center gap-2.5 pr-2.5"
                    >
                      {course.bricks.map((brick) => (
                        <IntegrationBrick key={`${copyIndex}-${brick.label}`} brick={brick} />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


/* -------------------------------------------------------------------------- */
/*             DEVELOPER HUB & INTEGRATIONS DIRECTORY SECTION                 */
/* -------------------------------------------------------------------------- */

/* -------------------------------------------------------------------------- */
/*             DEVELOPER HUB & INTEGRATIONS DIRECTORY SECTION                 */
/*   Ribbons ab terminal ke ANDAR, file-tabs ke neeche, terminal ki poori     */
/*   width me. Right cards: icon hi main image (light tinted tile, full       */
/*   height), tag top-right DIAGONAL ribbon me (icon + label), accent rail    */
/*   aur extra padding hataya. Saare gaps ek jaise: gap-6.                    */
/* -------------------------------------------------------------------------- */

const DEV_RIBBON_LANGS = [
  "CURL",
  "JAVA",
  "PYTHON",
  "PHP",
  "NODE JS",
];

const DEV_SKELETON_LINES = [
  { indent: 0, segments: [{ w: 9, c: "bg-purple-400/80" }, { w: 16, c: "bg-sky-400/80" }, { w: 22, c: "bg-slate-500/70" }] },
  { indent: 1, segments: [{ w: 12, c: "bg-emerald-400/80" }, { w: 30, c: "bg-slate-500/70" }] },
  { indent: 1, segments: [{ w: 14, c: "bg-amber-400/80" }, { w: 18, c: "bg-slate-500/70" }] },
  { indent: 0, segments: [{ w: 13, c: "bg-purple-400/80" }, { w: 19, c: "bg-slate-500/70" }, { w: 8, c: "bg-sky-400/80" }] },
];

const DEV_RESPONSE_LINES = [
  [{ w: 10, c: "bg-emerald-400/80" }, { w: 22, c: "bg-slate-500/70" }],
  [{ w: 14, c: "bg-sky-400/80" }, { w: 16, c: "bg-slate-500/70" }, { w: 9, c: "bg-amber-400/80" }],
  [{ w: 8, c: "bg-emerald-400/80" }, { w: 26, c: "bg-slate-500/70" }],
];

const DEV_PILLAR_CARDS = [
  {
    key: "residency",
    badge: "Data Residency",
    color: "#10b957",
    icon: Globe,
    title: "Built for Regional Data Policies",
    copy: "Control where and how your data is stored, processed, and retained to meet regional compliance requirements.",
  },
  {
    key: "reliability",
    badge: "99.99% Reliability",
    color: "#0284C7",
    icon: Zap,
    title: "Reliable at Every Request",
    copy: "Automatic retries, queue handling, and delivery tracking keep every API request dependable and consistent.",
  },
  {
    key: "security",
    badge: "Enterprise Security",
    color: "#8B5CF6",
    icon: ShieldCheck,
    title: "Built Secure by Design",
    copy: "Encryption, role-based access, token controls, and audit logs protect every interaction across your stack.",
  },
];

function DevPillarMobileCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % DEV_PILLAR_CARDS.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + DEV_PILLAR_CARDS.length) % DEV_PILLAR_CARDS.length);
  }, []);

  const goToSlide = useCallback((idx) => {
    setActiveIndex((prev) => {
      setDirection(idx > prev ? 1 : -1);
      return idx;
    });
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const handleTouchStart = (e) => {
    setIsPaused(true);
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    setIsPaused(false);
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 45) {
      nextSlide();
    } else if (distance < -45) {
      prevSlide();
    }
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  const currentCard = DEV_PILLAR_CARDS[activeIndex];
  const Icon = currentCard.icon;

  return (
    <div
      className="relative w-full select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Card Wrapper with centered control buttons on left & right */}
      <div className="relative px-1.5 sm:px-2">
        <div className="overflow-hidden rounded-[16px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentCard.key}
              initial={{ opacity: 0, x: direction > 0 ? 25 : -25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -25 : 25 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="group relative flex min-h-[162px] flex-col justify-between overflow-hidden rounded-[16px] border border-[#E2E8F0] bg-white p-4.5 sm:p-5 shadow-[0_4px_22px_rgba(7,27,77,0.06)]"
              style={{
                background: `radial-gradient(circle at 92% 8%, ${currentCard.color}0F 0%, transparent 65%), #ffffff`,
              }}
            >
              {/* Background watermark icon */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -bottom-2 opacity-[0.05]"
                style={{ color: currentCard.color }}
              >
                <Icon size={90} strokeWidth={1.4} />
              </div>

              {/* Top accent highlight */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px]"
                style={{
                  background: `linear-gradient(90deg, transparent 0%, ${currentCard.color} 50%, transparent 100%)`,
                }}
              />

              {/* Header: Icon + Badge */}
              <div className="relative z-10 flex items-center justify-between gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-xs"
                  style={{
                    background: `linear-gradient(135deg, ${currentCard.color}1E 0%, ${currentCard.color}0A 100%)`,
                    border: `1px solid ${currentCard.color}35`,
                    color: currentCard.color,
                  }}
                >
                  <Icon size={21} strokeWidth={2.2} />
                </div>

                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-bold tracking-tight shadow-2xs"
                  style={{
                    backgroundColor: `${currentCard.color}12`,
                    color: currentCard.color,
                    border: `1px solid ${currentCard.color}28`,
                  }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full animate-pulse"
                    style={{ backgroundColor: currentCard.color }}
                  />
                  {currentCard.badge}
                </span>
              </div>

              {/* Content: Title + Description */}
              <div className="relative z-10 mt-3">
                <h3 className="mt-0! mb-0! text-[0.96rem]! sm:text-[1.02rem]! font-extrabold! leading-snug! tracking-tight! text-[#071B4D]!">
                  {currentCard.title}
                </h3>

                <p className="mt-1.5! mb-0! text-[0.82rem]! sm:text-[0.87rem]! font-normal! leading-[1.55]! text-[#54607A]!">
                  {currentCard.copy}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Left Control Button — Vertically Centered */}
        <button
          type="button"
          onClick={prevSlide}
          className="absolute -left-2 sm:-left-1 top-1/2 -translate-y-1/2 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-xs hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300 transition-all active:scale-95"
          aria-label="Previous card"
        >
          <ChevronLeft size={16} strokeWidth={2.2} />
        </button>

        {/* Right Control Button — Vertically Centered */}
        <button
          type="button"
          onClick={nextSlide}
          className="absolute -right-2 sm:-right-1 top-1/2 -translate-y-1/2 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-xs hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300 transition-all active:scale-95"
          aria-label="Next card"
        >
          <ChevronRight size={16} strokeWidth={2.2} />
        </button>
      </div>

      {/* Pagination Dots ONLY below */}
      <div className="mt-3 flex items-center justify-center gap-1.5">
        {DEV_PILLAR_CARDS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => goToSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                isActive ? "w-6" : "w-2 bg-slate-200 hover:bg-slate-300"
              }`}
              style={isActive ? { backgroundColor: item.color } : {}}
              aria-label={`Slide ${idx + 1}`}
            />
          );
        })}
      </div>
    </div>
  );
}

function DevRibbonContent({ dark = false }) {
  const items = [
    ...DEV_RIBBON_LANGS,
    ...DEV_RIBBON_LANGS,
    ...DEV_RIBBON_LANGS,
    ...DEV_RIBBON_LANGS,
    ...DEV_RIBBON_LANGS,
    ...DEV_RIBBON_LANGS,
  ];

  return (
    <>
      {[0, 1].map((copyIdx) => (
        <div
          key={copyIdx}
          aria-hidden={copyIdx === 1 ? "true" : undefined}
          className={`flex shrink-0 items-center gap-5 font-mono text-[11px] sm:text-[12px] font-black uppercase tracking-[0.18em] ${
            dark ? "text-[#0A0F1D]" : "text-white"
          }`}
        >
          {items.map((lang, i) => (
            <span key={`${lang}-${i}`} className="flex items-center gap-5">
              <span>{lang}</span>
              <span className={dark ? "text-black/35 font-bold" : "text-white/40 font-bold"}>•</span>
            </span>
          ))}
        </div>
      ))}
    </>
  );
}

function LandingDeveloperIntegrationsSection() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24 border-t border-slate-200/80">
      <div className="pointer-events-none absolute -left-40 top-24 h-[520px] w-[520px] rounded-full bg-[#E0F2FE]/40 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-32 h-[520px] w-[520px] rounded-full bg-[#DCFCE7]/35 blur-[140px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20">

        {/* Section Header */}
        <Reveal>
          <div className="mx-auto max-w-[860px] text-center">
            <h2 className="mt-0! mb-0! text-center! text-[clamp(1.65rem,2.8vw,2.35rem)]! font-extrabold! leading-[1.18]! tracking-tight! text-[#071B4D]!">
              Simple to integrate{" "}
              <span className="text-[#10b957]">&amp; easy to build on</span>
            </h2>

            <p className="mx-auto! mt-3! mb-0! max-w-[760px]! text-center! text-[0.95rem]! sm:text-[1.05rem]! font-normal! leading-[1.65]! text-[#5B667A]!">
              Integrate Vertex Suite with the languages, frameworks, and systems you already use. Build faster with APIs, SDKs, webhooks, and 30+ pre-built integrations.
            </p>
          </div>
        </Reveal>

        {/* Unified grid: columns and cards balanced */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* LEFT — terminal */}
          <div className="lg:col-span-8 flex flex-col justify-between overflow-hidden rounded-[16px] border border-slate-800 bg-[#0B132B] shadow-sm">

            {/* Chrome — dots, URL, tabs */}
            <div className="bg-[#080E21] px-4 pt-3 sm:px-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/90" />
                </div>
                <span className="hidden sm:flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-[#0B132B] px-3 py-1 font-mono text-[11px] text-slate-400">
                  <span className="rounded bg-blue-500/20 px-1 text-[9.5px] font-bold text-blue-400">POST</span>
                  <span className="truncate">api.vertexsuite.io/v1/messages</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-[10.5px] font-bold text-emerald-400">
                  <Code2 size={12} strokeWidth={2.4} />
                  <span className="hidden sm:inline">Unified API</span>
                  <span className="sm:hidden">API</span>
                </span>
              </div>

              {/* File tabs */}
              <div className="mt-2.5 flex items-end gap-1">
                <span className="rounded-t-[8px] border border-b-0 border-slate-700/80 bg-[#0B132B] px-3 py-1.5 font-mono text-[10.5px] font-bold text-slate-200">
                  send-message
                </span>
                <span className="rounded-t-[8px] px-3 py-1.5 font-mono text-[10.5px] text-slate-500">
                  webhooks
                </span>
                <span className="rounded-t-[8px] px-3 py-1.5 font-mono text-[10.5px] text-slate-500">
                  crm-sync
                </span>
              </div>
            </div>

            {/* BLUE HORIZONTAL LANGUAGE RIBBON — Below Tabs, Slower Speed, Scrolling Left-to-Right */}
            <div className="relative w-full overflow-hidden bg-gradient-to-r from-[#0284C7] via-[#38BDF8] to-[#0284C7] py-1 border-y border-white/20 z-20 select-none">
              <div
                className="vs-marquee-track flex w-max items-center gap-5"
                style={{ animation: "vs-marquee-x-reverse 90s linear infinite" }}
              >
                <DevRibbonContent />
              </div>
            </div>

            {/* Skeleton code body */}
            <div className="relative p-4 sm:p-6 pb-3.5 sm:pb-4 flex-1">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 top-6 h-40 w-40 rounded-full bg-sky-500/10 blur-3xl"
              />

              <div className="relative flex flex-col gap-3 sm:gap-3.5">
                {DEV_SKELETON_LINES.map((line, lineIndex) => (
                  <div key={lineIndex} className="flex items-center gap-3">
                    <span className="w-5 shrink-0 text-right font-mono text-[10px] leading-none text-slate-600 select-none">
                      {lineIndex + 1}
                    </span>
                    <span className="h-4 w-px shrink-0 bg-slate-800" />
                    <div
                      className="flex flex-1 items-center gap-2"
                      style={{ paddingLeft: line.indent * 18 }}
                    >
                      {line.segments.map((seg, segIndex) => (
                        <span
                          key={segIndex}
                          className={`h-2.5 rounded-full ${seg.c}`}
                          style={{ width: `${seg.w}%` }}
                        />
                      ))}
                      {lineIndex === DEV_SKELETON_LINES.length - 1 && (
                        <span className="h-3.5 w-[7px] animate-pulse rounded-[2px] bg-emerald-400/90" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* GOLDEN HORIZONTAL LANGUAGE RIBBON — Full Width (Edge-to-Edge matching Blue Ribbon), Slower Speed */}
            <div className="relative w-full overflow-hidden bg-gradient-to-r from-[#EAB308] via-[#FDE047] to-[#EAB308] py-1 border-y border-black/30 z-20 select-none">
              <div
                className="vs-marquee-track flex w-max items-center gap-5"
                style={{ animation: "vs-marquee-x 90s linear infinite" }}
              >
                <DevRibbonContent dark />
              </div>
            </div>

            {/* Response panel container */}
            <div className="relative p-4 sm:p-6 pt-3.5 sm:pt-4">
              <div className="relative rounded-[12px] border border-slate-800 bg-[#080E21]/80 p-3.5 sm:p-4">
                <div className="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                    Response
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    200 OK • 38ms
                  </span>
                </div>
                <div className="mt-3 flex flex-col gap-2.5">
                  {DEV_RESPONSE_LINES.map((line, lineIndex) => (
                    <div key={lineIndex} className="flex items-center gap-2 pl-1.5">
                      {line.map((seg, segIndex) => (
                        <span
                          key={segIndex}
                          className={`h-2 rounded-full ${seg.c}`}
                          style={{ width: `${seg.w}%` }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — pillar cards: desktop stacked, tablet 3-column grid, mobile carousel */}
          <div className="hidden md:grid md:grid-cols-3 lg:flex lg:col-span-4 lg:flex-col justify-between gap-4 sm:gap-5">
            {DEV_PILLAR_CARDS.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.key}
                  className="group relative flex-1 flex flex-col justify-between overflow-hidden rounded-[16px] border border-[#E2E8F0] bg-white p-4.5 sm:p-5 shadow-[0_4px_20px_rgba(7,27,77,0.04)]"
                  style={{
                    background: `radial-gradient(circle at 92% 8%, ${card.color}0D 0%, transparent 65%), #ffffff`,
                  }}
                >
                  {/* Watermark Icon in background — subtle & technical */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 -bottom-2 opacity-[0.045]"
                    style={{ color: card.color }}
                  >
                    <Icon size={96} strokeWidth={1.4} />
                  </div>

                  {/* Subtle top accent highlight */}
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] opacity-75"
                    style={{
                      background: `linear-gradient(90deg, transparent 0%, ${card.color} 50%, transparent 100%)`,
                    }}
                  />

                  {/* Header: Elevated Icon Squircle on Left + Status Pill Tag on Right */}
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div
                      className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl shadow-xs"
                      style={{
                        background: `linear-gradient(135deg, ${card.color}1E 0%, ${card.color}0A 100%)`,
                        border: `1px solid ${card.color}35`,
                        color: card.color,
                      }}
                    >
                      <Icon size={21} strokeWidth={2.2} />
                    </div>

                    <span
                      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] sm:text-[11px] font-bold tracking-tight shadow-2xs"
                      style={{
                        backgroundColor: `${card.color}12`,
                        color: card.color,
                        border: `1px solid ${card.color}28`,
                      }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: card.color }}
                      />
                      {card.badge}
                    </span>
                  </div>

                  {/* Body Content: Title & Description */}
                  <div className="relative z-10 mt-3">
                    <h3 className="mt-0! mb-0! text-[0.96rem]! sm:text-[1.02rem]! font-extrabold! leading-snug! tracking-tight! text-[#071B4D]!">
                      {card.title}
                    </h3>

                    <p className="mt-1.5! mb-0! text-[0.82rem]! sm:text-[0.87rem]! font-normal! leading-[1.55]! text-[#54607A]!">
                      {card.copy}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile carousel — only visible on screens < md */}
          <div className="block md:hidden">
            <DevPillarMobileCarousel />
          </div>

        </div>

        {/* Integrations card — same gap-6 upar se */}
        <div className="mt-6">
          <LandingIntegrationsEcosystem />
        </div>

      </div>
    </section>
  );
}





const landingClients = [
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

function LandingClientLogo({ name, logo, logoClassName = "max-h-[82px] max-w-[240px]" }) {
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

function LandingClientsSection() {
  return (
    <section className="vs-repeating-grid-section relative overflow-hidden border-y border-[#E8EDF6]">
      {/* Rich ambient blue lights */}
      <div className="pointer-events-none absolute left-1/2 top-[-60px] h-[350px] w-[900px] -translate-x-1/2 rounded-full bg-[#CFEAFF]/55 blur-[150px]" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-[300px] w-[450px] rounded-full bg-[#DDF3FF]/60 blur-[150px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20 py-12 sm:py-16">
        <Reveal>
          <div className="mx-auto max-w-[860px] text-center">
            <div className="flex items-center justify-center gap-4 sm:gap-6">
              <span aria-hidden="true" className="hidden sm:block h-px flex-1 bg-gradient-to-r from-transparent to-[#CBD5E1]" />
              <h2 className="mt-0! mb-0! shrink-0 text-center! text-[clamp(1.45rem,2.6vw,2.25rem)]! font-extrabold! leading-[1.2]! tracking-tight! text-[#071B4D]! max-md:whitespace-normal">
                Trusted by enterprises &amp;{" "}
                <span className="text-[#10b957]">government teams</span>
              </h2>
              <span aria-hidden="true" className="hidden sm:block h-px flex-1 bg-gradient-to-l from-transparent to-[#CBD5E1]" />
            </div>
          </div>
        </Reveal>

        {/* Auto-scrolling logo marquee — hover to pause */}
        <div className="vs-marquee-zone relative mt-12 overflow-hidden sm:mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#EAF5FE] to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#EAF5FE] to-transparent sm:w-28"
          />
          <div
            className="vs-marquee-track flex w-max items-center"
            style={{ animation: "vs-marquee-x 26s linear infinite" }}
          >
            {[...landingClients, ...landingClients].map((client, index) => (
              <div key={`${client.name}-${index}`} className="mr-16 shrink-0 sm:mr-24">
                <LandingClientLogo {...client} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LandingReviewsSection() {
  const [reviewsPaused, setReviewsPaused] = useState(false);

  return (
    <section className="bg-white pt-16 sm:pt-20 lg:pt-24 pb-6 sm:pb-8 border-t border-slate-200/80">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20">
        {/* Centred section heading & description */}
        <Reveal>
          <div className="mx-auto max-w-[860px] text-center mb-8 sm:mb-10">
            <h2 className="mt-0! mb-0! text-center! text-[clamp(1.65rem,2.8vw,2.35rem)]! font-extrabold! leading-[1.18]! tracking-tight! text-[#071B4D]! max-md:whitespace-normal">
              Every quote is from a team running{" "}
              <span className="text-[#10b957]">production traffic</span>
            </h2>
            <p className="mx-auto! mt-3! mb-0! max-w-[760px]! text-center! text-[0.95rem]! sm:text-[1.05rem]! font-normal! leading-[1.65]! text-[#5B667A]!">
              See how high-growth businesses and enterprise teams rely on Vertex Suite to scale customer conversations, streamline automated workflows, and deliver measurable business impact.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.35fr)] lg:gap-10">
          {/* LEFT — rating summary card, same height as the right columns */}
          <Reveal direction="left" className="h-full w-full max-w-full min-w-0 max-md:!transform-none">
            <div className="relative flex h-[440px] w-full max-w-full min-w-0 flex-col overflow-hidden rounded-[16px] border border-[#E2E8F3] bg-gradient-to-br from-white to-[#F8FBFF] p-5 shadow-[0_16px_42px_rgba(7,27,77,0.06)] sm:h-[520px] sm:p-6 lg:h-[590px]">
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 hidden min-[521px]:block">
                {landingRatingThumbBubbles.map((bubble, index) => (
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

              <div className="relative flex shrink-0 flex-wrap items-center gap-3 sm:gap-4">
                <span className="block text-[2.75rem] font-extrabold leading-none tracking-tight text-[#071B4D] sm:text-[3.25rem]">
                  {landingRatingSummary.average}
                </span>
                <span>
                  <LandingStars count={5} size={17} />
                  <span className="mt-1.5 block text-[0.84rem] font-medium text-[#8494AD]">
                    {landingRatingSummary.basedOn}
                  </span>
                </span>
                <span className="static mt-1 flex h-10 w-10 items-center justify-center rounded-full bg-[#D9F8E5] text-[#10b957] shadow-[inset_0_0_0_1px_rgba(16,185,87,0.22)] min-[521px]:hidden">
                  <ThumbsUp size={23} strokeWidth={2.6} />
                </span>
              </div>

              <div className="my-4 h-px w-full shrink-0 bg-[#E5EAF3] sm:my-5" />

              <div className="flex flex-1 flex-col justify-between gap-5 sm:gap-8">
                {landingRatingCategories.map(({ label, score, icon: Icon }) => (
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
          </Reveal>

          {/* RIGHT — dual auto-scroll columns */}
          <div
            className={`vs-marquee-zone relative min-w-0 ${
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
            {/* Fade masks */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:hidden" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white/90 to-transparent sm:hidden" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 hidden h-10 bg-gradient-to-b from-white to-transparent sm:block" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden h-8 bg-gradient-to-t from-white/90 to-transparent sm:block" />

            <div className="grid h-[640px] grid-cols-1 grid-rows-[312px_312px] gap-4 sm:h-[520px] sm:grid-cols-2 sm:grid-rows-1 lg:h-[590px]">
              <LandingReviewTrack items={landingReviewsLeft} direction="left" duration={44} className="sm:hidden" orientation="horizontal" paused={reviewsPaused} />
              <LandingReviewTrack items={landingReviewsRight} direction="right" duration={52} className="sm:hidden" orientation="horizontal" paletteOffset={5} paused={reviewsPaused} />
              <LandingReviewTrack items={landingReviewsLeft} direction="up" duration={44} className="hidden sm:block" paused={reviewsPaused} />
              <LandingReviewTrack items={landingReviewsRight} direction="down" duration={52} className="hidden sm:block pt-10" paletteOffset={5} paused={reviewsPaused} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const landingContactStats = [
  { icon: FaPaperPlane, value: "100M+", label: "Messages Delivered" },
  { icon: FaShieldAlt, value: "99.9%", label: "Platform Uptime" },
  { icon: FaUsers, value: "500+", label: "Businesses Trust Us" },
  { icon: FaHeadset, value: "24×7", label: "Priority Support" },
];

function LandingStatsSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20 pt-0 pb-16 sm:pb-20 lg:pb-24">
        <div
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
          aria-label="Vertex Suite platform statistics"
        >
          {landingContactStats.map(({ icon: Icon, value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center gap-2.5 rounded-[16px] border border-[#BDEFD0] bg-white px-3 py-4 text-center shadow-[0_10px_28px_rgba(15,23,42,0.04)] sm:flex-row sm:items-center sm:justify-center sm:gap-3.5 sm:px-4 sm:py-[18px] sm:text-left hover:border-green-400 hover:shadow-md transition-all duration-300"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EAFBF1] text-[1.05rem] text-green-600 ring-4 ring-[#F3FCF7] sm:h-12 sm:w-12 sm:text-[1.15rem]">
                <Icon />
              </span>
              <span className="min-w-0 sm:text-left">
                <span className="block text-[1.25rem] font-extrabold leading-none tracking-tight text-[#071B4D] sm:text-left sm:text-[1.45rem]">
                  {value}
                </span>
                <span className="mt-1.5 block whitespace-nowrap text-[0.80rem] font-semibold leading-[1.35] text-[#5B667A] sm:text-left sm:text-[0.86rem]">
                  {label}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const landingScrollableBlogs = [
  {
    id: "whatsapp-api-pricing-2026",
    title: "WhatsApp API 2026 Pricing",
    excerpt: "Per-message rates, utility vs marketing breakdowns, and calculation models.",
    category: "WhatsApp",
    categoryBg: "#EAFBF1",
    categoryColor: "#0E7A46",
    imageGradient: "linear-gradient(135deg, #DCFCE7 0%, #EAFBF1 100%)",
    categoryIcon: FaWhatsapp,
    readTime: "8 min read",
    date: "12 Aug 2026",
    href: "/resources/blog",
  },
  {
    id: "cm-helpline-case-study",
    title: "State Helpline: 100K Chats/Day",
    excerpt: "Chatbot + human-agent routing architecture for peak festive season loads.",
    category: "Government",
    categoryBg: "#FFF7ED",
    categoryColor: "#C2410C",
    imageGradient: "linear-gradient(135deg, #FFEDD5 0%, #FFF7ED 100%)",
    categoryIcon: Landmark,
    readTime: "6 min read",
    date: "05 Aug 2026",
    href: "/resources/blog",
  },
  {
    id: "whatsapp-template-approval-hindi",
    title: "Template Approval Guide",
    excerpt: "7 common Meta rejection reasons and fix checklist for fast approvals.",
    category: "WhatsApp",
    categoryBg: "#EAFBF1",
    categoryColor: "#0E7A46",
    imageGradient: "linear-gradient(135deg, #D1FAE5 0%, #EAFBF1 100%)",
    categoryIcon: FaWhatsapp,
    readTime: "5 min read",
    date: "29 Jul 2026",
    href: "/resources/blog",
  },
  {
    id: "rcs-vs-sms",
    title: "RCS vs SMS Decision Matrix",
    excerpt: "Rich interactive cards vs universal SMS fallback comparison for India.",
    category: "RCS & SMS",
    categoryBg: "#F5F3FF",
    categoryColor: "#6D28D9",
    imageGradient: "linear-gradient(135deg, #EDE9FE 0%, #F5F3FF 100%)",
    categoryIcon: MdSms,
    readTime: "7 min read",
    date: "22 Jul 2026",
    href: "/resources/blog",
  },
  {
    id: "email-deliverability-guide",
    title: "Email Deliverability Checklist",
    excerpt: "SPF, DKIM, DMARC records and warm-up routine for 99.8% inbox placement.",
    category: "Email",
    categoryBg: "#FEF3C7",
    categoryColor: "#B45309",
    imageGradient: "linear-gradient(135deg, #FEF3C7 0%, #FFFBEB 100%)",
    categoryIcon: Mail,
    readTime: "10 min read",
    date: "15 Jul 2026",
    href: "/resources/blog",
  },
  {
    id: "chatbot-handoff-design",
    title: "Bot-to-Human Handoff Flow",
    excerpt: "Signals that trigger agent transfer and passing full conversation history.",
    category: "Chatbots & AI",
    categoryBg: "#CCFBF1",
    categoryColor: "#0F766E",
    imageGradient: "linear-gradient(135deg, #CCFBF1 0%, #F0FDFA 100%)",
    categoryIcon: FaRobot,
    readTime: "6 min read",
    date: "08 Jul 2026",
    href: "/resources/blog",
  },
  {
    id: "whatsapp-pay-flows-hindi",
    title: "WhatsApp Pay Collections",
    excerpt: "Automated payment reminders, 1-click UPI links, and instant ledger sync.",
    category: "Payments",
    categoryBg: "#FCE7F3",
    categoryColor: "#BE185D",
    imageGradient: "linear-gradient(135deg, #FCE7F3 0%, #FDF2F8 100%)",
    categoryIcon: MdOutlinePayments,
    readTime: "6 min read",
    date: "01 Jul 2026",
    href: "/resources/blog",
  },
  {
    id: "abandoned-cart-case-study",
    title: "D2C Cart Recovery Playbook",
    excerpt: "The 3-message sequence and dynamic discounts recovering 45% of drop-offs.",
    category: "Commerce",
    categoryColor: "#4338CA",
    categoryBg: "#EEF2FF",
    imageGradient: "linear-gradient(135deg, #E0E7FF 0%, #EEF2FF 100%)",
    categoryIcon: ShoppingBag,
    readTime: "5 min read",
    date: "20 Jun 2026",
    href: "/resources/blog",
  },
];

// function LandingBlogsSection() {
//   return (
//     <section className="bg-white py-10 sm:py-14 border-t border-[#E2E8F3]">
//       <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20">
        
//         {/* Header */}
//         <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 sm:pb-5 border-b border-[#E2E8F3]">
//           <div>
//             <h2 className="mt-0! mb-0! text-[1.25rem] sm:text-[1.45rem] font-extrabold! leading-[1.2]! tracking-tight! text-[#071B4D]!">
//               Latest from our <span className="text-[#10b957]">Blog &amp; Resources</span>
//             </h2>
//             <p className="!mb-0 mt-1 max-w-[620px] text-[0.78rem] sm:text-[0.84rem] font-normal leading-[1.5] text-[#5B667A]">
//               Engineering guides, pricing breakdowns, and real-world case studies.
//             </p>
//           </div>

//           <div className="shrink-0">
//             <Link
//               href="/resources/blog"
//               className="inline-flex items-center gap-1.5 rounded-full border border-[#BDEFD0] bg-white px-3 py-1.5 text-[0.76rem] font-bold text-[#071B4D] shadow-[0_2px_8px_rgba(15,23,42,0.04)] hover:border-green-500 hover:bg-[#EAFBF1] hover:text-green-700 transition-all duration-200"
//             >
//               <span>View All Articles</span>
//               <ArrowUpRight size={13} strokeWidth={2.4} className="text-green-600" />
//             </Link>
//           </div>
//         </div>

//         {/* Compact Horizontal Scrollable List */}
//         <div className="mt-4 sm:mt-5 flex gap-3 sm:gap-3.5 overflow-x-auto scrollbar-hide snap-x snap-mandatory scroll-smooth pb-2.5 pt-0.5">
//           {landingScrollableBlogs.map((post) => {
//             const Icon = post.categoryIcon;
//             return (
//               <Link
//                 key={post.id}
//                 href={post.href}
//                 className="group relative flex flex-col justify-between w-[220px] sm:w-[240px] md:w-[255px] shrink-0 snap-start rounded-[14px] border border-[#E2E8F3] bg-white overflow-hidden shadow-[0_3px_12px_rgba(15,23,42,0.03)] hover:border-green-500/40 hover:shadow-[0_8px_20px_rgba(16,185,87,0.1)] transition-all duration-300 hover:-translate-y-0.5"
//               >
//                 {/* Visual Cover Header */}
//                 <div
//                   className="relative h-[90px] sm:h-[96px] w-full p-2.5 flex flex-col justify-between overflow-hidden"
//                   style={{ background: post.imageGradient }}
//                 >
//                   <div className="flex items-center justify-between gap-1">
//                     <span
//                       className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.04em] shadow-2xs backdrop-blur-md"
//                       style={{
//                         backgroundColor: "#FFFFFF",
//                         color: post.categoryColor,
//                       }}
//                     >
//                       <Icon className="h-2.5 w-2.5" />
//                       {post.category}
//                     </span>

//                     {/* Read Time Tag */}
//                     <span className="inline-flex items-center gap-1 rounded-full bg-black/60 px-1.5 py-0.5 text-[0.58rem] font-medium text-white backdrop-blur-md">
//                       <Clock3 size={9} strokeWidth={2.2} />
//                       {post.readTime}
//                     </span>
//                   </div>

//                   {/* Decorative background icon */}
//                   <div className="pointer-events-none absolute -right-2 -bottom-2 opacity-15 text-slate-900">
//                     <Icon className="h-14 w-14" />
//                   </div>
//                 </div>

//                 {/* Content */}
//                 <div className="p-3 flex flex-col justify-between flex-1">
//                   <div>
//                     <span className="text-[0.64rem] font-medium text-[#8494AD]">
//                       {post.date}
//                     </span>

//                     <h3 className="mt-0.5 text-[0.76rem] sm:text-[0.80rem] font-bold leading-[1.3] tracking-tight text-[#071B4D] group-hover:text-green-600 transition-colors line-clamp-1">
//                       {post.title}
//                     </h3>

//                     <p className="mt-1 text-[0.70rem] sm:text-[0.72rem] font-normal leading-[1.4] text-[#5B667A] line-clamp-2">
//                       {post.excerpt}
//                     </p>
//                   </div>

//                   {/* Bottom Action */}
//                   <div className="mt-2.5 pt-2 border-t border-[#EDF1F8] flex items-center justify-between text-[0.70rem]">
//                     <span className="font-medium text-[#8494AD]">Vertex Team</span>
//                     <span className="inline-flex items-center gap-0.5 font-bold text-green-600 group-hover:translate-x-0.5 transition-transform">
//                       <span>Read</span>
//                       <ArrowRight size={10} strokeWidth={2.4} />
//                     </span>
//                   </div>
//                 </div>
//               </Link>
//             );
//           })}
//         </div>

//       </div>
//     </section>
//   );
// }

function LandingBlogsSection() {
  const scrollerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const syncArrows = () => {
    const node = scrollerRef.current;
    if (!node) return;
    setCanScrollLeft(node.scrollLeft > 8);
    setCanScrollRight(
      node.scrollLeft + node.clientWidth < node.scrollWidth - 8,
    );
  };

  useEffect(() => {
    syncArrows();
    const node = scrollerRef.current;
    if (!node) return undefined;

    const observer = new ResizeObserver(syncArrows);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const scrollByCard = (direction) => {
    const node = scrollerRef.current;
    if (!node) return;
    const card = node.querySelector("[data-blog-card]");
    const step = card ? card.offsetWidth + 16 : node.clientWidth * 0.8;
    node.scrollBy({ left: step * direction, behavior: "smooth" });
  };

  const arrowClass =
    "absolute top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E2E8F3] bg-white text-[#071B4D] shadow-[0_6px_20px_rgba(15,23,42,0.12)] transition-all duration-200 hover:border-green-500 hover:bg-[#EAFBF1] hover:text-green-700 disabled:pointer-events-none disabled:opacity-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 sm:flex";

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 border-t border-[#E2E8F3]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20">
        {/* Centred header */}
        <Reveal>
          <div className="mx-auto max-w-[860px] text-center">
            <h2 className="mt-0! mb-0! text-center! text-[clamp(1.65rem,2.8vw,2.35rem)]! font-extrabold! leading-[1.18]! tracking-tight! text-[#071B4D]!">
              Latest from our{" "}
              <span className="text-[#10b957]">Blog &amp; Resources</span>
            </h2>

            <p className="mx-auto! mt-3! mb-0! max-w-[760px]! text-center! text-[0.95rem]! sm:text-[1.05rem]! font-normal! leading-[1.65]! text-[#5B667A]!">
              Engineering guides, pricing insights, implementation resources, and real-world case studies to help you build and scale customer communications.
            </p>

            <Link
              href="/resources/blog"
              className="mt-6 inline-flex w-[210px] sm:w-[225px] cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-gradient-to-r from-[#0B5FC6] to-[#0A4F9E] py-3 text-[14px] font-bold text-white no-underline! shadow-[0_10px_28px_rgba(11,95,198,0.3)] transition-all hover:-translate-y-0.5"
            >
              <span>View all articles</span>
              <ArrowRight size={15} strokeWidth={2.4} />
            </Link>
          </div>
        </Reveal>

        {/* Scroller — arrows vertically centred on the card row */}
        <div className="relative mt-9 sm:mt-11">
          <button
            type="button"
            aria-label="Previous articles"
            onClick={() => scrollByCard(-1)}
            disabled={!canScrollLeft}
            className={`${arrowClass} left-0 -translate-x-1/2`}
          >
            <ChevronLeft size={19} strokeWidth={2.4} />
          </button>

          <button
            type="button"
            aria-label="Next articles"
            onClick={() => scrollByCard(1)}
            disabled={!canScrollRight}
            className={`${arrowClass} right-0 translate-x-1/2`}
          >
            <ChevronRight size={19} strokeWidth={2.4} />
          </button>

          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent transition-opacity duration-300 ${
              canScrollLeft ? "opacity-100" : "opacity-0"
            }`}
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent transition-opacity duration-300 ${
              canScrollRight ? "opacity-100" : "opacity-0"
            }`}
          />

          <div
            ref={scrollerRef}
            onScroll={syncArrows}
            className="scrollbar-hide flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-3 pt-1"
          >
            {landingScrollableBlogs.map((post) => {
              const Icon = post.categoryIcon;

              return (
                <Link
                  key={post.id}
                  href={post.href}
                  data-blog-card
                  className="group relative flex w-[268px] shrink-0 snap-start flex-col overflow-hidden rounded-[16px] border border-[#E2E8F3] bg-white no-underline! shadow-[0_3px_12px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-green-500/40 hover:shadow-[0_12px_28px_rgba(16,185,87,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 sm:w-[288px]"
                >
                  {/* Cover — taller, with more room for the decorative mark */}
                  <div
                    className="relative flex h-[168px] w-full flex-col justify-between overflow-hidden p-3.5 sm:h-[184px]"
                    style={{ background: post.imageGradient }}
                  >
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[0.72rem] sm:text-[0.75rem] font-bold uppercase tracking-[0.04em] shadow-2xs"
                        style={{ color: post.categoryColor }}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {post.category}
                      </span>

                      <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[0.72rem] sm:text-[0.75rem] font-semibold text-[#46536B] backdrop-blur-md">
                        <Clock3 size={11} strokeWidth={2.2} />
                        {post.readTime}
                      </span>
                    </div>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-5 -right-5 text-slate-900 opacity-[0.13] transition-transform duration-500 group-hover:scale-110"
                    >
                      <Icon className="h-28 w-28" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-4">
                    <span className="inline-flex items-center gap-1.5 text-[0.76rem] sm:text-[0.80rem] font-medium text-[#8494AD]">
                      <CalendarDays size={12} strokeWidth={2.2} />
                      {post.date}
                    </span>

                    <h3 className="mt-1.5! mb-0! line-clamp-2 min-h-[2.7em] text-[0.98rem]! sm:text-[1.04rem]! font-bold! leading-[1.38]! tracking-tight! text-[#071B4D]! transition-colors group-hover:text-green-600!">
                      {post.title}
                    </h3>

                    <p className="mt-2! mb-0! line-clamp-2 text-[0.84rem]! sm:text-[0.88rem]! font-normal! leading-[1.55]! text-[#5B667A]!">
                      {post.excerpt}
                    </p>

                    <div className="mt-auto flex items-center justify-between border-t border-[#EDF1F8] pt-3 text-[0.80rem] sm:text-[0.84rem]">
                      <span className="font-medium text-[#8494AD]">Vertex Team</span>
                      <span className="inline-flex items-center gap-1 font-bold text-green-600 transition-transform duration-300 group-hover:translate-x-0.5">
                        <span>Read</span>
                        <ArrowRight size={13} strokeWidth={2.4} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const landingFaqs = [
  {
    q: "Do I need approval to start using the WhatsApp Business API?",
    a: "Yes. Meta requires business verification and template approvals. Vertex Suite handles the entire end-to-end BSP verification and green tick application process on your behalf.",
  },
  {
    q: "Can I broadcast promotional and marketing messages on WhatsApp?",
    a: "Yes, you can send personalized marketing campaigns, catalogs, and dynamic discounts to opted-in users using Meta-approved marketing templates with rich call-to-action buttons.",
  },
  {
    q: "How does Vertex Suite compare to standard aggregators or the WhatsApp Business App?",
    a: "Unlike the basic mobile app or bare-metal telecom APIs, Vertex Suite gives you an omnichannel platform with conversational AI bots, team collaboration inbox, multi-tier campaign automation, and direct CRM/ERP integrations.",
  },
  {
    q: "How long does onboarding and go-live take?",
    a: "With Vertex Suite's expedited onboarding, most businesses get their WhatsApp Business API numbers active and send their first verified campaigns in 24 to 48 hours.",
  },
  {
    q: "Can I connect Vertex Suite with my existing CRM, ERP, and payment gateways?",
    a: "Yes. Vertex Suite seamlessly integrates with Salesforce, HubSpot, Zoho, Shopify, WooCommerce, Tally Prime, Razorpay, Cashfree, and custom internal backends via webhook APIs.",
  },
  {
    q: "Is customer data protected and compliant with regulations?",
    a: "Absolutely. All WhatsApp conversations are end-to-end encrypted. Vertex Suite is ISO 27001, SOC 2 compliant, DPDP Act aligned, and hosted on secure enterprise-grade cloud infrastructure.",
  },
  {
    q: "Can multiple team members and agents collaborate on a single number?",
    a: "Yes. Vertex Suite provides a unified multi-agent team inbox with role-based access, skill-based auto routing, internal team notes, and live performance metrics.",
  },
  {
    q: "Is the platform equipped to handle high-volume enterprise and government loads?",
    a: "Yes. Vertex Suite powers mission-critical citizen helplines and Tier-1 enterprise broadcasts processing over 100M+ messages monthly with a 99.9% uptime SLA.",
  },
];

function LandingFaqSection() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section className="vs-repeating-grid-section faq-section-container relative overflow-hidden py-16 sm:py-20 lg:py-24 border-t border-slate-200/80">
      {/* Rich ambient blue lights matching first section */}
      <div className="pointer-events-none absolute left-1/2 top-[-100px] h-[500px] w-[920px] -translate-x-1/2 rounded-full bg-[#CFEAFF]/60 blur-[160px]" />
      <div className="pointer-events-none absolute bottom-[-100px] left-[4%] h-[450px] w-[560px] rounded-full bg-[#DDF3FF]/70 blur-[160px]" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-[400px] w-[450px] rounded-full bg-[#CFEAFF]/50 blur-[150px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20">
        
        {/* Heading */}
        <div className="mx-auto mb-10 sm:mb-14 max-w-[860px] text-center">
          <Reveal>
            <h2 className="mt-0! mb-0! text-center! text-[clamp(1.65rem,2.8vw,2.35rem)]! font-extrabold! leading-[1.18]! tracking-tight! text-[#071B4D]!">
              Frequently Asked <span className="text-[#10b957]">Questions</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mx-auto! mt-3.5! mb-0! max-w-[760px]! text-center! text-[0.95rem]! sm:text-[1.05rem]! font-normal! leading-[1.65]! text-[#5B667A]!">
              Everything you need to know about Vertex Suite, omnichannel messaging, integrations, and enterprise onboarding. Find quick answers to common platform and technical questions below.
            </p>
          </Reveal>
        </div>

        {/* FAQ Accordion */}
        <div className="mx-auto flex w-full max-w-[1100px] flex-col gap-2.5">
          {landingFaqs.map((item, index) => {
            const isOpen = activeFaq === index;

            const cardContent = (
              <div
                className={`faq-card-item group relative overflow-hidden rounded-[16px] border transition-all duration-200 ${
                  isOpen
                    ? "bg-white shadow-[0_14px_38px_rgba(15,23,42,0.06)] border-[#10b957]"
                    : "bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white hover:border-slate-300 hover:shadow-xs"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(isOpen ? null : index)}
                  className="relative z-10 flex w-full items-center justify-between gap-5 px-6 py-4 sm:px-8 sm:py-5 text-left cursor-pointer"
                >
                  <span className="flex-1 text-left text-[0.98rem] sm:text-[1.05rem] font-bold text-[#071B4D]">
                    {item.q}
                  </span>

                  <span
                    className={`faq-circle-btn flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                      isOpen
                        ? "bg-[#10b957] text-white border-[#10b957] shadow-xs"
                        : "bg-white text-[#071B4D] border-slate-200 shadow-xs"
                    }`}
                  >
                    {isOpen ? <X size={17} strokeWidth={2.4} /> : <Plus size={17} strokeWidth={2.4} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="relative z-10 px-6 pb-5 sm:px-8 sm:pb-6">
                    <p className="!mb-0 max-w-[960px] text-left text-[0.92rem] sm:text-[0.98rem] leading-[1.65] text-[#5B667A]">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            );

            if (isMobile) {
              return <div key={index}>{cardContent}</div>;
            }

            return (
              <Reveal
                key={index}
                direction="center"
                strength={0.6}
                delay={index * 0.05}
                duration={0.45}
                amount={0.2}
              >
                {cardContent}
              </Reveal>
            );
          })}
        </div>

      </div>

      <style>
        {`
          /* FAQ toggle button: on hover (desktop) & active/tap (mobile), circular button turns green with white plus */
          .faq-card-item:hover .faq-circle-btn,
          .faq-card-item:active .faq-circle-btn,
          .faq-circle-btn:hover {
            background-color: #10b957 !important;
            color: #ffffff !important;
            border-color: #10b957 !important;
            box-shadow: 0 4px 14px rgba(16, 185, 87, 0.28) !important;
          }

          .faq-card-item:hover .faq-circle-btn svg,
          .faq-card-item:active .faq-circle-btn svg,
          .faq-circle-btn:hover svg {
            color: #ffffff !important;
            stroke: #ffffff !important;
          }

          @media (max-width: 767px) {
            .faq-section-container [style*="opacity"],
            .faq-section-container [style*="transform"] {
              opacity: 1 !important;
              transform: none !important;
              transition: none !important;
            }
          }
        `}
      </style>
    </section>
  );
}

export default function LandingPage() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#071B4D]">
        <style>{ABOUT_CSS}</style>
        <PlatformSection />
        <BusinessNeedsSection />
        <LandingReviewsSection />
        <LandingStatsSection />
        <LandingClientsSection />
        <LandingDeveloperIntegrationsSection />
        <LandingFaqSection />
        <LandingBlogsSection />

        <style jsx global>{`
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

          @keyframes heroContentAnimation {
            from {
              opacity: 0;
              transform: translateY(24px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes heroEyebrowAnimation {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }

            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes heroProgressAnimation {
            from {
              width: 0%;
            }

            to {
              width: 100%;
            }
          }

          .hero-content-animation {
            animation: heroContentAnimation 0.7s
              cubic-bezier(0.22, 1, 0.36, 1);
          }

          .hero-eyebrow-animation {
            animation: heroEyebrowAnimation 0.55s
              cubic-bezier(0.22, 1, 0.36, 1);
          }

          .hero-progress {
            animation: heroProgressAnimation 3s linear forwards;
          }

          .certificate-card-title {
            display: -webkit-box;
            overflow: hidden;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            color: #12294f !important;
            font-size: 15px !important;
            font-weight: 800 !important;
            line-height: 1.25 !important;
            letter-spacing: 0 !important;
            margin: 0 !important;
          }

          .certificate-card-text {
            display: -webkit-box;
            overflow: hidden;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            color: #5b6880 !important;
            font-size: 14px !important;
            font-weight: 500 !important;
            line-height: 1.35 !important;
            letter-spacing: 0 !important;
            margin-top: 4px !important;
          }

          .certificate-badge-title {
            font-size: 13px !important;
            line-height: 1 !important;
            letter-spacing: 0 !important;
            margin: 0 !important;
          }

          .certificate-badge-code {
            font-size: 6px !important;
            line-height: 1.1 !important;
            letter-spacing: 0 !important;
            margin-top: 4px !important;
          }

          .scrollbar-hide {
            scrollbar-width: none;
          }

          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }

          @keyframes certificateMoveLeft {
            from {
              transform: translateX(0);
            }

            to {
              transform: translateX(-33.333%);
            }
          }

          @keyframes certificateMoveRight {
            from {
              transform: translateX(-33.333%);
            }

            to {
              transform: translateX(0);
            }
          }

          .certificate-track-left {
            animation: certificateMoveLeft 18s linear infinite !important;
          }

          .certificate-track-right {
            animation: certificateMoveRight 18s linear infinite !important;
          }

          .certificate-edge-fade {
            pointer-events: none;
            position: absolute;
            top: -10px;
            bottom: -10px;
            z-index: 20;
            width: clamp(45px, 4.5vw, 95px);
          }

          .certificate-edge-left {
            left: 0;
            background: linear-gradient(
              90deg,
              #ffffff 0%,
              rgba(255, 255, 255, 0.6) 45%,
              rgba(255, 255, 255, 0) 100%
            );
          }

          .certificate-edge-right {
            right: 0;
            background: linear-gradient(
              270deg,
              #ffffff 0%,
              rgba(255, 255, 255, 0.6) 45%,
              rgba(255, 255, 255, 0) 100%
            );
          }

          @media (max-width: 640px) {
            .certificate-track-left,
            .certificate-track-right {
              animation-duration: 25s;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .hero-content-animation,
            .hero-eyebrow-animation,
            .hero-progress,
            .certificate-track-left,
            .certificate-track-right {
              animation: none;
            }
          }
        `}</style>
      </main>
  );
}








