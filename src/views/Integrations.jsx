"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Boxes,
  Users,
  ShoppingBag,
  CircleDollarSign,
  Building2,
  Zap,
  Headset,
  Terminal,
  Search,
  X,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Workflow,
  ShieldCheck,
  Cpu,
  Plug,
  Sparkles,
  ChevronDown,
  ExternalLink,
  Code2,
} from "lucide-react";
import Reveal from "../components/Reveal";

export const INTEGRATION_CATEGORIES = [
  { id: "all", label: "All Integrations", icon: Boxes, count: 42 },
  { id: "crm", label: "CRM & Sales", icon: Users, count: 6 },
  { id: "ecommerce", label: "E-Commerce", icon: ShoppingBag, count: 6 },
  { id: "payments", label: "Payment Gateways", icon: CircleDollarSign, count: 6 },
  { id: "erp", label: "ERP & Finance", icon: Building2, count: 5 },
  { id: "marketing", label: "Marketing & Automation", icon: Zap, count: 5 },
  { id: "support", label: "Customer Support", icon: Headset, count: 4 },
  { id: "developer", label: "Developer & Streams", icon: Terminal, count: 4 },
];

export const INTEGRATIONS_DATA = [
  // E-Commerce
  {
    id: "shopify",
    name: "Shopify",
    category: "ecommerce",
    categoryLabel: "E-Commerce",
    type: "1-Click Native",
    color: "#96BF48",
    bgLight: "#F3F9E9",
    description: "Sync abandoned carts, order status, automated COD confirmations, and WhatsApp shipping tracking.",
    popular: true,
  },
  {
    id: "woocommerce",
    name: "WooCommerce",
    category: "ecommerce",
    categoryLabel: "E-Commerce",
    type: "1-Click Plugin",
    color: "#7F54B3",
    bgLight: "#F6F1FD",
    description: "Direct WordPress plugin integration for real-time checkout alerts, order notifications, and invoices.",
    popular: true,
  },
  {
    id: "magento",
    name: "Magento / Adobe",
    category: "ecommerce",
    categoryLabel: "E-Commerce",
    type: "Enterprise Connector",
    color: "#EE672F",
    bgLight: "#FEF2EC",
    description: "Enterprise scale multi-store order dispatch, replenishment alerts, and customer re-engagement.",
  },
  {
    id: "bigcommerce",
    name: "BigCommerce",
    category: "ecommerce",
    categoryLabel: "E-Commerce",
    type: "Native App",
    color: "#121118",
    bgLight: "#F4F4F6",
    description: "Automate conversational shopping, payment confirmations, and customer loyalty rewards in chat.",
  },
  {
    id: "amazon",
    name: "Amazon Seller",
    category: "ecommerce",
    categoryLabel: "E-Commerce",
    type: "Webhook Sync",
    color: "#FF9900",
    bgLight: "#FFF7EB",
    description: "Connect FBA and Merchant fulfilled orders to notify buyers of milestone dispatch updates.",
  },
  {
    id: "prestashop",
    name: "PrestaShop",
    category: "ecommerce",
    categoryLabel: "E-Commerce",
    type: "Native Module",
    color: "#DF0067",
    bgLight: "#FDF0F6",
    description: "Instant transactional SMS and WhatsApp notifications for store sales and inventory restocks.",
  },

  // CRM & Sales
  {
    id: "salesforce",
    name: "Salesforce CRM",
    category: "crm",
    categoryLabel: "CRM & Sales",
    type: "AppExchange Verified",
    color: "#00A1E0",
    bgLight: "#EBF8FD",
    description: "Trigger automated conversational journeys and log full chat history directly inside Salesforce Lead objects.",
    popular: true,
  },
  {
    id: "hubspot",
    name: "HubSpot",
    category: "crm",
    categoryLabel: "CRM & Sales",
    type: "HubSpot App Partner",
    color: "#FF7A59",
    bgLight: "#FFF2EE",
    description: "2-way timeline sync, automated WhatsApp workflow triggers, and lead qualification bot handoff.",
    popular: true,
  },
  {
    id: "zohocrm",
    name: "Zoho CRM",
    category: "crm",
    categoryLabel: "CRM & Sales",
    type: "Native Extension",
    color: "#E42528",
    bgLight: "#FDEAEB",
    description: "Send WhatsApp broadcasts from Zoho CRM views, update deal stages, and assign inbound leads.",
    popular: true,
  },
  {
    id: "leadsquared",
    name: "LeadSquared",
    category: "crm",
    categoryLabel: "CRM & Sales",
    type: "Enterprise Bridge",
    color: "#FF5C35",
    bgLight: "#FFF0EC",
    description: "High-velocity sales lead distribution, automated agent calling, and dynamic WhatsApp templates.",
  },
  {
    id: "freshsales",
    name: "Freshsales",
    category: "crm",
    categoryLabel: "CRM & Sales",
    type: "Freshworks App",
    color: "#F37023",
    bgLight: "#FEF3EB",
    description: "Engage website prospects via WhatsApp and sync contacts with automated deal pipeline tracking.",
  },
  {
    id: "pipedrive",
    name: "Pipedrive",
    category: "crm",
    categoryLabel: "CRM & Sales",
    type: "Marketplace App",
    color: "#26292C",
    bgLight: "#F2F3F4",
    description: "Automate deal progress messages and schedule client follow-up reminders over WhatsApp & SMS.",
  },

  // Payment Gateways
  {
    id: "razorpay",
    name: "Razorpay",
    category: "payments",
    categoryLabel: "Payments",
    type: "1-Click Direct",
    color: "#0C2340",
    bgLight: "#EBF1F7",
    description: "Generate instant UPI payment links, send automated WhatsApp receipts, and verify payment webhooks.",
    popular: true,
  },
  {
    id: "stripe",
    name: "Stripe",
    category: "payments",
    categoryLabel: "Payments",
    type: "Official Partner",
    color: "#635BFF",
    bgLight: "#F1F0FF",
    description: "Global credit card & local payment links inside chat with automated subscription renewal reminders.",
    popular: true,
  },
  {
    id: "payu",
    name: "PayU",
    category: "payments",
    categoryLabel: "Payments",
    type: "Native Gateway",
    color: "#8BC34A",
    bgLight: "#F4F9EC",
    description: "Enterprise checkout links with split settlements and real-time transaction reconciliation.",
  },
  {
    id: "cashfree",
    name: "Cashfree Payments",
    category: "payments",
    categoryLabel: "Payments",
    type: "Webhook API",
    color: "#6C2BD9",
    bgLight: "#F4EDFC",
    description: "Auto-dispatch refund status alerts, cash-on-delivery verification, and payout notifications.",
  },
  {
    id: "paypal",
    name: "PayPal",
    category: "payments",
    categoryLabel: "Payments",
    type: "Global Checkout",
    color: "#003087",
    bgLight: "#EBF2FB",
    description: "Cross-border payment link generation and automated currency-converted digital invoices.",
  },
  {
    id: "paytm",
    name: "Paytm Business",
    category: "payments",
    categoryLabel: "Payments",
    type: "Direct UPI",
    color: "#00BAF2",
    bgLight: "#EBF9FE",
    description: "Dynamic QR code generation and instant soundbox payment confirmation alerts in chat.",
  },

  // ERP & Finance
  {
    id: "sap",
    name: "SAP S/4HANA",
    category: "erp",
    categoryLabel: "ERP & Finance",
    type: "SAP Certified",
    color: "#008FD3",
    bgLight: "#EBF6FB",
    description: "Trigger real-time vendor PO alerts, customer invoice dispatches, and supply chain telemetry.",
    popular: true,
  },
  {
    id: "oracle",
    name: "Oracle NetSuite",
    category: "erp",
    categoryLabel: "ERP & Finance",
    type: "SuiteCloud Partner",
    color: "#C74634",
    bgLight: "#FAEDEB",
    description: "Automate billing sequences, payment reminders, and dispatch status directly from NetSuite workflows.",
  },
  {
    id: "tally",
    name: "Tally Prime",
    category: "erp",
    categoryLabel: "ERP & Finance",
    type: "Tally Connector",
    color: "#1F4E79",
    bgLight: "#EDF3F8",
    description: "1-Click automated GST invoice PDF dispatch, ledger outstanding reminders, and payment links.",
    popular: true,
  },
  {
    id: "zohobooks",
    name: "Zoho Books",
    category: "erp",
    categoryLabel: "ERP & Finance",
    type: "Native Sync",
    color: "#0078BD",
    bgLight: "#EBF5FA",
    description: "Auto-send estimate approvals, tax invoices, and overdue payment notifications over WhatsApp.",
  },
  {
    id: "odoo",
    name: "Odoo ERP",
    category: "erp",
    categoryLabel: "ERP & Finance",
    type: "Odoo App",
    color: "#714B67",
    bgLight: "#F5EFF3",
    description: "Connect sales, inventory, and point-of-sale modules with instant customer communication bots.",
  },

  // Marketing & Automation
  {
    id: "metaads",
    name: "Meta Ads (CTWA)",
    category: "marketing",
    categoryLabel: "Marketing",
    type: "Meta BSP Direct",
    color: "#0081FB",
    bgLight: "#EBF5FE",
    description: "0-latency Click-to-WhatsApp ad onboarding with automatic campaign UTM attribution tracking.",
    popular: true,
  },
  {
    id: "zapier",
    name: "Zapier",
    category: "marketing",
    categoryLabel: "Automation",
    type: "Official Zapier App",
    color: "#FF4A00",
    bgLight: "#FFF0EB",
    description: "Connect Vertex Suite to 6,000+ web applications without writing a single line of code.",
    popular: true,
  },
  {
    id: "make",
    name: "Make.com",
    category: "marketing",
    categoryLabel: "Automation",
    type: "Verified Partner App",
    color: "#6D28D9",
    bgLight: "#F3EDFA",
    description: "Design visual multi-step data routing and webhook transformation pipelines in minutes.",
  },
  {
    id: "googleads",
    name: "Google Ads Leads",
    category: "marketing",
    categoryLabel: "Marketing",
    type: "Webhook Bridge",
    color: "#4285F4",
    bgLight: "#EDF4FE",
    description: "Auto-respond to Google search & display lead form extensions within 2 seconds via WhatsApp.",
  },
  {
    id: "klaviyo",
    name: "Klaviyo",
    category: "marketing",
    categoryLabel: "Marketing",
    type: "Sync App",
    color: "#111827",
    bgLight: "#F3F4F6",
    description: "Segment multi-channel audiences and trigger synchronized Email + WhatsApp drip campaigns.",
  },

  // Support & Helpdesk
  {
    id: "zendesk",
    name: "Zendesk Support",
    category: "support",
    categoryLabel: "Helpdesk",
    type: "Zendesk Marketplace",
    color: "#03363D",
    bgLight: "#EBF1F2",
    description: "Convert customer WhatsApp chats into Zendesk tickets with full thread context and agent routing.",
    popular: true,
  },
  {
    id: "freshdesk",
    name: "Freshdesk",
    category: "support",
    categoryLabel: "Helpdesk",
    type: "Freshworks Partner",
    color: "#007BFF",
    bgLight: "#EBF5FF",
    description: "Unified omnichannel ticketing with automatic agent assignment and customer satisfaction CSAT surveys.",
  },
  {
    id: "intercom",
    name: "Intercom",
    category: "support",
    categoryLabel: "Helpdesk",
    type: "Intercom App",
    color: "#1F8CEB",
    bgLight: "#EBF5FD",
    description: "Connect website messenger, inbox conversations, and WhatsApp support into a single operator desk.",
  },
  {
    id: "jira",
    name: "Jira Service Desk",
    category: "support",
    categoryLabel: "ITSM",
    type: "Atlassian Connect",
    color: "#0052CC",
    bgLight: "#EBF2FC",
    description: "Trigger incident alerts to engineering teams and allow clients to check ticket status over chat.",
  },

  // Developer & Webhooks
  {
    id: "webhooks",
    name: "Real-Time Webhooks",
    category: "developer",
    categoryLabel: "Developer",
    type: "HMAC SHA-256",
    color: "#0284C7",
    bgLight: "#EBF5FB",
    description: "Stream inbound message events, delivery reports, read receipts, and button clicks to your HTTP server.",
    popular: true,
  },
  {
    id: "restapi",
    name: "Vertex REST API v1",
    category: "developer",
    categoryLabel: "Developer",
    type: "OpenAPI 3.0",
    color: "#10B981",
    bgLight: "#ECFDF5",
    description: "Comprehensive REST endpoints for bulk broadcasts, dynamic template sends, media uploads, and AI chat.",
    popular: true,
  },
  {
    id: "kafka",
    name: "Apache Kafka Stream",
    category: "developer",
    categoryLabel: "Developer",
    type: "Event Stream",
    color: "#231F20",
    bgLight: "#F2F2F2",
    description: "High-throughput event streaming for high-frequency financial alerts and logistics telemetry.",
  },
  {
    id: "awseventbridge",
    name: "AWS EventBridge",
    category: "developer",
    categoryLabel: "Developer",
    type: "Cloud Event Bus",
    color: "#FF9900",
    bgLight: "#FFF7EB",
    description: "Serverless integration directly routing message events to AWS Lambda, SQS, and DynamoDB.",
  },
];

export const INTEGRATION_FAQS = [
  {
    q: "How fast can I connect an integration to Vertex Suite?",
    a: "Pre-built native integrations like Shopify, WooCommerce, Salesforce, and HubSpot can be connected in under 5 minutes using our 1-click authorization wizard. Field mapping and initial sync start immediately.",
  },
  {
    q: "Do I need coding skills to use pre-built integrations?",
    a: "No coding is required for any of our 40+ pre-built integrations. Our visual setup wizard allows you to authenticate, map customer data fields, and test event triggers with a user-friendly UI.",
  },
  {
    q: "Can I build custom integrations for our proprietary ERP or database?",
    a: "Yes! Vertex Suite offers comprehensive OpenAPI 3.0 REST endpoints, WebSocket listeners, HMAC-signed webhooks, and Kafka streams. Our engineering team can also build bespoke enterprise bridges upon request.",
  },
  {
    q: "Are webhooks secure and reliable?",
    a: "Every webhook event is cryptographically signed with HMAC SHA-256 signatures. Our delivery infrastructure includes an automatic 72-hour retry replay queue with exponential backoff to ensure zero lost events during server outages.",
  },
];

export default function IntegrationsView() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const filteredIntegrations = useMemo(() => {
    return INTEGRATIONS_DATA.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-slate-50/50 text-[#071B4D]">
      
      {/* -------------------------------------------------------------------- */}
      {/* HERO SECTION                                                         */}
      {/* -------------------------------------------------------------------- */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/20 to-slate-50/60 pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-slate-200/80">
        {/* Soft Background Accents */}
        <div className="pointer-events-none absolute -left-48 top-10 h-[500px] w-[500px] rounded-full bg-emerald-100/40 blur-[150px]" />
        <div className="pointer-events-none absolute -right-48 top-20 h-[500px] w-[500px] rounded-full bg-blue-100/40 blur-[150px]" />

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20">
          <div className="mx-auto max-w-[900px] text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-[#EAFBF1] px-4 py-1.5 text-[12px] sm:text-[13px] font-bold text-emerald-800 shadow-2xs">
              <Boxes size={15} className="text-[#10b957]" />
              <span>40+ Pre-Built Connectors &amp; Webhooks</span>
            </span>

            <h1 className="mt-5 text-[clamp(2.2rem,4vw,3.6rem)] font-extrabold tracking-tight text-[#071B4D] leading-[1.12]">
              Connect Your Entire Stack to{" "}
              <span className="text-[#10b957]">Vertex Suite</span>
            </h1>

            <p className="mt-4 text-[1rem] sm:text-[1.12rem] font-normal leading-[1.65] text-[#5B667A] max-w-[760px] mx-auto">
              Seamlessly bridge your CRM, e-commerce storefronts, payment gateways, and custom backend databases. Trigger WhatsApp notifications, sync leads, and automate conversational workflows in minutes.
            </p>

            {/* Quick Search Bar */}
            <div className="mt-8 mx-auto max-w-[560px] relative">
              <Search
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search integrations (e.g. Shopify, Salesforce, Razorpay, Webhooks)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-slate-300/90 bg-white py-3.5 pl-11 pr-10 text-[14px] font-medium text-[#071B4D] placeholder-slate-400 shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all focus:border-emerald-500 focus:outline-none focus:ring-4 focus:ring-emerald-500/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Popular Badges */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[12px] text-[#64748B]">
              <span className="font-semibold">Popular:</span>
              {["Shopify", "Salesforce", "Razorpay", "HubSpot", "WooCommerce", "SAP"].map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setSearchQuery(name)}
                  className="rounded-md bg-white px-2.5 py-1 font-medium border border-slate-200 hover:border-emerald-300 hover:text-emerald-700 transition-colors cursor-pointer shadow-2xs"
                >
                  {name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* -------------------------------------------------------------------- */}
      {/* INTEGRATIONS DIRECTORY SECTION                                       */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Sidebar Category Filter */}
            <div className="lg:col-span-3 flex lg:flex-col gap-1.5 overflow-x-auto scrollbar-hide pb-2 lg:pb-0 lg:sticky lg:top-28">
              <span className="hidden lg:block mb-2 text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-3.5">
                Categories
              </span>
              {INTEGRATION_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isCatActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setSearchQuery("");
                    }}
                    className={`group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[13.5px] font-bold transition-all duration-200 shrink-0 lg:w-full cursor-pointer ${
                      isCatActive
                        ? "bg-[#EAFBF1] text-emerald-800 border border-emerald-300/80 shadow-2xs"
                        : "text-[#475569] hover:bg-white hover:text-[#071B4D] border border-transparent"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon
                        size={17}
                        className={`transition-colors ${
                          isCatActive
                            ? "text-[#10b957]"
                            : "text-slate-400 group-hover:text-slate-600"
                        }`}
                      />
                      <span>{cat.label}</span>
                    </span>
                    <span
                      className={`ml-2 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        isCatActive
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-200/80 text-slate-600 group-hover:bg-slate-300"
                      }`}
                    >
                      {cat.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Side Integrations Grid */}
            <div className="lg:col-span-9">
              
              {/* Header inside results area */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <span className="text-[14px] font-semibold text-[#5B667A]">
                  Showing <span className="font-bold text-[#071B4D]">{filteredIntegrations.length}</span> integrations
                  {selectedCategory !== "all" && (
                    <span> in <strong className="text-emerald-700">{INTEGRATION_CATEGORIES.find(c => c.id === selectedCategory)?.label}</strong></span>
                  )}
                  {searchQuery && (
                    <span> matching "<strong>{searchQuery}</strong>"</span>
                  )}
                </span>

                {(selectedCategory !== "all" || searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory("all");
                      setSearchQuery("");
                    }}
                    className="text-[12.5px] font-bold text-emerald-600 hover:text-emerald-700 underline cursor-pointer"
                  >
                    Reset Filters
                  </button>
                )}
              </div>

              {filteredIntegrations.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-[28px] border border-dashed border-slate-300 bg-white p-12 text-center shadow-2xs">
                  <Boxes size={42} className="text-slate-400 mb-3" />
                  <h4 className="text-[17px] font-extrabold text-[#071B4D]">
                    No integrations found matching "{searchQuery}"
                  </h4>
                  <p className="mt-1.5 text-[13.5px] text-[#5B667A] max-w-[440px]">
                    Need a custom connector for your proprietary database or ERP? Our solutions team can build it for you.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-[13px] font-bold text-white shadow-xs hover:bg-emerald-700 transition-colors"
                  >
                    <span>Request Custom Connector</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              ) : (
                <AnimatePresence mode="popLayout">
                  <motion.div
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                  >
                    {filteredIntegrations.map((item) => (
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        key={item.id}
                        className="group relative flex flex-col justify-between rounded-[24px] border border-[#E2E8F0] bg-white p-5.5 shadow-[0_4px_16px_rgba(0,0,0,0.02)] hover:border-emerald-300 hover:shadow-[0_12px_32px_rgba(7,27,77,0.08)] transition-all duration-300"
                      >
                        <div>
                          {/* Top row: Brand Badge & Type Tag */}
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-3">
                              <span
                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-extrabold text-[15px] shadow-2xs"
                                style={{
                                  backgroundColor: item.bgLight,
                                  color: item.color,
                                  border: `1px solid ${item.color}25`,
                                }}
                              >
                                {item.name.slice(0, 2).toUpperCase()}
                              </span>
                              <div>
                                <h4 className="text-[15.5px] font-extrabold text-[#071B4D] group-hover:text-emerald-600 transition-colors">
                                  {item.name}
                                </h4>
                                <span className="text-[11.5px] font-semibold text-[#64748B]">
                                  {item.categoryLabel}
                                </span>
                              </div>
                            </div>

                            <span
                              className="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide whitespace-nowrap"
                              style={{
                                backgroundColor: item.bgLight,
                                color: item.color,
                              }}
                            >
                              {item.type}
                            </span>
                          </div>

                          {/* Description */}
                          <p className="mt-3.5 text-[13px] font-normal leading-[1.55] text-[#5B667A]">
                            {item.description}
                          </p>
                        </div>

                        {/* Bottom Connect Action */}
                        <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[12px]">
                          <span className="font-semibold text-emerald-600 flex items-center gap-1.5">
                            <CheckCircle2 size={13} className="text-[#10b957]" />
                            <span>Instant Sync</span>
                          </span>
                          <Link
                            href="/contact"
                            className="inline-flex items-center gap-1 font-bold text-slate-700 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all cursor-pointer"
                          >
                            <span>Connect</span>
                            <ArrowUpRight size={13} strokeWidth={2.4} />
                          </Link>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              )}
            </div>

          </div>
        </div>
      </section>


      {/* -------------------------------------------------------------------- */}
      {/* 3-STEP INTEGRATION PROCESS ARCHITECTURE                              */}
      {/* -------------------------------------------------------------------- */}
      <section className="bg-white py-16 sm:py-20 border-y border-slate-200/80">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20">
          <div className="mx-auto max-w-[800px] text-center">
            <span className="text-[12px] font-extrabold uppercase tracking-wider text-[#10b957]">
              Zero Friction Integration
            </span>
            <h2 className="mt-2 text-[clamp(1.75rem,2.8vw,2.4rem)] font-extrabold tracking-tight text-[#071B4D]">
              How Integrations Work in 3 Steps
            </h2>
            <p className="mt-2.5 text-[14.5px] text-[#5B667A]">
              Connect your applications with zero custom code or complex infrastructure setup.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Choose Connector",
                desc: "Select from 40+ pre-built native apps for Shopify, Salesforce, Razorpay, or standard HMAC webhooks.",
                icon: Plug,
              },
              {
                step: "02",
                title: "Authenticate & Map Events",
                desc: "Authorize with 1-click OAuth and map customer attributes, orders, payments, and ticket events with a visual builder.",
                icon: Workflow,
              },
              {
                step: "03",
                title: "Automate & Scale",
                desc: "Trigger high-converting WhatsApp templates, conversational AI bots, and real-time alerts automatically on every event.",
                icon: Zap,
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.step}
                  className="rounded-[26px] border border-slate-200 bg-white p-7 shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAFBF1] text-emerald-600">
                      <Icon size={24} />
                    </span>
                    <span className="font-mono text-[22px] font-extrabold text-slate-300">
                      {card.step}
                    </span>
                  </div>

                  <h3 className="mt-5 text-[18px] font-extrabold text-[#071B4D]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] font-normal leading-[1.6] text-[#5B667A]">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* -------------------------------------------------------------------- */}
      {/* DEVELOPER CUSTOM CONNECTORS BANNER                                   */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20">
          <div className="rounded-[30px] bg-gradient-to-r from-[#071B4D] via-[#0A266E] to-[#0D369B] p-8 sm:p-12 text-white shadow-[0_20px_50px_rgba(7,27,77,0.18)] flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3.5 py-1 text-[11.5px] font-bold text-emerald-300 backdrop-blur-md">
                <Code2 size={14} />
                <span>OpenAPI 3.0 &amp; Custom Microservices</span>
              </div>
              <h3 className="mt-3 text-[22px] sm:text-[28px] font-extrabold leading-snug text-white">
                Need a bespoke connector for your proprietary database?
              </h3>
              <p className="mt-2 text-[14px] sm:text-[15px] text-slate-300 max-w-[680px] leading-relaxed">
                Our solutions engineering team builds dedicated webhook listeners, Kafka streams, and secure on-premise bridges with enterprise SLAs and encryption.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-[13.5px] font-bold text-white shadow-lg hover:bg-emerald-400 transition-all cursor-pointer"
              >
                <span>Request Custom Integration</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/developers/messaging"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-[13.5px] font-bold text-white hover:bg-white/20 transition-all cursor-pointer"
              >
                <span>Read Developer Docs</span>
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* -------------------------------------------------------------------- */}
      {/* INTEGRATION FAQS                                                     */}
      {/* -------------------------------------------------------------------- */}
      <section className="py-12 sm:py-16 border-t border-slate-200/80">
        <div className="mx-auto max-w-[900px] px-4 sm:px-8">
          <div className="text-center">
            <span className="text-[12px] font-extrabold uppercase tracking-wider text-[#10b957]">
              Frequently Asked Questions
            </span>
            <h2 className="mt-1 text-[clamp(1.6rem,2.5vw,2.2rem)] font-extrabold tracking-tight text-[#071B4D]">
              Integrations &amp; Connectors FAQ
            </h2>
          </div>

          <div className="mt-8 space-y-3.5">
            {INTEGRATION_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-[20px] border border-slate-200 bg-white overflow-hidden transition-all duration-200 hover:border-emerald-200 shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold text-[#071B4D] cursor-pointer"
                  >
                    <span className="text-[15px] sm:text-[16px]">{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`text-slate-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-emerald-600" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="px-5 pb-5 text-[13.5px] leading-[1.65] text-[#5B667A] border-t border-slate-100 pt-3">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

export { IntegrationsView as Integrations };
