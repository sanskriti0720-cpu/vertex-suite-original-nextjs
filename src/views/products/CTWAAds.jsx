"use client";

import { sitePath } from "../../utils/sitePath.js";
import React, { useEffect, useRef, useState } from "react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { ArrowDown, ArrowRight, BadgeCheck, Bot, CalendarDays, ChartNoAxesCombined, ChevronLeft, ChevronRight, Headphones, LayoutTemplate, Megaphone, MessageCircle, Pause, PencilLine, Play, Plus, Presentation, ShoppingCart, Target, Users, UsersRound, X } from "lucide-react";
import Link from "../../components/AppLink";
import "./CTWAAds.css";

const ctwaFaqs = [
  {
    question: "What is a Click-to-WhatsApp Ad?",
    answer: "A Click-to-WhatsApp Ad is a Meta ad that takes customers directly into a WhatsApp conversation with your business. It helps turn ad interest into a direct, one-to-one customer interaction without first sending users to a website.",
  },
  {
    question: "Do I need to use Meta Ads Manager separately?",
    answer: "No. You need an active Meta ad account, Facebook Page and connected WhatsApp Business account, but once these assets are authorised, campaigns can be created and managed through the Vertex Suite dashboard.",
  },
  {
    question: "What is the minimum budget required to run CTWA ads?",
    answer: "There is no single fixed budget for every campaign. The applicable minimum can vary according to your objective, audience, bidding strategy, currency and campaign duration. Businesses can start with a small daily test budget, such as ₹100–₹200 per day, evaluate the results, and gradually increase spending based on performance.",
  },
  {
    question: "Where can my CTWA ads appear?",
    answer: "Your ads may appear across eligible placements on Facebook and Instagram, including Feeds, Stories and Reels. Ads in WhatsApp Status may also be available for supported accounts, regions and campaign configurations. The exact placements depend on your campaign objective, creative format, account eligibility and placement settings.",
  },
  {
    question: "Can I automate replies to CTWA leads?",
    answer: "Yes. When your WhatsApp Business Platform account is connected to Vertex Suite, chatbots can greet customers, answer common questions, collect lead details, qualify enquiries and route conversations to the appropriate team. This helps businesses manage incoming leads even outside regular working hours.",
  },
  {
    question: "How is CTWA different from a regular Facebook or Instagram ad?",
    answer: "Regular ads may send customers to a website, landing page, app or lead form. CTWA ads take customers directly into a WhatsApp conversation with your business. This reduces additional steps and allows your team or chatbot to start answering questions and qualifying the lead immediately.",
  },
  {
    question: "Is a WhatsApp Business API account required?",
    answer: "For basic CTWA, a WhatsApp Business App number is sufficient. However, to unlock automation, chatbot integration, multi-agent support, and scale your lead handling, connecting the WhatsApp Business API through Vertex Suite is required and easy to set up.",
  },
  {
    question: "Do I need a website or landing page?",
    answer: "No. CTWA ads can send customers directly from the ad into a WhatsApp conversation. A website can still support detailed product research or online purchases, but it is not required to begin generating WhatsApp enquiries.",
  },
  {
    question: "Can I track which campaign generated each WhatsApp lead?",
    answer: "Yes. Vertex Suite connects incoming WhatsApp leads with their campaign, ad and creative source wherever attribution data is available. You can track campaign spend, conversations, qualified leads and lead outcomes directly from the Vertex Suite dashboard.",
  },
  {
    question: "How long does it take for an ad to go live?",
    answer: "After the campaign is submitted, Meta reviews the ad for compliance with its Advertising Standards. Most ads are reviewed within 24 hours, although some reviews may take longer. Campaign delivery begins only after Meta approval and according to the selected schedule.",
  },
];


// Reveal animations only start once the block is actually scrolled into view
// (its top must cross ~78% of the viewport height), not when it first peeks in.
const REVEAL_ROOT_MARGIN = "0px 0px -22% 0px";

export default function CTWAAds() {
  const [typedText, setTypedText] = useState("");
  const [flowVisible, setFlowVisible] = useState(false);
  const flowRef = useRef(null);
  const [stepsVisible, setStepsVisible] = useState(false);
  const stepsRef = useRef(null);
  const [industryIndex, setIndustryIndex] = useState(0);
  const [industryPaused, setIndustryPaused] = useState(false);
  const [industryVisible, setIndustryVisible] = useState(3);
  const [faqOpen, setFaqOpen] = useState(null);
  const [faqListVisible, setFaqListVisible] = useState(false);
  const faqListRef = useRef(null);

  useEffect(() => {
    const text = "CTWA Ads";
    let index = 0;
    let deleting = false;
    let timer;

    const animate = () => {
      if (!deleting) {
        index += 1;
        setTypedText(text.slice(0, index));
        if (index === text.length) {
          deleting = true;
          timer = window.setTimeout(animate, 1400);
          return;
        }
      } else {
        index -= 1;
        setTypedText(text.slice(0, index));
        if (index === 0) {
          deleting = false;
          timer = window.setTimeout(animate, 450);
          return;
        }
      }

      timer = window.setTimeout(animate, deleting ? 70 : 140);
    };

    timer = window.setTimeout(animate, 500);
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    const node = flowRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFlowVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: REVEAL_ROOT_MARGIN }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const node = stepsRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStepsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: REVEAL_ROOT_MARGIN }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const updateVisible = () => {
      const visible = window.innerWidth <= 580 ? 1 : window.innerWidth <= 900 ? 2 : 3;
      setIndustryVisible(visible);
      setIndustryIndex((current) => Math.min(current, 6 - visible));
    };
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  useEffect(() => {
    if (industryPaused) return undefined;
    const maxIndex = 6 - industryVisible;
    const timer = window.setInterval(() => {
      setIndustryIndex((current) => (current >= maxIndex ? 0 : current + 1));
    }, 3200);
    return () => window.clearInterval(timer);
  }, [industryPaused, industryVisible]);
  useEffect(() => {
    const sections = document.querySelectorAll(".ctwa-page > section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ctwa-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: REVEAL_ROOT_MARGIN }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const node = faqListRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setFaqListVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: REVEAL_ROOT_MARGIN }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <main className="ctwa-page min-h-screen overflow-x-clip bg-white">
      <section className="ctwa-hero relative isolate w-full overflow-hidden">
        <div className="ctwa-glow ctwa-glow-left" />
        <div className="ctwa-glow ctwa-glow-right" />

        <div className="ctwa-hero-content relative z-10 mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center px-4 py-14 xl:grid-cols-[0.95fr_1.05fr] xl:gap-10 xl:px-8 xl:py-[90px]">
          <div className="ctwa-copy w-full max-w-[720px]">
            <div className="ctwa-kicker">Click-to-WhatsApp Ads</div>
            <h1>
             Drive WhatsApp Conversations  <br />
             with Vertex Suite <span className="ctwa-typed-word">{typedText}<i aria-hidden="true" /></span>
            </h1>
            <p>
             Create and manage Click-to-WhatsApp 
             campaigns across Facebook and Instagram, automate incoming conversations, and track every lead
              from one connected dashboard. 
            </p>


            <div className="ctwa-stats mt-[42px] grid w-full max-w-[640px] grid-cols-2 gap-3.5">
              <div>
                <strong>Up to 3×</strong>
                <span>More Qualified Leads</span>
              </div>
              <div>
                <strong>Up to 98%</strong>
                <span>WhatsApp Message Open Rate</span>
              </div>
              <div>
                <strong>Smart Retargeting</strong>
                <span>Reconnect with Interested Customers</span>
              </div>
              <div>
                <strong>5 Minutes</strong>
                <span>Guided Campaign Setup</span>
              </div>
            </div>

            <div className="ctwa-actions mt-9 flex flex-wrap gap-3 max-sm:flex-col">
              <Link to="/contact" className="ctwa-primary roll-btn group overflow-hidden">
                <span className="roll-content">
                  <span className="roll-content-main"><span>Start Your CTWA Campaign</span><ArrowRight size={20} strokeWidth={2.2} /></span>
                  <span className="roll-content-hover"><span>Start Your CTWA Campaign</span><ArrowRight size={20} strokeWidth={2.2} /></span>
                </span>
              </Link>
              <Link to="/contact" className="ctwa-secondary roll-btn group overflow-hidden">
                <span className="roll-content">
                  <span className="roll-content-main"><span>Request a Demo</span><CalendarDays size={22} strokeWidth={1.7} /></span>
                  <span className="roll-content-hover"><span>Request a Demo</span><CalendarDays size={22} strokeWidth={1.7} /></span>
                </span>
              </Link>
            </div>
</div>

          <div className="ctwa-visual relative mx-auto flex min-h-[620px] w-full max-w-[540px] items-center justify-center p-12 max-md:min-h-[480px] max-md:p-4" aria-label="Click-to-WhatsApp ad preview">
            <div className="ctwa-lead-badge"><strong>3× Leads</strong><small>vs traditional ads</small></div>
            <div className="ctwa-ad-card">
              <div className="ctwa-ad-head">
                <div className="ctwa-brand-mark">VS</div>
                <div><strong>Vertex Business Store</strong><small>Sponsored · Facebook Feed</small></div>
                <BadgeCheck size={16} />
              </div>
              <div className="ctwa-offer">
                <small>LIMITED TIME OFFER</small>
                <strong>Flat 30% OFF<br />on all products</strong>
                <span>Today only · Free delivery above ₹499</span>
              </div>
              <div className="ctwa-ad-copy">
                <strong>Grab your discount before it’s gone!</strong>
                <p>Tap below to chat with us and claim your offer.</p>
              </div>
              <button type="button"><FaWhatsapp /> Send a WhatsApp Message</button>
            </div>
            <div className="ctwa-cpl-badge"><strong>₹10 CPL</strong><small>average cost per lead</small></div>
          </div>
        </div>
      </section>

      <section className="ctwa-process relative overflow-hidden py-[88px] max-md:py-16">
        <div className="ctwa-process-inner mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-14 px-4 xl:grid-cols-[0.92fr_1.08fr] xl:gap-[72px] xl:px-8">
          <div className="ctwa-process-steps xl:border-r xl:border-[#d8eadf] xl:pr-[54px]">
<h2>Turn Meta Ad Clicks into <span>WhatsApp Conversations</span>
</h2>
            <p className="ctwa-process-intro mt-5 max-w-[650px] text-[#5b667a]">Click-to-WhatsApp Ads enable businesses to run Facebook and Instagram campaigns that direct customers straight to a WhatsApp conversation.</p>
            <div ref={stepsRef} className={`ctwa-step-list ${stepsVisible ? "is-visible" : ""}`}>
              <article>
                <div className="ctwa-step-icon">
                  <PencilLine />
              </div>
              <div>
                <h3>Create Your Campaign in Vertex Suite</h3>
              <p>Upload your creative, write the ad copy, select your audience,
                 and set the campaign budget. Manage everything  
                 directly from the Vertex Suite ads platform. </p> 
              </div>
              </article>

              <article>
                <div className="ctwa-step-icon">
                  <Megaphone />
                </div>
                <div>
                  <h3>Publish Across Facebook &amp; Instagram</h3>
                  <p>Run your campaign across eligible Facebook and 
                    Instagram placements, including Feeds, Stories, and Reels.
                     Reach customers where they are most active. </p>
                  </div>
                  </article>
              <article>
                <div className="ctwa-step-icon"><MessageCircle />
                </div>
                <div>
                  <h3>Start Instant WhatsApp Conversations</h3>
                  <p>When customers click the ad, they are taken
                     directly to your WhatsApp Business chat. A pre-filled 
                     message helps them begin the conversation quickly.</p>
                  </div></article>
              <article>
                <div className="ctwa-step-icon"><Users />
                </div>
                <div>
                  <h3>Convert Conversations into Customers</h3>
                <p>Use live agents or Vertex Suite automation to answer questions, collect customer
                   details, and recommend solutions. Guide every
                   N interested lead towards the next action or purchase. </p>
                </div>
                </article>
            </div>
          </div>

          <div ref={flowRef} className={`ctwa-flow ${flowVisible ? "is-visible" : ""}`}>
            <article className="ctwa-flow-card rounded-[18px] border border-[#b9dfca] bg-white/95 p-6 text-center shadow-[0_14px_38px_rgba(5,100,70,.08)]"><h3>Customer Discovers Your Ad</h3>
            <p>Facebook &amp; Instagram Sponsored Ad</p><div className="ctwa-sponsored-ad"><div className="ctwa-social-icons"><FaFacebookF /><FaInstagram /></div><div><strong>Flat 30% OFF on Premium Products</strong><span>Limited-Time Offer · Tap Send Message to Chat</span></div><div className="ctwa-product-mark">30%</div></div></article>
            <div className="ctwa-flow-arrow"><ArrowDown /></div>
            <article className="ctwa-flow-card ctwa-flow-row"><div>
              <h3>One Tap Opens WhatsApp</h3>
              <p>The customer is taken directly to your WhatsApp Business chat with a pre-filled message. No forms or extra steps.</p></div><FaWhatsapp className="ctwa-large-whatsapp" /></article>
            <div className="ctwa-flow-arrow">
              <ArrowDown />
              </div>
            <article className="ctwa-flow-card ctwa-flow-row"><div>
              <h3>Convert the Lead in Real Time</h3>
              <p>Your sales team or AI chatbot responds instantly, answers questions, and guides the customer towards purchase.</p></div><div className="ctwa-agent-visual"><Bot /><span>Live AI</span></div></article>
          </div>
        </div>
      </section>

      <section className="ctwa-manage border-t border-[#e2eee7] bg-white py-20">
        <div className="ctwa-manage-inner mx-auto w-full max-w-[1600px] px-4 xl:px-8">
          <div className="ctwa-manage-heading text-center">
            <h2>Everything You Need to <span>Manage CTWA Better</span></h2>
            <p>Build targeted campaigns, automate lead handling, and connect ad performance with real business outcomes.</p>
          </div>
          <div className="ctwa-manage-grid mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            <article><div className="ctwa-manage-icon"><UsersRound /></div><h3>Smart Audience Builder</h3><p>Create and save audiences using location, interests, customer data, and previous engagement.</p></article>
            <article><div className="ctwa-manage-icon"><LayoutTemplate /></div><h3>Campaign Templates</h3><p>Reuse campaign structures, audience settings, and creatives for faster campaign creation.</p></article>
            <article><div className="ctwa-manage-icon"><Target /></div><h3>Retargeting Audiences</h3><p>Reconnect with people who interacted with your ads, website, or previous campaigns.</p></article>
            <article><div className="ctwa-manage-icon"><Bot /></div><h3>Automated Lead Follow-Ups</h3><p>Continue conversations with timely reminders and personalized WhatsApp follow-ups.</p></article>
            <article><div className="ctwa-manage-icon"><ChartNoAxesCombined /></div><h3>Lead Source &amp; Attribution</h3><p>Identify which campaign, ad, and creative generated each WhatsApp lead.</p></article>
            <article><div className="ctwa-manage-icon"><Presentation /></div><h3>Unified Performance Dashboard</h3><p>View ad spend, conversations, qualified leads, and conversions in one dashboard.</p></article>
          </div>
        </div>
      </section>

      <section className="ctwa-growth border-t border-[#e2eee7] py-20">
        <div className="ctwa-growth-inner mx-auto w-full max-w-[1160px] px-4 xl:px-8">
          <div className="ctwa-growth-heading text-center">
            <h2><span className="ctwa-growth-title-green">One CTWA Platform.</span> <span className="ctwa-growth-title-dark">Multiple Ways to Grow.</span></h2>
            <p>Launch campaigns for leads, product enquiries, bookings, offers, and assisted sales.</p>
          </div>
          <div className="ctwa-growth-grid mt-12 grid grid-cols-1 md:grid-cols-2">
            <article><div className="ctwa-growth-icon"><UsersRound /></div><div><h3>Generate Customer Leads</h3><p>Capture customer details and requirements directly through WhatsApp conversations.</p></div></article>
            <article><div className="ctwa-growth-icon"><Megaphone /></div><div><h3>Promote Offers &amp; Events</h3><p>Reach customers with limited-time offers, launches, invitations, and local promotions.</p></div></article>
            <article><div className="ctwa-growth-icon"><ShoppingCart /></div><div><h3>Drive Product Enquiries</h3><p>Promote products and let interested customers ask questions before purchasing.</p></div></article>
            <article><div className="ctwa-growth-icon"><Target /></div><div><h3>Retarget Interested Customers</h3><p>Reconnect with people who previously engaged with your ads, website, or business.</p></div></article>
            <article><div className="ctwa-growth-icon"><CalendarDays /></div><div><h3>Increase Bookings</h3><p>Generate appointment, reservation, demo, and service-booking enquiries.</p></div></article>
            <article><div className="ctwa-growth-icon"><Headphones /></div><div><h3>Support Assisted Sales</h3><p>Use chatbots or live agents to recommend solutions and guide customers towards purchase.</p></div></article>
          </div>
        </div>
      </section>

      <section className="ctwa-industries border-t border-[#e2eee7] bg-white py-20">
        <div className="ctwa-industries-inner relative mx-auto w-full max-w-[1320px] px-4 xl:px-8">
          <div className="ctwa-industries-heading text-center">
            <h2>Built for Every Business That <span>Wants to Grow Faster</span></h2>
            <p>Whether you’re a local shop or a growing enterprise, if your customers are on WhatsApp, CTWA ads are for you.</p>
          </div>
          <div className="ctwa-industries-controls mt-6 flex items-center justify-end gap-2.5">
            <button className="ctwa-carousel-arrow" type="button" onClick={() => setIndustryIndex((current) => current <= 0 ? 6 - industryVisible : current - 1)} aria-label="Previous industry card">
              <ChevronLeft size={19} />
            </button>
            <button type="button" onClick={() => setIndustryPaused((value) => !value)} aria-label={industryPaused ? "Resume industry carousel" : "Pause industry carousel"}>
              {industryPaused ? <Play size={17} /> : <Pause size={17} />}
              {industryPaused ? "Resume" : "Pause"}
            </button>
            <button className="ctwa-carousel-arrow" type="button" onClick={() => setIndustryIndex((current) => current >= 6 - industryVisible ? 0 : current + 1)} aria-label="Next industry card">
              <ChevronRight size={19} />
            </button>
          </div>
          <div className="ctwa-industries-grid">
            <div className="ctwa-industries-track" style={{ "--industry-visible": industryVisible, transform: `translateX(calc(${-(industryIndex * 100) / industryVisible}% - ${(industryIndex * 24) / industryVisible}px))` }}>
            <article><img src={sitePath("/assets/images/feature1.jpg")} alt="Retail and D2C brands" /><div><h3>Retail &amp; D2C Brands</h3><p>Drive instant product enquiries from Facebook and Instagram. Close sales on WhatsApp before the customer changes their mind.</p><strong>Key benefit: High conversion</strong></div></article>
            <article><img src={sitePath("/assets/images/feature2.jpg")} alt="Real estate and interior" /><div><h3>Real Estate &amp; Interior</h3><p>High-value decisions require conversations. CTWA connects interested buyers directly with your sales team.</p><strong>Key benefit: Quality leads</strong></div></article>
            <article><img src={sitePath("/assets/images/feature3.jpg")} alt="Education and coaching" /><div><h3>Education &amp; Coaching</h3><p>Turn Instagram interest into WhatsApp enrolment conversations for courses, tuition centres, and coaching institutes.</p><strong>Key benefit: Fast follow-up</strong></div></article>
            <article><img src={sitePath("/assets/images/feature4.jpg")} alt="Healthcare and wellness" /><div><h3>Healthcare &amp; Wellness</h3><p>Allow patients to book appointments directly through your advertisement with no separate website required.</p><strong>Key benefit: Appointment booking</strong></div></article>
            <article><img src={sitePath("/assets/images/feature5.jpg")} alt="Food hospitality and events" /><div><h3>Food, Hospitality &amp; Events</h3><p>Promote time-sensitive offers and collect RSVPs, reservations, or table bookings directly on WhatsApp.</p><strong>Key benefit: Local targeting</strong></div></article>
            <article><img src={sitePath("/assets/images/feature6.jpg")} alt="Professional services" /><div><h3>Professional Services</h3><p>Lawyers, accountants, consultants, and service businesses can use CTWA ads to receive qualified enquiries.</p><strong>Key benefit: Qualified leads</strong></div></article>
            </div>
          </div>
        </div>
      </section>
      <section className="ctwa-comparison border-t border-[#e2eee7] py-[88px] max-md:py-16">
  <div className="ctwa-comparison-inner mx-auto w-full max-w-[1500px] px-4 xl:px-8">
    <div className="ctwa-comparison-summary text-center">
      <h2>Click-to-WhatsApp Ads <span>vs Landing Page Ads</span></h2>
      <p>Discover the difference CTWA can make with faster engagement, lower lead drop-offs, and better conversion potential.</p>
      <div className="ctwa-vs-visual">
        <div className="ctwa-mini-phone"><div className="ctwa-mini-notch" /><div className="ctwa-mini-chat-head"><FaWhatsapp /> Your Business</div><div className="ctwa-mini-message">Hi! How can we help you?</div><div className="ctwa-mini-chat-button"><FaWhatsapp /></div></div>
        <div className="ctwa-vs-badge">VS</div>
        <div className="ctwa-mini-form"><strong>Contact Us</strong><span>Name</span><span>Email</span><span>Phone</span><button type="button">Submit</button></div>
      </div>
    </div>
    <div className="ctwa-comparison-table-wrap mx-auto mt-10 w-full max-w-[1400px] overflow-x-auto rounded-2xl border border-[#b9dfca] bg-white">
      <table className="ctwa-comparison-table">
        <thead><tr><th>Comparison</th><th>Click-to-WhatsApp Ads</th><th>Traditional Landing Page Ads</th></tr></thead>
        <tbody>
          <tr><th>After the Ad Click</th><td>Opens a WhatsApp conversation directly</td><td>Opens a website or landing page</td></tr>
          <tr><th>Steps to Enquire</th><td>One tap to start chatting</td><td>Visit page, understand content, and complete a form</td></tr>
          <tr><th>Lead Capture</th><td>Details are collected naturally during the conversation</td><td>Depends on the customer completing and submitting the form</td></tr>
          <tr><th>Response Time</th><td>Agent or chatbot can respond immediately</td><td>Follow-up usually begins after form submission</td></tr>
          <tr><th>Conversion Potential</th><td>Up to 3x higher conversion potential</td><td>Depends on page experience and form completion</td></tr>
          <tr><th>Cost per Lead</th><td>Lower acquisition cost through direct conversations</td><td>Cost depends on clicks and page performance</td></tr>
          <tr><th>Customer Interaction</th><td>Real-time, personalised two-way conversation</td><td>Mostly a fixed, one-way page experience</td></tr>
          <tr><th>Follow-Ups</th><td>Continue directly through WhatsApp</td><td>Requires calls, email, CRM, or another channel</td></tr>
          <tr><th>Retargeting</th><td>Re-engage eligible audiences using campaign data</td><td>Retarget visitors using Pixel, CRM lists, or custom audiences</td></tr>
          <tr><th>Best Suited For</th><td>Enquiries, quotations, bookings, assisted sales, and support</td><td>Detailed research and complex purchase journeys</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

      <section className="ctwa-faq border-t border-[#e2eee7] py-24 max-md:py-16">
  <div className="ctwa-faq-inner mx-auto w-full max-w-[1180px] px-4 xl:px-8">
    <div className="ctwa-faq-heading text-center">
      <h2>Frequently Asked Questions</h2>
      <p>Common Questions About CTWA Ads on Vertex Suite</p>
    </div>
    <div ref={faqListRef} className={`ctwa-faq-list mt-12 grid gap-3 ${faqListVisible ? "is-visible" : ""}`}>
      {ctwaFaqs.map((item, index) => {
        const isOpen = faqOpen === index;
        return (
          <article key={item.question} className={`ctwa-faq-moving-border ${isOpen ? "is-open" : ""}`}>
            <button type="button" onClick={() => setFaqOpen(isOpen ? null : index)} aria-expanded={isOpen}>
              <span>{item.question}</span>
              <i className="ctwa-faq-toggle">{isOpen ? <X size={18} /> : <Plus size={18} />}</i>
            </button>
            <div className="ctwa-faq-answer"><p>{item.answer}</p></div>
          </article>
        );
      })}
    </div>
  </div>
</section>




    </main>
  );
}
