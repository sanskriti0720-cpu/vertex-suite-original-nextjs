"use client";

import { sitePath } from "../../utils/sitePath.js";
import React, { useEffect, useState } from "react";
import Link from "../../components/AppLink";
import { ArrowRight, BarChart3, CalendarDays, Check, CheckCheck, ChevronLeft, ChevronRight, Gift, Globe2, Lock, Minus, Pause, Play, Plus, Signal, Smartphone, Target, Wifi, X, Zap } from "lucide-react";
import "./sms.css";

function SmsPhone() {
  return (
    <div className="sms-visual" aria-label="Vertex Suite SMS conversation preview">
      <div className="sms-phone">
        <div className="sms-phone-status"><span>9:41</span><span className="sms-phone-signals"><Signal size={10} fill="currentColor" /><Wifi size={10} /><span className="sms-battery">100%</span></span></div>
        <div className="sms-contact"><span className="sms-avatar">VS</span><span><strong>Vertex Suite</strong><small><Check size={9} strokeWidth={3} /> Verified Business</small></span></div>
        <div className="sms-thread">
          <div className="sms-message sms-message-accent"><strong>Order Confirmed <span>📦</span></strong><p>Hi RAHUL! Your order #VSX-2847 has been confirmed and will be delivered by 6 PM today.</p><a href="#track-order">Track your order →</a></div>
          <div className="sms-meta">10:24 AM · Delivered <CheckCheck size={9} /></div>
          <div className="sms-message sms-otp"><span>Your Vertex Suite OTP</span><strong>847 291</strong><small>Valid for 5 minutes. Do not share.</small></div>
          <div className="sms-meta">10:31 AM · Delivered <CheckCheck size={9} /></div>
          <div className="sms-message sms-message-accent"><strong>Exclusive Offer <Gift size={11} fill="currentColor" /></strong><p>Get 20% OFF on your next purchase. Use code: VERTEX20. Valid till midnight!</p><a href="#start-building">Shop Now →</a></div>
        </div>
      </div>
      <div className="sms-delivery-card"><span className="sms-chart-icon"><BarChart3 size={18} /></span><span><strong>2.4M msgs</strong><small>delivered today</small></span></div>
    </div>
  );
}

const smsFeatureImage = sitePath("/assets/images/coffee.webp");

const smsFeatures = [
  { icon: Globe2, title: "Universal Reach", description: "Reach customers on virtually every mobile device-including smartphones, feature phones, and rural networks-without requiring internet access or mobile applications. SMS remains the most accessible communication channel with unmatched global coverage." },
  { icon: Zap, title: "Fast Delivery", description: "Deliver millions of SMS messages within seconds using intelligent routing, low-latency infrastructure, and high-throughput messaging gateways. Perfect for OTPs, alerts, reminders, and time-sensitive notifications." },
  { icon: Smartphone, title: "Smart Failover Messaging", description: "Never let important communications go undelivered. If WhatsApp, RCS, or another messaging channel is unavailable, Vertex Suite automatically switches to SMS, ensuring uninterrupted customer communication." },
  { icon: Target, title: "Personalized Messaging", description: "Increase engagement with dynamic message personalization. Insert customer names, order details, OTPs, payment information, tracking links, and custom variables to create highly relevant conversations." },
  { icon: BarChart3, title: "Advanced Analytics", description: "Monitor campaign performance with real-time delivery reports, click tracking, engagement insights, conversion metrics, and historical message logs to optimize every communication strategy." },
  { icon: Lock, title: "Enterprise Compliance & Security", description: "Stay fully compliant with TRAI DLT regulations and protect every customer interaction with enterprise-grade security - including encrypted infrastructure, sender ID management, template approvals, consent tracking, and role-based access controls. " },
];

function WhyVertexSms() {
  return (
    <section className="sms-why">
      <div className="sms-why-inner">
        <h2 className="text-center text-[clamp(1.75rem,2.8vw,39.808px)] font-extrabold leading-[1.15] tracking-tight text-[#111827] sms-reveal">Built for Maximum Reach, Reliability &amp; Results</h2>
        <p className="sms-why-lead sms-reveal sms-reveal-delay-1">Vertex Suite SMS Platform delivers OTPs, transactional alerts, and bulk promotional messages with 
          enterprise-grade speed, security, and reliability.
        </p>
        <div className="sms-feature-grid">
          {smsFeatures.map(({ icon: Icon, title, description }, index) => (
            <article className={`sms-feature-card sms-reveal sms-reveal-delay-${(index % 4) + 1}`} key={title}>
              <img className="sms-feature-image" src={smsFeatureImage} alt="" loading="lazy" />
              <div className="sms-feature-overlay">
                <span className={`sms-feature-icon sms-feature-icon-${index + 1}`}><Icon size={18} strokeWidth={2.2} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
                <Link href="/contact-sales" className="sms-feature-cta">Explore {title}</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
const smsUseCases = [
 {tab:"Authentication & OTP",
  title:"Secure Authentication & OTP Verification",
  description:"Deliver one-time passwords (OTPs) instantly for secure logins, payment verification, account authentication, and sensitive transactions. Vertex SMS ensures low-latency delivery with enterprise-grade reliability to protect every customer interaction."
  ,bullets:["Login & Multi-Factor Authentication (MFA)","Banking & Payment Verification","Password Reset & Account Recovery","Transaction Approval & Secure Authentication"],
  messages:[{label:"Vertex Suite — OTP",
    body:"Your one-time password is",code:"481 927",note:"Valid for 5 minutes. Do not share this with anyone."},{label:"Transaction Alert",
    body:"INR 5,000 debited from A/c XX4821. OTP for confirmation:",code:"739 012",note:"Valid 3 mins."}]},


    //  promotional sms 
 {tab:"Promotional SMS",
  title:"Promotional Campaigns",
  description:"Broadcast targeted offers to large contact lists instantly. Personalize with dynamic variables and track every click.",

  bullets:["Seasonal sale campaigns","Flash offer broadcasts","Re-engagement campaigns","Cross-sell & upsell messages"],
  messages:[{label:"Exclusive Offer",body:"Save 20% on your next order. Use code",code:"VERTEX20",note:"Offer ends tonight."},{label:"Flash Sale",
    body:"Your favorites are selling fast. Unlock",code:"FREE DELIVERY",note:"Limited time only."}]},

    // Transctional 
 {tab:"Transactional SMS",
  title:"Transactional messages",
  description:"Automatically notify customers about important business events, including order confirmations, shipping updates, payment receipts, invoices, appointment reminders, and service notifications.",
  bullets:["Order Confirmations","Shipping & Delivery Updates","Payment Receipts","Payment Receipts & Invoice Notifications","Booking Confirmations & Renewal Reminders"],
  messages:[{label:"Order Confirmed",
    body:"Your order #VSX-2847 is confirmed. Delivery by",code:"6 PM TODAY",note:"Track your order in the Vertex app."},
    {label:"Payment Received",body:"We received your payment of INR 2,499.",code:"SUCCESS",note:"Receipt ID: VS982104."}]},

    // Alerts 
 {tab:"Alerts & Notifications",
  title:"Alerts & Notifications",
  description:"Send time-sensitive system alerts, appointment reminders, and important notices that demand immediate attention.",
  bullets:["Appointment & event reminders","System downtime notifications","Security & fraud alerts","Policy & billing reminders"],
  messages:[{label:"Security Alert",
  body:"New login detected from Bengaluru at 10:42 AM.",code:"REVIEW NOW",note:"Ignore if this was you."},
  {label:"Appointment Reminder",body:"Your appointment is tomorrow at",code:"11:30 AM",note:"Reply C to confirm."}]},

  // Customer 
 {tab:"Customer Support",
  title:"Customer Support Via SMS",
  description:"Enable two-way SMS conversations so customers can reach you, get updates, and resolve issues without calling.",
  bullets:["Support ticket updates","Case resolution notifications","Callback request confirmations","Feedback & survey collection"],
  messages:[{label:"Support Update",
    body:"Your ticket #48271 has been assigned.",
    code:"IN PROGRESS",note:"We'll update you within 2 hours."},
    {label:"How Did We Do?",body:"Rate your recent support experience.",code:"REPLY 1–5",note:"Your feedback helps us improve."}]}



];
function SmsUseCases() {
  const [activeUseCase, setActiveUseCase] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveUseCase((prev) => (prev + 1) % smsUseCases.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const current = smsUseCases[activeUseCase];

  return (
    <section className="sms-use-cases">
      <div className="sms-use-inner">
        <h2 className="text-center text-[clamp(1.75rem,2.8vw,39.808px)] font-extrabold leading-[1.15] tracking-tight text-[#111827] sms-reveal">
          Powering SMS Across Every Customer Journey
        </h2>
        <p className="sms-use-lead sms-reveal sms-reveal-delay-1">
          From customer acquisition to post-purchase engagement, Vertex SMS Platform enables businesses to deliver secure, timely, and personalized communication at every stage of the customer lifecycle
        </p>

        <div className="sms-use-tabs sms-reveal sms-reveal-delay-2" role="tablist" aria-label="SMS use cases">
          {smsUseCases.map((item, index) => (
            <button
              key={item.tab}
              type="button"
              role="tab"
              aria-selected={activeUseCase === index}
              className={activeUseCase === index ? "active" : ""}
              onClick={() => setActiveUseCase(index)}
            >
              {item.tab}
            </button>
          ))}
        </div>

        <div className="sms-use-panel sms-reveal sms-reveal-delay-3">
          <div className="sms-use-content" key={current.tab}>
            <div className="sms-use-copy">
              <h3>{current.title}</h3>
              <p>{current.description}</p>
              <ul>
                {current.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
            <div className="sms-preview-box">
              {current.messages.map((message, msgIndex) => (
                <div className={`sms-preview-message sms-preview-message-${msgIndex + 1}`} key={message.label}>
                  <strong>{message.label}</strong>
                  <span>{message.body}</span>
                  <b>{message.code}</b>
                  <small>{message.note}</small>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="sms-use-controls sms-reveal sms-reveal-delay-4">
          <button
            type="button"
            className="sms-use-play-btn"
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? "Pause animation" : "Resume animation"}
            title={isPlaying ? "Pause animation" : "Resume animation"}
          >
            {isPlaying ? <Pause size={30} strokeWidth={2.2} /> : <Play size={30} strokeWidth={2.2} />}
          </button>
        </div>
      </div>
    </section>
  );
}
const smsSteps = [
  { step: "01", title: "Connect via API", description: "Integrate the Vertex SMS API into your platform using REST. Go live in under 30 minutes." },
  { step: "02", title: "Create Templates", description: "Design DLT-compliant message templates with dynamic personalization variables." },
  { step: "03", title: "Select Audience", description: "Upload contact lists, apply filters, and segment your audience for targeted delivery." },
  { step: "04", title: "Send or Schedule", description: "Trigger messages instantly via API or schedule campaigns for the optimal time." },
  { step: "05", title: "Track & Optimize", description: "Monitor delivery, opens, and clicks in real-time. Use insights to optimize every campaign." },
];

function SmsHowItWorks() {
  const topRowSteps = smsSteps.slice(0, 3);
  const bottomRowSteps = smsSteps.slice(3, 5);

  return (
    <section className="sms-steps">
      <div className="sms-steps-inner">
        <h2 className="text-center text-[clamp(1.75rem,2.8vw,39.808px)] font-extrabold leading-[1.15] tracking-tight text-[#ffffff] sms-reveal">
          HOW IT WORKS
        </h2>
        <p className="sms-steps-subheading sms-reveal sms-reveal-delay-1">
          From Setup to Delivery in Minutes
        </p>
        <div className="sms-steps-grid-container">
          <div className="sms-steps-row sms-steps-row-top">
            <div className="sms-steps-line-bg" />
            {topRowSteps.map(({ step, title, description }, index) => (
              <div className={`sms-step-item sms-reveal sms-reveal-delay-${index + 1}`} key={step} style={{ "--step-idx": index }}>
                <span className="sms-step-badge">{step}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
          <div className="sms-steps-row sms-steps-row-bottom">
            {bottomRowSteps.map(({ step, title, description }, index) => (
              <div className={`sms-step-item sms-reveal sms-reveal-delay-${index + 4}`} key={step} style={{ "--step-idx": index + 3 }}>
                <span className="sms-step-badge">{step}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const smsComparison = [
  { feature: "Works without internet", sms: "✓", whatsapp: "✗", email: "✗", smsTone: "yes", whatsappTone: "green", emailTone: "neutral" },
  { feature: "App installation required", sms: "✓ None", whatsapp: "✗ App needed", email: "✗ Client needed", smsTone: "yes", whatsappTone: "green", emailTone: "neutral" },
  { feature: "Average open rate", sms: "98%", whatsapp: "72%", email: "21%", smsTone: "yes", whatsappTone: "green", emailTone: "neutral" },
  { feature: "Global reach", sms: "5B+ users", whatsapp: "2.5B users", email: "4B users", smsTone: "yes", whatsappTone: "green", emailTone: "neutral" },
  { feature: "Rich media support", sms: "Text only", whatsapp: "✓ Full media", email: "✓ HTML", smsTone: "yes", whatsappTone: "green", emailTone: "neutral" },
  { feature: "Delivery speed", sms: "< 10 sec", whatsapp: "Varies", email: "Minutes-hours", smsTone: "yes", whatsappTone: "green", emailTone: "neutral" },
  { feature: "DLT / regulatory compliance (India)", sms: "✓ Built-in", whatsapp: "Partial", email: "N/A", smsTone: "yes", whatsappTone: "green", emailTone: "neutral" },
  { feature: "Multi-channel failover target", sms: "Primary fallback", whatsapp: "Primary", email: "Secondary", smsTone: "yes", whatsappTone: "green", emailTone: "neutral" },
];

function renderCellContent(val) {
  if (!val) return null;
  if (val === "✓") {
    return <span className="sms-tick">✓</span>;
  }
  if (val === "✗") {
    return <span className="sms-cross">✕</span>;
  }
  if (val.startsWith("✓ ")) {
    return <span>{val.replace("✓ ", "")}</span>;
  }
  if (val.startsWith("✗ ")) {
    return <span>{val.replace("✗ ", "")}</span>;
  }
  return <span>{val}</span>;
}

function SmsComparison() {
  return (
    <section className="sms-compare">
      <div className="sms-compare-inner">
        <h2 className="text-center text-[clamp(1.75rem,2.8vw,39.808px)] font-extrabold leading-[1.15] tracking-tight text-[#111827] sms-reveal">SMS vs Other Channels</h2>
        <p className="sms-compare-lead sms-reveal sms-reveal-delay-1">Understand where SMS excels and why it remains the backbone of<br className="sms-compare-break" /> business communication.</p>
        <div className="sms-compare-card-box sms-reveal sms-reveal-delay-2">
          <div className="sms-compare-scroll">
            <table className="sms-compare-table">
              <thead>
                <tr>
                  <th scope="col" className="sms-compare-feature-hdr">Features</th>
                  <th scope="col">SMS</th>
                  <th scope="col">WHATSAPP / RCS</th>
                  <th scope="col">EMAIL</th>
                </tr>
              </thead>
              <tbody>
                {smsComparison.map((row, index) => (
                  <tr key={row.feature} className={`sms-reveal sms-reveal-delay-${(index % 4) + 1}`}>
                    <th scope="row">
                      <span className="sms-feature-name">{row.feature}</span>
                    </th>
                    <td>
                      <div className={`sms-compare-pill sms-pill-${row.smsTone || "yes"}`}>
                        {renderCellContent(row.sms)}
                      </div>
                    </td>
                    <td>
                      <div className={`sms-compare-pill sms-pill-${row.whatsappTone || "neutral"}`}>
                        {renderCellContent(row.whatsapp)}
                      </div>
                    </td>
                    <td>
                      <div className={`sms-compare-pill sms-pill-${row.emailTone || "neutral"}`}>
                        {renderCellContent(row.email)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

const smsFaqs = [
  { question: "What is Vertex Suite SMS and who is it for?", answer: "Vertex Suite SMS is a business messaging platform that enables enterprises, SMBs, and developers to send transactional alerts, OTPs, promotional campaigns, and notifications to customers via SMS. It's built for any business that needs reliable, scalable, and compliant messaging." },
  { question: "Is Vertex SMS DLT compliant for the Indian market?", answer: "Yes. Vertex Suite SMS is fully compliant with TRAI's Distributed Ledger Technology (DLT) regulations. We provide built-in sender ID registration, template pre-approval workflows, and consent management to keep your communications compliant. " },
  { question: "How fast is message delivery?", answer: "Critical messages like OTPs are delivered in under 10 seconds in most cases. Our infrastructure is built for low latency with redundant routing across multiple telecom operators to ensure maximum delivery speed. " },
  { question: "Can I integrate SMS with my existing CRM or platform?", answer: "Absolutely. Vertex SMS provides a fully documented REST API and webhooks that integrate with any CRM, ERP, or custom platform. We also offer native integrations with popular tools so you can get started without heavy development effort.  " },
  { question: "What happens if a customer's device doesn't support RCS or WhatsApp? ", answer: "SMS acts as the universal fallback. When rich channels like RCS or WhatsApp aren't available, Vertex Suite automatically reroutes the message to SMS - ensuring your communication always reaches the customer regardless of their device or connectivity" },
  { question: "How are messages priced?", answer: "Pricing is based on the volume of messages sent and the message category (transactional, promotional, OTP). We offer flexible plans for businesses of all sizes. Contact our team for a custom quote based on your volume and use cases." },
];

function SmsFaq() {
  const [openFaq, setOpenFaq] = useState(null);
  return (
    <section className="sms-faq">
      <div className="sms-faq-inner">
        
        <h2 className="text-center text-[clamp(1.75rem,2.8vw,39.808px)] font-extrabold leading-[1.15] tracking-tight text-[#111827] sms-reveal">Frequently Asked Questions</h2>
        <p className="sms-faq-lead sms-reveal sms-reveal-delay-1">Everything you need to know about sending SMS with Vertex Suite.</p>
        <div className="sms-faq-list">
          {smsFaqs.map(({ question, answer }, index) => (
            <div className={`sms-faq-item sms-reveal sms-reveal-delay-${(index % 4) + 1}${openFaq === index ? " open" : ""}`} key={question}>
              <button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                <span>{question}</span>
                <span className="sms-faq-icon-circle">
                  {openFaq === index ? <X size={16} strokeWidth={2} /> : <Plus size={16} strokeWidth={2.5} />}
                </span>
              </button>
              <div className="sms-faq-answer"><p>{answer}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function SMS() {
  useEffect(() => {
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          entry.target.setAttribute("data-revealed", "true");
        }
      });
    };

    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -40px 0px",
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const elements = document.querySelectorAll(".sms-reveal");
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <main className="sms-page">
      <section className="sms-hero">
        <div className="sms-glow sms-glow-left" /><div className="sms-glow sms-glow-right" />
        <div className="sms-hero-inner">
          <div className="sms-copy sms-reveal">
            <div className="sms-eyebrow">SMS Business Messaging</div>
            <h1><span className="sms-title-line sms-title-line-dark">The Universal Channel</span><span className="sms-title-line">to Reach Every Customer</span></h1>
            <p className="sms-lead">Send transactional SMS, OTPs, promotional campaigns, alerts, and notifications worldwide through secure APIs, smart automation, real-time tracking, and reliable message delivery. </p>
            <div className="sms-stats" aria-label="SMS business messaging statistics"><div><strong>100M+</strong><span>SMS Delivered Monthly</span></div><div><strong>99.9%</strong><span>Delivery Success Rate</span></div><div><strong>180+</strong><span>Countries Supported</span></div></div>
            <div className="sms-actions">
              <Link id="start-building" href="/contact-sales" className="sms-btn sms-btn-primary roll-btn group">
                <span className="roll-content">
                  <span className="roll-content-main"><span>Start Free Trial</span><ArrowRight size={20} strokeWidth={2.2} /></span>
                  <span className="roll-content-hover"><span>Start Free Trial</span><ArrowRight size={20} strokeWidth={2.2} /></span>
                </span>
              </Link>
              <Link href="/contact" className="sms-btn sms-btn-secondary roll-btn group">
                <span className="roll-content">
                  <span className="roll-content-main"><span>Book Live Demo</span><CalendarDays size={26} strokeWidth={1.6} /></span>
                  <span className="roll-content-hover"><span>Book Live Demo</span><CalendarDays size={26} strokeWidth={1.6} /></span>
                </span>
              </Link>
            </div>
          </div>
          <div className="sms-reveal sms-reveal-delay-2">
            <SmsPhone />
          </div>
        </div>
      </section>
      <section aria-label="Trusted technology partners" className="sms-partners">
        <p>Trusted by businesses worldwide</p>
        <div className="sms-partners-viewport">
          <div className="sms-partners-grid">
            <div className="sms-partner"><span className="sms-meta-mark">∞</span><span><strong>Meta</strong><small>Business Partner</small></span></div>
            <div className="sms-partner"><span className="sms-salesforce">salesforce</span><strong>PARTNER</strong></div>
            <div className="sms-partner"><span className="sms-nvidia-mark">◉</span><span><strong>NVIDIA</strong><small>INCEPTION PROGRAM</small></span></div>
            <div className="sms-partner"><span className="sms-cloud-mark">☁</span><strong>Google Cloud</strong></div>
            <div className="sms-partner"><strong className="sms-aws">aws<i /></strong></div>
            <div className="sms-partner"><span className="sms-ms-mark"><i /><i /><i /><i /></span><span><strong>Microsoft</strong><small>Solutions Partner</small></span></div>
            <div className="sms-partner" aria-hidden="true"><span className="sms-meta-mark">∞</span><span><strong>Meta</strong><small>Business Partner</small></span></div>
            <div className="sms-partner" aria-hidden="true"><span className="sms-salesforce">salesforce</span><strong>PARTNER</strong></div>
            <div className="sms-partner" aria-hidden="true"><span className="sms-nvidia-mark">◉</span><span><strong>NVIDIA</strong><small>INCEPTION PROGRAM</small></span></div>
            <div className="sms-partner" aria-hidden="true"><span className="sms-cloud-mark">☁</span><strong>Google Cloud</strong></div>
            <div className="sms-partner" aria-hidden="true"><strong className="sms-aws">aws<i /></strong></div>
            <div className="sms-partner" aria-hidden="true"><span className="sms-ms-mark"><i /><i /><i /><i /></span><span><strong>Microsoft</strong><small>Solutions Partner</small></span></div>
          </div>
        </div>
      </section>
      <WhyVertexSms />
      <SmsUseCases />
      <SmsComparison />
      <SmsHowItWorks />
      <SmsFaq />
    </main>
  );
}





