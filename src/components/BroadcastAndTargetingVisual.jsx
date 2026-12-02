"use client";

import { useState, useEffect, useRef } from "react";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookMessenger,
  FaLinkedinIn,
  FaEnvelope,
  FaBullhorn,
} from "react-icons/fa";
import {
  TrendingUp,
  Users,
  Coins,
  MessageSquare,
  MessageSquareText,
  Megaphone,
  ArrowDown,
  ArrowUp,
  Check,
  CheckCircle2,
  Sparkles,
  Zap,
  Search,
  Filter,
  MoreVertical,
} from "lucide-react";

const IMPACT_METRICS = [
  {
    title: "Customer Acquisition Cost",
    value: "₹18",
    change: "↓ 57%",
    positive: true,
    Icon: Coins,
    iconColor: "#10b981",
    iconBg: "#ECFDF5",
    beforeVal: "₹42",
    beforeWidth: 92,
    afterVal: "₹18",
    afterWidth: 40,
  },
  {
    title: "Conversion Rate",
    value: "6.8%",
    change: "↑ 2.8x",
    positive: true,
    Icon: TrendingUp,
    iconColor: "#3B82F6",
    iconBg: "#EFF6FF",
    beforeVal: "2.4%",
    beforeWidth: 35,
    afterVal: "6.8%",
    afterWidth: 96,
  },
  {
    title: "Customer Lifetime Value",
    value: "₹310",
    change: "↑ 2.6x",
    positive: true,
    Icon: Users,
    iconColor: "#8B5CF6",
    iconBg: "#F5F3FF",
    beforeVal: "₹120",
    beforeWidth: 38,
    afterVal: "₹310",
    afterWidth: 96,
  },
];

const TEMPLATES_LIST = [
  {
    id: "tmpl_1",
    name: "Summer Pilgrimage Promo",
    templateId: "tmpl_promo_yatra_01",
    category: "Marketing",
    categoryColor: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
    language: "en_US",
    status: "APPROVED",
  },
  {
    id: "tmpl_2",
    name: "VIP Darshan Booking Confirmed",
    templateId: "tmpl_order_confirm_02",
    category: "Utility",
    categoryColor: "bg-sky-50 text-sky-700 border-sky-200/80",
    language: "en_US",
    status: "APPROVED",
  },
  {
    id: "tmpl_3",
    name: "Navratri Festive Special",
    templateId: "tmpl_cart_recovery_03",
    category: "Marketing",
    categoryColor: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
    language: "hi_IN",
    status: "APPROVED",
  },
  {
    id: "tmpl_4",
    name: "Login Verification OTP",
    templateId: "tmpl_auth_otp_04",
    category: "Authentication",
    categoryColor: "bg-purple-50 text-purple-700 border-purple-200/80",
    language: "en_US",
    status: "PENDING",
  },
  {
    id: "tmpl_5",
    name: "Post-Travel Feedback Survey",
    templateId: "tmpl_feedback_survey_05",
    category: "Service",
    categoryColor: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    language: "en_US",
    status: "APPROVED",
  },
];

const AUDIENCE_CONTACTS = [
  {
    id: "c1",
    name: "Rajesh Sharma",
    phone: "+91 98765 43210",
    segment: "VIP Pilgrim",
    city: "Haridwar",
    initials: "RS",
    avatarBg: "bg-blue-100 text-blue-700 border border-blue-200/80",
  },
  {
    id: "c2",
    name: "Priya Patel",
    phone: "+91 98234 56789",
    segment: "Devotee Club",
    city: "Varanasi",
    initials: "PP",
    avatarBg: "bg-emerald-100 text-emerald-700 border border-emerald-200/80",
  },
  {
    id: "c3",
    name: "Amit Verma",
    phone: "+91 97112 34567",
    segment: "Repeat Traveler",
    city: "Rishikesh",
    initials: "AV",
    avatarBg: "bg-purple-100 text-purple-700 border border-purple-200/80",
  },
  {
    id: "c4",
    name: "Sunita Rao",
    phone: "+91 99450 12345",
    segment: "Family Pilgrimage",
    city: "Ayodhya",
    initials: "SR",
    avatarBg: "bg-amber-100 text-amber-700 border border-amber-200/80",
  },
  {
    id: "c5",
    name: "Vikram Malhotra",
    phone: "+91 98190 67890",
    segment: "VIP Seva",
    city: "Ujjain",
    initials: "VM",
    avatarBg: "bg-indigo-100 text-indigo-700 border border-indigo-200/80",
  },
];

export const BroadcastAndTargetingVisual = () => {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [activeStep, setActiveStep] = useState(0);
  const [rightStep, setRightStep] = useState(0);
  const [selectedChannel, setSelectedChannel] = useState("wa");
  const [isWaSelected, setIsWaSelected] = useState(false);
  const [selectedContactIds, setSelectedContactIds] = useState([]);
  const [elevatedContactId, setElevatedContactId] = useState(null);
  const [selectedTemplateId, setSelectedTemplateId] = useState(null);
  const [elevatedTemplateId, setElevatedTemplateId] = useState(null);
  const [scheduleOption, setScheduleOption] = useState(null);
  const [elevatedScheduleOption, setElevatedScheduleOption] = useState(null);
  const [isSentSuccess, setIsSentSuccess] = useState(false);

  // Responsive scale observer: exactly matches OmnichannelLeadCaptureVisual
  useEffect(() => {
    if (!containerRef.current) return;
    const handleResize = () => {
      if (!containerRef.current) return;
      const width = containerRef.current.clientWidth;
      const baseWidth = 717;
      if (width < baseWidth && width > 0) {
        setScale(width / baseWidth);
      } else {
        setScale(1);
      }
    };

    handleResize();
    const observer = new ResizeObserver(handleResize);
    observer.observe(containerRef.current);
    window.addEventListener("resize", handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Multi-step staged workflow orchestration (Normal, natural & balanced pace):
  useEffect(() => {
    let tRightSync, tNext, tSelectWa, tDrop, tProg1, tProgInterval, tKpi, tContacts, tSelectContacts;

    // 1. Natural delay: Left step activates immediately, then Right follows after 300ms (for steps 1, 2, 3)
    if (activeStep !== 0) {
      tRightSync = setTimeout(() => {
        setRightStep(activeStep);
      }, 300);
    } else {
      setRightStep(0);
    }

    if (activeStep === 0) {
      // Step 1: Choose Channels (Total: 3.5s)
      setIsWaSelected(false);

      // Animate WhatsApp being selected after 800ms
      tSelectWa = setTimeout(() => {
        setIsWaSelected(true);
      }, 800);

      // Held for 3.5s so user can view selection naturally
      tNext = setTimeout(() => {
        setActiveStep(1);
      }, 3500);
    } else if (activeStep === 1) {
      // Step 2: Select Contacts (Total: 4.0s)
      setSelectedContactIds([]);
      setElevatedContactId(null);

      const contactIds = ["c1", "c2", "c3", "c4", "c5"];
      const stepTimeouts = [];

      // Sequentially elevate each contact ("thoda ubhar"), select it, then return to normal selected state
      contactIds.forEach((id, index) => {
        const tElevate = setTimeout(() => {
          setElevatedContactId(id);
          setSelectedContactIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
        }, 500 + index * 280);
        stepTimeouts.push(tElevate);

        const tSettle = setTimeout(() => {
          setElevatedContactId((prev) => (prev === id ? null : prev));
        }, 500 + index * 280 + 200);
        stepTimeouts.push(tSettle);
      });

      // Hold all selected contacts for 2.1 seconds, then advance to Step 3
      tNext = setTimeout(() => {
        setActiveStep(2);
      }, 500 + contactIds.length * 280 + 2100);

      return () => {
        if (tRightSync) clearTimeout(tRightSync);
        clearTimeout(tNext);
        stepTimeouts.forEach(clearTimeout);
      };
    } else if (activeStep === 2) {
      // Step 3: Select a Template (Total: 4.8s - generous time to read table & badges)
      setSelectedTemplateId(null);
      setElevatedTemplateId(null);

      // 1. Give 900ms to view the template list, then elevate ("ubhar") & select the first template
      const tElevate = setTimeout(() => {
        setElevatedTemplateId("tmpl_1");
        setSelectedTemplateId("tmpl_1");
      }, 900);

      // 2. Settle back smoothly to active selected state after 650ms elevation
      const tSettle = setTimeout(() => {
        setElevatedTemplateId(null);
      }, 1550);

      // 3. Hold selected template state with solid green border for 3.25s, then advance to Step 4
      tNext = setTimeout(() => {
        setActiveStep(3);
      }, 4800);

      return () => {
        if (tRightSync) clearTimeout(tRightSync);
        clearTimeout(tElevate);
        clearTimeout(tSettle);
        clearTimeout(tNext);
      };
    } else if (activeStep === 3) {
      // Step 4: Schedule & Send (Total: 9.8s - generous time on radio selection & success state)
      setScheduleOption(null);
      setElevatedScheduleOption(null);
      setIsSentSuccess(false);

      // 1. Give 1.4s to view initial unselected options, then animate selection with elevation ("ubhar")
      const tSelect = setTimeout(() => {
        setScheduleOption("immediate");
        setElevatedScheduleOption("immediate");
      }, 1400);

      // 2. Settle back smoothly to active selected state after 800ms elevation
      const tSettle = setTimeout(() => {
        setElevatedScheduleOption(null);
      }, 2200);

      // 3. Hold active selected option clearly for 2.6s (total 4.8s on radio cards), then show pulsing success state
      const tSuccess = setTimeout(() => {
        setIsSentSuccess(true);
      }, 4800);

      // 4. Hold success state for 5.0s so user can comfortably watch the pulsing screen, then loop back to Step 0
      tNext = setTimeout(() => {
        setRightStep(0);
        setActiveStep(0);
        setIsSentSuccess(false);
        setScheduleOption(null);
        setElevatedScheduleOption(null);
      }, 9800);

      return () => {
        if (tRightSync) clearTimeout(tRightSync);
        clearTimeout(tSelect);
        clearTimeout(tSettle);
        clearTimeout(tSuccess);
        clearTimeout(tNext);
      };
    }

    return () => {
      clearTimeout(tRightSync);
      clearTimeout(tNext);
      clearTimeout(tSelectWa);
    };
  }, [activeStep]);

  const steps = [
    {
      num: 1,
      title: "Choose Channels",
      desc: "Select channels",
    },
    {
      num: 2,
      title: "Select Contacts",
      desc: "Import audience via CSV",
    },
    {
      num: 3,
      title: "Select a Template",
      desc: "Choose from templates",
    },
    {
      num: 4,
      title: "Schedule & Send",
      desc: "Send at specific time",
    },
  ];

  const chooseChannelsList = [
    {
      id: "wa",
      name: "WhatsApp",
      subtitle: "Official Cloud API",
      Icon: FaWhatsapp,
      color: "#25D366",
      darkBorder: "#16A34A",
      bgTint: "#F0FDF4",
    },
    {
      id: "ig",
      name: "Instagram",
      subtitle: "DMs & Comments",
      Icon: FaInstagram,
      color: "#E1306C",
      darkBorder: "#BE185D",
      bgTint: "#FDF2F8",
    },
    {
      id: "fb",
      name: "Messenger",
      subtitle: "Direct messages",
      Icon: FaFacebookMessenger,
      color: "#0084FF",
      darkBorder: "#1D4ED8",
      bgTint: "#EFF6FF",
    },
    {
      id: "sms",
      name: "SMS",
      subtitle: "Text messages",
      Icon: MessageSquare,
      color: "#EA580C",
      darkBorder: "#C2410C",
      bgTint: "#FFF7ED",
    },
    {
      id: "em",
      name: "Email",
      subtitle: "Form submissions",
      Icon: FaEnvelope,
      color: "#EAB308",
      darkBorder: "#B45309",
      bgTint: "#FEFCE8",
    },
    {
      id: "li",
      name: "LinkedIn",
      subtitle: "Lead gen forms",
      Icon: FaLinkedinIn,
      color: "#0A66C2",
      darkBorder: "#0369A1",
      bgTint: "#EFF6FF",
    },
  ];

  return (
    <div className="h-full flex flex-col justify-start rounded-[16px] border border-slate-200/80 bg-gradient-to-br from-[#FAFCFF] via-[#F8FAFC] to-[#F1F5F9]/60 pt-4 sm:pt-7 lg:pt-8 px-2 sm:px-5 lg:px-6 pb-2.5 sm:pb-5 lg:pb-6 shadow-xs relative overflow-hidden">
      {/* Top Header Row: Title & Subtitle (matching Omnichannel Lead Capture style) */}
      <div className="w-full max-w-[717px] mx-auto text-center mt-0">
        <h3 className="mt-0! mb-0! text-[16px]! sm:text-[21px]! lg:text-[23px]! font-extrabold! tracking-tight! text-[#071B4D]! leading-tight! text-center!">
          Broadcast & Re-Targeting
        </h3>
        <p className="mt-2! sm:mt-3! mb-0! text-[12.5px]! sm:text-[14.5px]! lg:text-[15.5px]! text-slate-500! font-normal! leading-relaxed! text-center! max-w-[550px]! mx-auto!">
          Send template broadcasts, then push non-responders back to Meta and Google as custom audiences.
        </p>
      </div>

      {/* Top Section: 3 KPI Cards (100% matched spacing, styling & font sizes with first Omnichannel card) */}
      <div className="w-full max-w-[717px] mx-auto grid grid-cols-3 gap-2 sm:gap-3 lg:gap-[14px] mt-4.5 sm:mt-7 lg:mt-8">
        {IMPACT_METRICS.map((kpi) => {
          const IconComp = kpi.Icon;
          return (
            <div
              key={kpi.title}
              style={{
                backgroundColor: kpi.iconBg,
                borderColor: `${kpi.iconColor}28`,
              }}
              className="group relative rounded-xl sm:rounded-2xl border p-1.5 sm:p-3 lg:p-3.5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              {/* Top: Icon + Change Badge */}
              <div className="flex items-center justify-between gap-1">
                <div
                  className="w-6 h-6 sm:w-8 sm:h-8 rounded-[9px] sm:rounded-xl flex items-center justify-center shrink-0 shadow-2xs bg-white border"
                  style={{
                    color: kpi.iconColor,
                    borderColor: `${kpi.iconColor}25`,
                  }}
                >
                  <IconComp size={12} className="sm:hidden" />
                  <IconComp size={16} className="hidden sm:block" />
                </div>
                <span
                  className="inline-flex items-center gap-0.5 text-[8px] sm:text-[10.5px] font-bold px-1 sm:px-2 py-0.5 rounded-full border shadow-2xs shrink-0 tracking-tight bg-white/95 text-emerald-700 border-emerald-200/70"
                >
                  {kpi.change}
                </span>
              </div>

              {/* Middle: Horizontal Comparison Graph (Centered, compact gap between Before and After) */}
              <div className="my-1 sm:my-1.5 lg:my-2 flex flex-col items-center justify-center gap-[2.5px] sm:gap-[4px] w-full">
                {/* Before Row (Red for high-contrast Before vs After comparison) */}
                <div className="flex items-center justify-center gap-1.5 sm:gap-2 w-full">
                  <span className="text-[7px] sm:text-[9.5px] text-red-500 font-bold w-7 sm:w-9 text-right shrink-0">
                    Before
                  </span>
                  <div className="w-6 min-[380px]:w-8 sm:w-9 lg:w-11 h-1.5 sm:h-2 bg-red-100/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-red-500 rounded-full transition-all duration-500"
                      style={{ width: `${kpi.beforeWidth}%` }}
                    />
                  </div>
                  <span className="text-[7.5px] sm:text-[9.5px] font-extrabold text-red-600 min-w-[24px] sm:min-w-[32px] text-left">
                    {kpi.beforeVal}
                  </span>
                </div>

                {/* After Row (Consistently Green for all metrics) */}
                <div className="flex items-center justify-center gap-1.5 sm:gap-2 w-full">
                  <span className="text-[7px] sm:text-[9.5px] font-bold w-7 sm:w-9 text-right shrink-0 text-emerald-600">
                    After
                  </span>
                  <div className="w-6 min-[380px]:w-8 sm:w-9 lg:w-11 h-1.5 sm:h-2 rounded-full overflow-hidden bg-emerald-100/80">
                    <div
                      className="h-full rounded-full transition-all duration-500 bg-emerald-500"
                      style={{ width: `${kpi.afterWidth}%` }}
                    />
                  </div>
                  <span className="text-[7.5px] sm:text-[9.5px] font-black min-w-[24px] sm:min-w-[32px] text-left text-emerald-600">
                    {kpi.afterVal}
                  </span>
                </div>
              </div>

              {/* Bottom: Title Label (Centered) */}
              <div className="text-[8.5px] sm:text-[12.5px] lg:text-[13.5px] font-medium text-slate-500 tracking-tight text-center leading-tight truncate w-full">
                {kpi.title}
              </div>
            </div>
          );
        })}
      </div>

      {/* Responsive Scaled Showcase Wrapper (Height h-[425px] identical to OmnichannelLeadCaptureVisual) */}
      <div
        ref={containerRef}
        className="mt-2 sm:mt-5 lg:mt-6 mb-2.5 sm:mb-0 w-full flex justify-center relative overflow-hidden"
        style={{ height: scale < 1 ? `${Math.round(445 * scale)}px` : "auto" }}
      >
        <div
          style={{
            transform: scale < 1 ? `scale(${scale})` : "none",
            transformOrigin: "top center",
            width: "717px",
          }}
          className="grid grid-cols-3 gap-2 sm:gap-3 lg:gap-[14px] shrink-0 select-none"
        >
          {/* Left Box (col-span-1, matching KPI Card 1): Campaign Workflow Stepper */}
          <div className="col-span-1 h-[425px] bg-white rounded-[16px] border border-slate-100/90 p-3.5 shadow-sm flex flex-col min-w-0">
            {/* Header */}
            <div className="flex items-center pb-2 border-b border-slate-100 h-[34px] shrink-0">
              <span className="text-[14.5px] font-extrabold text-[#071B4D]">
                Campaign Setup
              </span>
            </div>

            {/* Stepper with Connecting Line between Numbers (balanced top spacing & step gaps) */}
            <div className="flex flex-col gap-3.5 mt-4">
              {steps.map((st, i) => {
                const isActive = activeStep === i;
                const isCompleted = i < activeStep;
                return (
                  <div
                    key={st.num}
                    className="h-[60px] flex items-center gap-2 sm:gap-2.5 relative"
                  >
                    {/* Left Column: Avatar Dot & Connecting Line (OUTSIDE the card) */}
                    <div className="relative flex flex-col items-center justify-center shrink-0 w-7 h-full">
                      {/* Connecting Line downwards to next dot */}
                      {i < steps.length - 1 && (
                        <div
                          style={{ height: "calc(100% + 14px)" }}
                          className={`absolute top-1/2 left-1/2 -translate-x-1/2 w-0 border-l-2 z-0 transition-all duration-500 ${
                            activeStep > i
                              ? "border-solid border-emerald-500"
                              : "border-dotted border-slate-300"
                          }`}
                        />
                      )}

                      {/* Circular Avatar Dot (sits on top of the line) */}
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 relative z-10 ${
                          isCompleted
                            ? "bg-emerald-500 text-white shadow-xs"
                            : isActive
                            ? "bg-[#2563EB] text-white shadow-md shadow-blue-500/30 scale-105"
                            : "bg-white border-2 border-slate-300 text-slate-600 font-bold"
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 size={15} className="text-white stroke-[2.5]" />
                        ) : (
                          <span className="font-extrabold text-[11px]">{st.num}</span>
                        )}
                      </div>
                    </div>

                    {/* Right Column: Step Card (Automatic live progression indicator) */}
                    <div
                      className={`flex-1 min-w-0 h-[60px] px-2.5 sm:px-3 py-2 rounded-xl flex flex-col justify-center transition-all duration-300 pointer-events-none select-none ${
                        isActive
                          ? "bg-[#EFF6FF] border-2 border-[#2563EB] shadow-[0_4px_16px_rgba(37,99,235,0.18)] scale-[1.01] z-20"
                          : "bg-white border border-slate-100/90 shadow-2xs"
                      }`}
                    >
                      <span
                        className={`block text-[12px] font-extrabold leading-snug transition-colors truncate ${
                          isActive
                            ? "text-[#2563EB]"
                            : "text-[#071B4D]"
                        }`}
                      >
                        {st.title}
                      </span>
                      <span className="block text-[9.5px] text-slate-400 font-medium leading-snug mt-0.5 truncate">
                        {st.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Box (col-span-2, matching KPI Cards 2 & 3): Dynamic Step Showcase */}
          <div className="col-span-2 h-[425px] bg-white rounded-[16px] border border-slate-100/90 p-3.5 shadow-sm flex flex-col justify-between relative overflow-hidden min-w-0">
            {/* ========================================================================= */}
            {/* STEP 1: CHOOSE CHANNELS (TOP-ALIGNED, 2 PER LINE, ANIMATED SELECTION)       */}
            {/* ========================================================================= */}
            {rightStep === 0 && (
              <div className="flex-1 flex flex-col justify-start h-full animate-in fade-in duration-300">
                {/* Header */}
                <div className="flex items-center pb-2 border-b border-slate-100 h-[34px] shrink-0">
                  <span className="text-[14.5px] font-extrabold text-[#071B4D]">
                    Choose Channels
                  </span>
                </div>

                {/* Top-aligned Content Area */}
                <div className="pt-3.5">
                  <div className="flex items-center justify-between mb-3 px-0.5">
                    <span className="text-[12px] font-semibold text-slate-500">
                      Select broadcast channels
                    </span>
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border transition-all duration-300 ${
                        isWaSelected
                          ? "text-emerald-700 bg-emerald-50 border-emerald-200/80 scale-100 opacity-100"
                          : "text-slate-400 bg-slate-50 border-slate-200/60 scale-95 opacity-70"
                      }`}
                    >
                      {isWaSelected ? "1 Channel Selected" : "0 Selected"}
                    </span>
                  </div>

                  {/* 2 Channels Per Line Grid (Top-aligned, grid-cols-2) */}
                  <div className="grid grid-cols-2 gap-3">
                    {chooseChannelsList.map((ch) => {
                      const Icon = ch.Icon;
                      const isSelected = ch.id === "wa" && isWaSelected;
                      return (
                        <div
                          key={ch.id}
                          className={`h-[58px] px-3 rounded-xl flex items-center gap-2.5 transition-all duration-300 select-none ${
                            isSelected
                              ? "bg-emerald-50/80 border-2 border-emerald-500 shadow-[0_4px_16px_rgba(16,185,129,0.22)] scale-[1.02] z-20"
                              : "bg-white border border-slate-200/90 shadow-2xs hover:border-slate-300"
                          }`}
                        >
                          {/* Checkbox in front */}
                          <div
                            className={`w-4.5 h-4.5 rounded-[5px] border flex items-center justify-center shrink-0 transition-all duration-300 ${
                              isSelected
                                ? "bg-emerald-500 border-emerald-500 text-white shadow-xs scale-105"
                                : "border-slate-300 bg-white"
                            }`}
                          >
                            {isSelected && (
                              <Check
                                size={12}
                                className="stroke-[3] animate-in zoom-in-75 duration-200"
                              />
                            )}
                          </div>

                          {/* Light Background + Original Icon (Omnichannel style) */}
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-2xs transition-colors"
                            style={{
                              backgroundColor: ch.bgTint,
                              color: ch.color,
                            }}
                          >
                            <Icon size={16} />
                          </div>

                          {/* Channel Name & Subtitle */}
                          <div className="min-w-0">
                            <div
                              className={`text-[12.5px] leading-tight truncate transition-colors text-slate-900 ${
                                isSelected ? "font-extrabold" : "font-bold"
                              }`}
                            >
                              {ch.name}
                            </div>
                            <div
                              className={`text-[10px] leading-tight truncate mt-0.5 font-medium transition-colors ${
                                isSelected ? "text-emerald-600 font-semibold" : "text-slate-400"
                              }`}
                            >
                              {ch.subtitle}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ========================================================================= */}
            {/* STEP 2: SELECT CONTACTS */}
            {/* ========================================================================= */}
            {rightStep === 1 && (
              <div className="flex-1 flex flex-col justify-between h-full animate-in fade-in duration-300">
                {/* Header */}
                <div className="flex items-center pb-2 border-b border-slate-100 h-[34px] shrink-0">
                  <span className="text-[14.5px] font-extrabold text-[#071B4D]">
                    Select Contacts
                  </span>
                </div>

                {/* Main Interactive Stage: Contact Cards Only (No Scrollbar, Clean Fit, No Clipping) */}
                <div className="w-full flex-1 flex flex-col pt-3.5 pb-0.5 animate-in fade-in duration-300">
                  {/* Search Bar + Filter Button + Triple Dots */}
                  <div className="flex items-center gap-2 mb-3 shrink-0">
                    <div
                      className="flex-1 h-[32px] bg-white border border-slate-200/90 rounded-lg px-2.5 flex items-center gap-2 shadow-2xs"
                      style={{ borderRadius: "8px", height: "32px" }}
                    >
                      <Search size={12} className="text-slate-400 shrink-0" />
                      <span
                        className="text-[12px] text-slate-400 font-normal truncate select-none"
                        style={{ fontSize: "12px", fontWeight: 400 }}
                      >
                        Search contacts by name or phone...
                      </span>
                    </div>
                    <button
                      type="button"
                      className="h-[32px] px-2.5 rounded-lg border border-slate-200/90 bg-white hover:bg-slate-50 flex items-center gap-1.5 shadow-2xs cursor-pointer shrink-0 transition-colors"
                      style={{ borderRadius: "8px", height: "32px" }}
                    >
                      <Filter size={12} className="text-slate-400" />
                      <span
                        className="text-[12px] text-slate-500 font-normal"
                        style={{ fontSize: "12px", fontWeight: 400 }}
                      >
                        Filter
                      </span>
                    </button>
                    <button
                      type="button"
                      className="h-[32px] w-[32px] rounded-lg border border-slate-200/90 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-400 shadow-2xs cursor-pointer shrink-0 transition-colors"
                      style={{ borderRadius: "8px", height: "32px", width: "32px" }}
                      title="More options"
                    >
                      <MoreVertical size={13} className="text-slate-400" />
                    </button>
                  </div>

                  {/* 5 Rectangular Contact Cards */}
                  <div className="flex flex-col gap-2">
                    {AUDIENCE_CONTACTS.map((contact) => {
                      const isSelected = selectedContactIds.includes(contact.id);
                      const isElevated = elevatedContactId === contact.id;
                      return (
                        <div
                          key={contact.id}
                          onClick={() => {
                            if (selectedContactIds.includes(contact.id)) {
                              setSelectedContactIds((prev) =>
                                prev.filter((id) => id !== contact.id)
                              );
                              setElevatedContactId(null);
                            } else {
                              setSelectedContactIds((prev) => [...prev, contact.id]);
                              setElevatedContactId(contact.id);
                              setTimeout(() => {
                                setElevatedContactId((prev) =>
                                  prev === contact.id ? null : prev
                                );
                              }, 350);
                            }
                          }}
                          style={{
                            borderColor: isSelected ? "#00A884" : "#E2E8F0",
                            borderWidth: "1.5px",
                            borderStyle: "solid",
                            backgroundColor: isSelected ? "#F0FDF4" : "#FFFFFF",
                            borderRadius: "12px",
                          }}
                          className={`px-3.5 py-2 flex items-center justify-between transition-all duration-300 cursor-pointer shadow-xs ${
                            isElevated
                              ? "-translate-y-1 z-10"
                              : "translate-y-0"
                          }`}
                        >
                          {/* Left: Checkbox in front + Initials Avatar + Name & Details */}
                          <div className="flex items-center gap-2.5 min-w-0">
                            {/* Checkbox option in front */}
                            <div
                              className={`w-4.5 h-4.5 rounded-[5px] border flex items-center justify-center transition-all duration-200 shrink-0 ${
                                isSelected
                                  ? "bg-[#00A884] border-[#00A884] text-white shadow-2xs scale-105"
                                  : "border-slate-300 bg-white"
                              }`}
                            >
                              {isSelected && <Check size={11} className="stroke-[3]" />}
                            </div>

                            {/* Initials Avatar */}
                            <div
                              className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-[12.5px] shrink-0 shadow-2xs ${contact.avatarBg}`}
                            >
                              {contact.initials}
                            </div>

                            {/* Contact Details */}
                            <div className="min-w-0">
                              <div className="text-[12.5px] font-bold text-slate-800 leading-tight truncate">
                                {contact.name}
                              </div>
                              <div className="text-[10px] text-slate-400 font-medium leading-tight mt-0.5 truncate">
                                {contact.phone} · {contact.city}
                              </div>
                            </div>
                          </div>

                          {/* Right: WhatsApp Opt-in */}
                          <div className="flex items-center gap-2 shrink-0">
                            <div className="w-5.5 h-5.5 rounded-full bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-[#25D366] shadow-2xs">
                              <FaWhatsapp size={12} />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ========================================================================= */}
            {/* STEP 3: SELECT A TEMPLATE (SEARCH + FILTER + TEMPLATES TABLE WITH RADIO) */}
            {/* ========================================================================= */}
            {rightStep === 2 && (
              <div className="flex-1 flex flex-col justify-between h-full">
                {/* Header */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 h-[34px] shrink-0">
                  <span className="text-[14.5px] font-extrabold text-[#071B4D]">
                    Select a Template
                  </span>
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border transition-all duration-300 ${
                      selectedTemplateId
                        ? "text-emerald-700 bg-emerald-50 border-emerald-200/80"
                        : "text-slate-400 bg-slate-50 border-slate-200/60"
                    }`}
                  >
                    {selectedTemplateId ? "1 Template Selected" : "0 Selected"}
                  </span>
                </div>

                {/* Main Interactive Stage: Search Row + 5 Template Cards */}
                <div className="w-full flex-1 flex flex-col pt-3.5 pb-0.5">
                  {/* Search Bar + Filter Button + Triple Dots */}
                  <div className="flex items-center gap-2 mb-3 shrink-0">
                    <div
                      className="flex-1 h-[32px] bg-white border border-slate-200/90 rounded-lg px-2.5 flex items-center gap-2 shadow-2xs"
                      style={{ borderRadius: "8px", height: "32px" }}
                    >
                      <Search size={12} className="text-slate-400 shrink-0" />
                      <span
                        className="text-[12px] text-slate-400 font-normal truncate select-none"
                        style={{ fontSize: "12px", fontWeight: 400 }}
                      >
                        Search templates by name or ID...
                      </span>
                    </div>
                    <button
                      type="button"
                      className="h-[32px] px-2.5 rounded-lg border border-slate-200/90 bg-white hover:bg-slate-50 flex items-center gap-1.5 shadow-2xs cursor-pointer shrink-0 transition-colors"
                      style={{ borderRadius: "8px", height: "32px" }}
                    >
                      <Filter size={12} className="text-slate-400" />
                      <span
                        className="text-[12px] text-slate-500 font-normal"
                        style={{ fontSize: "12px", fontWeight: 400 }}
                      >
                        Filter
                      </span>
                    </button>
                    <button
                      type="button"
                      className="h-[32px] w-[32px] rounded-lg border border-slate-200/90 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-400 shadow-2xs cursor-pointer shrink-0 transition-colors"
                      style={{ borderRadius: "8px", height: "32px", width: "32px" }}
                      title="More options"
                    >
                      <MoreVertical size={13} className="text-slate-400" />
                    </button>
                  </div>

                  {/* 5 Template Cards */}
                  <div className="flex flex-col gap-2">
                    {TEMPLATES_LIST.map((tmpl) => {
                      const isSelected = selectedTemplateId === tmpl.id;
                      const isElevated = elevatedTemplateId === tmpl.id;
                      return (
                        <div
                          key={tmpl.id}
                          onClick={() => {
                            if (selectedTemplateId === tmpl.id) {
                              setSelectedTemplateId(null);
                              setElevatedTemplateId(null);
                            } else {
                              setSelectedTemplateId(tmpl.id);
                              setElevatedTemplateId(tmpl.id);
                              setTimeout(() => {
                                setElevatedTemplateId((prev) =>
                                  prev === tmpl.id ? null : prev
                                );
                              }, 350);
                            }
                          }}
                          style={{
                            borderColor: isSelected ? "#00A884" : "#E2E8F0",
                            borderWidth: "1.5px",
                            borderStyle: "solid",
                            backgroundColor: isSelected ? "#F0FDF4" : "#FFFFFF",
                            borderRadius: "12px",
                          }}
                          className={`px-3.5 py-2 flex items-center justify-between transition-all duration-300 cursor-pointer shadow-xs ${
                            isElevated
                              ? "-translate-y-1 z-10"
                              : "translate-y-0"
                          }`}
                        >
                          {/* Left: Circular Radio + Name & ID */}
                          <div className="flex items-center gap-2.5 min-w-0">
                            {/* Circular Radio */}
                            <div
                              style={{
                                borderColor: isSelected ? "#00A884" : "#CBD5E1",
                                width: "18px",
                                height: "18px",
                                minWidth: "18px",
                                minHeight: "18px",
                                borderRadius: "50%",
                              }}
                              className="flex items-center justify-center shrink-0 transition-colors bg-white border-2"
                            >
                              {isSelected && (
                                <div
                                  style={{
                                    backgroundColor: "#00A884",
                                    width: "8px",
                                    height: "8px",
                                    minWidth: "8px",
                                    minHeight: "8px",
                                    borderRadius: "50%",
                                  }}
                                  className="shrink-0 transition-all duration-200"
                                />
                              )}
                            </div>

                            {/* Template Name & ID */}
                            <div className="min-w-0">
                              <div className="text-[12px] font-bold text-[#071B4D] leading-tight truncate">
                                {tmpl.name}
                              </div>
                              <div className="text-[9.5px] text-slate-400 font-mono leading-tight mt-0.5 truncate">
                                #{tmpl.templateId}
                              </div>
                            </div>
                          </div>

                          {/* Right: Category + Language + Approval Status Badges */}
                          <div className="flex items-center gap-1.5 shrink-0">
                            {/* Category Badge */}
                            <span
                              className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md border ${tmpl.categoryColor}`}
                            >
                              {tmpl.category}
                            </span>

                            {/* Language Badge */}
                            <span className="text-[9px] font-medium px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200/80">
                              {tmpl.language}
                            </span>

                            {/* Status Badge */}
                            {tmpl.status === "APPROVED" ? (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/80 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                                Approved
                              </span>
                            ) : (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200/80 flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                                Pending
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* ========================================================================= */}
            {/* STEP 4: SCHEDULE & SEND (Options -> Sent Successfully Pulsing State)     */}
            {/* ========================================================================= */}
            {rightStep === 3 && (
              <div className="flex-1 flex flex-col justify-between h-full">
                {/* Header */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 h-[34px] shrink-0">
                  <span className="text-[14.5px] font-extrabold text-[#071B4D]">
                    {isSentSuccess ? "Broadcast Dispatched" : "Schedule & Send"}
                  </span>
                </div>

                {!isSentSuccess ? (
                  /* Main Interactive Stage: Two Radio Choice Cards */
                  <div className="w-full flex-1 flex flex-col pt-3.5 pb-0.5 gap-2.5">
                    {/* Option 1: Send Immediately */}
                    {(() => {
                      const isSelected = scheduleOption === "immediate";
                      const isElevated = elevatedScheduleOption === "immediate";
                      return (
                        <div
                          onClick={() => {
                            if (scheduleOption === "immediate") {
                              setScheduleOption(null);
                              setElevatedScheduleOption(null);
                            } else {
                              setScheduleOption("immediate");
                              setElevatedScheduleOption("immediate");
                              setTimeout(() => {
                                setElevatedScheduleOption((prev) =>
                                  prev === "immediate" ? null : prev
                                );
                              }, 500);
                            }
                          }}
                          style={{
                            borderColor: isSelected ? "#00A884" : "#E2E8F0",
                            borderWidth: "1.5px",
                            borderStyle: "solid",
                            backgroundColor: isSelected ? "#F0FDF4" : "#FFFFFF",
                            borderRadius: "12px",
                          }}
                          className={`px-3.5 py-3 flex items-center justify-between transition-all duration-300 cursor-pointer shadow-xs ${
                            isElevated
                              ? "-translate-y-1 z-10"
                              : "translate-y-0"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {/* Radio button */}
                            <div
                              style={{
                                borderColor: isSelected ? "#00A884" : "#CBD5E1",
                                width: "18px",
                                height: "18px",
                                minWidth: "18px",
                                minHeight: "18px",
                                borderRadius: "50%",
                              }}
                              className="flex items-center justify-center shrink-0 transition-colors bg-white border-2"
                            >
                              {isSelected && (
                                <div
                                  style={{
                                    backgroundColor: "#00A884",
                                    width: "8px",
                                    height: "8px",
                                    minWidth: "8px",
                                    minHeight: "8px",
                                    borderRadius: "50%",
                                  }}
                                  className="shrink-0 transition-all duration-200"
                                />
                              )}
                            </div>

                            {/* Text Details */}
                            <div className="min-w-0">
                              <div className="text-[12.5px] font-bold text-[#071B4D] leading-tight">
                                Send Immediately
                              </div>
                              <div className="text-[10px] text-slate-400 font-normal leading-tight mt-0.5">
                                Broadcast will be sent as soon as you create it
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Option 2: Schedule for Later */}
                    {(() => {
                      const isSelected = scheduleOption === "later";
                      const isElevated = elevatedScheduleOption === "later";
                      return (
                        <div
                          onClick={() => {
                            if (scheduleOption === "later") {
                              setScheduleOption(null);
                              setElevatedScheduleOption(null);
                            } else {
                              setScheduleOption("later");
                              setElevatedScheduleOption("later");
                              setTimeout(() => {
                                setElevatedScheduleOption((prev) =>
                                  prev === "later" ? null : prev
                                );
                              }, 500);
                            }
                          }}
                          style={{
                            borderColor: isSelected ? "#00A884" : "#E2E8F0",
                            borderWidth: "1.5px",
                            borderStyle: "solid",
                            backgroundColor: isSelected ? "#F0FDF4" : "#FFFFFF",
                            borderRadius: "12px",
                          }}
                          className={`px-3.5 py-3 flex items-center justify-between transition-all duration-300 cursor-pointer shadow-xs ${
                            isElevated
                              ? "-translate-y-1 z-10"
                              : "translate-y-0"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {/* Radio button */}
                            <div
                              style={{
                                borderColor: isSelected ? "#00A884" : "#CBD5E1",
                                width: "18px",
                                height: "18px",
                                minWidth: "18px",
                                minHeight: "18px",
                                borderRadius: "50%",
                              }}
                              className="flex items-center justify-center shrink-0 transition-colors bg-white border-2"
                            >
                              {isSelected && (
                                <div
                                  style={{
                                    backgroundColor: "#00A884",
                                    width: "8px",
                                    height: "8px",
                                    minWidth: "8px",
                                    minHeight: "8px",
                                    borderRadius: "50%",
                                  }}
                                  className="shrink-0 transition-all duration-200"
                                />
                              )}
                            </div>

                            {/* Text Details */}
                            <div className="min-w-0">
                              <div className="text-[12.5px] font-bold text-[#071B4D] leading-tight">
                                Schedule for Later
                              </div>
                              <div className="text-[10px] text-slate-400 font-normal leading-tight mt-0.5">
                                Pick a specific date and time
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                ) : (
                  /* Success State: Pulsing Circle in Green and its Shades */
                  <div className="w-full flex-1 flex flex-col items-center justify-center py-4 select-none">
                    <style>{`
                      @keyframes greenPulseHalo {
                        0%, 100% {
                          transform: scale(1);
                          box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.15);
                        }
                        50% {
                          transform: scale(1.08);
                          box-shadow: 0 0 16px 4px rgba(16, 185, 129, 0.22);
                        }
                      }
                      @keyframes greenPulseMint {
                        0%, 100% {
                          transform: scale(1);
                          box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.15);
                        }
                        50% {
                          transform: scale(1.06);
                          box-shadow: 0 0 10px 3px rgba(52, 211, 153, 0.25);
                        }
                      }
                      @keyframes greenPulseInner {
                        0%, 100% {
                          transform: scale(1);
                        }
                        50% {
                          transform: scale(1.04);
                        }
                      }
                      @keyframes greenPulseCore {
                        0%, 100% {
                          transform: scale(1);
                          box-shadow: 0 2px 8px rgba(0, 168, 132, 0.3);
                        }
                        50% {
                          transform: scale(1.03);
                          box-shadow: 0 4px 14px rgba(0, 168, 132, 0.5);
                        }
                      }
                    `}</style>

                    {/* Multi-layered Concentric Pulsing Circles in Green and its Shades */}
                    <div className="relative flex items-center justify-center my-3 w-[96px] h-[96px]">
                      {/* Concentric Layer 1: Outer Soft Emerald Halo */}
                      <div
                        style={{
                          animation: "greenPulseHalo 2.6s ease-in-out infinite",
                          width: "84px",
                          height: "84px",
                          borderRadius: "50%",
                          backgroundColor: "#ECFDF5",
                          border: "1.5px solid #A7F3D0",
                        }}
                        className="absolute flex items-center justify-center pointer-events-none"
                      />

                      {/* Concentric Layer 2: Middle Mint Green Ring */}
                      <div
                        style={{
                          animation: "greenPulseMint 2.6s ease-in-out infinite",
                          width: "64px",
                          height: "64px",
                          borderRadius: "50%",
                          backgroundColor: "#D1FAE5",
                          border: "1.5px solid #6EE7B7",
                        }}
                        className="absolute flex items-center justify-center pointer-events-none"
                      />

                      {/* Concentric Layer 3: Inner Light Green Base */}
                      <div
                        style={{
                          animation: "greenPulseInner 2.6s ease-in-out infinite",
                          width: "48px",
                          height: "48px",
                          borderRadius: "50%",
                          backgroundColor: "#A7F3D0",
                          border: "1.5px solid #34D399",
                        }}
                        className="absolute flex items-center justify-center pointer-events-none"
                      />

                      {/* Concentric Layer 4: Center Brand Green Core */}
                      <div
                        style={{
                          animation: "greenPulseCore 2.6s ease-in-out infinite",
                          width: "34px",
                          height: "34px",
                          borderRadius: "50%",
                          backgroundColor: "#00A884",
                        }}
                        className="relative z-10 flex items-center justify-center text-white shadow-md shadow-[#00A884]/40"
                      >
                        <Check size={18} className="text-white stroke-[3]" />
                      </div>
                    </div>

                    {/* Headline (Font size exactly matching Schedule & Send title) */}
                    <div
                      style={{
                        fontSize: "12.5px",
                        fontWeight: 800,
                        color: "#071B4D",
                        lineHeight: 1.25,
                      }}
                      className="mt-3.5 mb-1 text-center tracking-normal"
                    >
                      Sent Successfully!
                    </div>

                    {/* Subtitle (Font size exactly matching Schedule & Send subtitle) */}
                    <div
                      style={{
                        fontSize: "10px",
                        fontWeight: 400,
                        color: "#94A3B8",
                        lineHeight: 1.4,
                      }}
                      className="text-center max-w-[270px]"
                    >
                      Broadcast dispatched instantly to all 5 selected contacts via WhatsApp Cloud API.
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BroadcastAndTargetingVisual;
