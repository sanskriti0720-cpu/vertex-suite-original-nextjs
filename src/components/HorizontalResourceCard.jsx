import React from "react";
import Link from "./AppLink";
import { Clock3, Globe2, CalendarDays, ArrowRight } from "lucide-react";
import { FaWhatsapp, FaRobot, FaEnvelope, FaRegComments, FaUniversity } from "react-icons/fa";

const CATEGORY_STYLES = {
  WhatsApp: { bg: "bg-[#F0FDF4]", text: "text-[#16a34a]", icon: FaWhatsapp },
  Email: { bg: "bg-[#FEF9C3]", text: "text-[#ca8a04]", icon: FaEnvelope },
  Government: { bg: "bg-[#FFEDD5]", text: "text-[#ea580c]", icon: FaUniversity },
  "RCS & SMS": { bg: "bg-[#EFF6FF]", text: "text-[#2563eb]", icon: FaRegComments },
  "Chatbots & AI": { bg: "bg-[#E0F2FE]", text: "text-[#0284c7]", icon: FaRobot },
  Payments: { bg: "bg-[#FCE7F3]", text: "text-[#db2777]", icon: FaUniversity },
  "Product Updates": { bg: "bg-[#F3F4F6]", text: "text-[#4b5563]", icon: FaRegComments },
};

export default function HorizontalResourceCard({ post }) {
  const style = CATEGORY_STYLES[post.category] || { bg: "bg-gray-100", text: "text-gray-500", icon: FaRegComments };
  const Icon = style.icon;

  return (
    <Link
      to={`/blog/${post.id}`}
      className="group flex h-full overflow-hidden rounded-[16px] border border-[#E2E8F3] bg-white no-underline! shadow-[0_4px_16px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#CBD5E1] hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)]"
    >
      {/* LEFT SIDE - Icon Block */}
      <div className={`relative flex w-[120px] shrink-0 flex-col items-center justify-center ${style.bg} sm:w-[130px]`}>
        <div className="absolute left-3 top-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.05em] text-[#334155] shadow-sm backdrop-blur-sm">
            {post.type}
          </span>
        </div>
        <Icon className={`text-[3.2rem] ${style.text} transition-transform duration-300 group-hover:scale-110`} />
      </div>

      {/* RIGHT SIDE - Content Block */}
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5 relative">
        <span className={`text-[0.65rem] font-bold uppercase tracking-[0.08em] ${style.text}`}>
          {post.category}
        </span>
        <h3 className="mt-1! mb-1.5! line-clamp-2 text-[0.92rem]! font-extrabold! leading-[1.35]! tracking-tight! text-[#071B4D]! transition-colors duration-200 group-hover:text-blue-700!">
          {post.title}
        </h3>
        <p className="!mb-4 line-clamp-2 text-[0.78rem]! leading-[1.5]! text-[#64748b]!">
          {post.excerpt}
        </p>

        {/* Meta */}
        <div className="mt-auto flex flex-wrap items-center gap-2.5 text-[0.7rem] font-medium text-[#8494AD] pr-6">
          <span className="inline-flex items-center gap-1">
            <CalendarDays size={12} strokeWidth={2.2} />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock3 size={12} strokeWidth={2.2} />
            {post.readTime}
          </span>
          <span className="inline-flex items-center gap-1">
            <Globe2 size={12} strokeWidth={2.2} />
            {post.language}
          </span>
        </div>

        {/* Action button */}
        <div className="absolute bottom-4 right-4 flex h-6 w-6 items-center justify-center rounded-full bg-[#F1F5F9] text-[#64748b] transition-all duration-300 group-hover:bg-[#E2E8F3] group-hover:text-blue-700">
          <ArrowRight size={12} strokeWidth={2.5} className="-rotate-45" />
        </div>
      </div>
    </Link>
  );
}
