import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MessageSquare, Smartphone, Zap } from "lucide-react";
import Link from "./AppLink";

const slides = [
  {
    icon: MessageSquare,
    title: "Rich Media",
    text: "RCS supports high-res images, videos, and carousels right in the native message app.",
  },
  {
    icon: Zap,
    title: "Interactive",
    text: "Add suggested replies and action buttons to drive 3x higher engagement than SMS.",
  },
  {
    icon: Smartphone,
    title: "Verified Sender",
    text: "Build trust with a verified checkmark and branded profile on supported devices.",
  },
];

export default function MiniCarouselCard({ post }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="group relative mb-4 block break-inside-avoid overflow-hidden rounded-[16px] border border-[#E2E8F3] bg-[#F0FDF4] p-4 sm:p-5 shadow-[0_10px_28px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-green-600/30 max-sm:mb-0 max-sm:h-full">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[0.7rem] font-bold uppercase tracking-[0.08em] text-green-600">
          RCS Features
        </span>
        <div className="flex gap-1">
          {slides.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                i === index ? "bg-green-600" : "bg-green-200"
              }`}
            />
          ))}
        </div>
      </div>
      
      <div className="relative h-[120px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            {React.createElement(slides[index].icon, {
              size: 24,
              className: "text-green-600 mb-2",
            })}
            <h3 className="mt-1! mb-1.5! text-[1rem]! font-extrabold! leading-[1.3]! tracking-tight! text-[#071B4D]!">
              {slides[index].title}
            </h3>
            <p className="!mb-0 text-[0.85rem]! leading-[1.5]! text-[#64748b]!">
              {slides[index].text}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <Link
        to="/products/rcs"
        className="mt-2 inline-flex items-center gap-1.5 text-[0.8rem] font-bold text-green-600 transition-colors duration-200 hover:text-green-700"
      >
        Explore RCS API
        <ArrowRight size={14} strokeWidth={2.4} />
      </Link>
    </div>
  );
}
