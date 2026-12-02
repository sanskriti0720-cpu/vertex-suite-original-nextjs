import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, Star } from "lucide-react";
import Link from "./AppLink";

export default function FeaturedInsight({ posts }) {
  const [index, setIndex] = useState(0);
  const featuredPosts = posts.slice(0, 3); // Top 3 as featured

  const next = () => setIndex((i) => (i + 1) % featuredPosts.length);
  const prev = () => setIndex((i) => (i - 1 + featuredPosts.length) % featuredPosts.length);

  const post = featuredPosts[index];

  return (
    <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-16 2xl:px-20 py-8">
      {/* Navigation Arrows */}
      <button
        onClick={prev}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 hidden h-12 w-12 items-center justify-center rounded-full border border-[#E2E8F3] bg-white shadow-sm text-[#071B4D] hover:bg-[#F8FAFC] lg:flex lg:left-2 xl:left-8"
      >
        <ChevronLeft size={24} strokeWidth={2} />
      </button>
      <button
        onClick={next}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 hidden h-12 w-12 items-center justify-center rounded-full border border-[#E2E8F3] bg-white shadow-sm text-[#071B4D] hover:bg-[#F8FAFC] lg:flex lg:right-2 xl:right-8"
      >
        <ChevronRight size={24} strokeWidth={2} />
      </button>

      <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-r from-[#F0F5FF] to-[#E0E7FF] shadow-[0_12px_40px_rgba(37,99,235,0.06)] min-h-[340px] border border-[#D1D5DB]/30">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col lg:flex-row items-center h-full"
          >
            {/* Content Side */}
            <div className="flex flex-col justify-center p-8 lg:p-14 lg:w-1/2 relative z-10">
              <span className="inline-flex items-center gap-1.5 text-[0.75rem] font-bold uppercase tracking-[0.1em] text-blue-600 mb-4">
                <Star size={14} className="fill-current" />
                Featured Insight
              </span>
              <h2 className="text-[1.8rem] md:text-[2.2rem] font-extrabold leading-[1.15] tracking-tight text-[#071B4D] mb-4">
                {post.title}
              </h2>
              <p className="text-[1rem] leading-[1.6] text-[#475569] mb-8 max-w-[500px]">
                {post.excerpt}
              </p>
              <div>
                <Link
                  to={`/blog/${post.id}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-[0.95rem] font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg shadow-blue-600/30"
                >
                  Read Full Article
                  <ArrowRight size={18} strokeWidth={2} />
                </Link>
              </div>
            </div>

            {/* Image Side */}
            <div className="hidden lg:flex lg:w-1/2 h-full items-center justify-center p-8 relative">
              <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-full scale-150"></div>
              <img
                src={post.image}
                alt={post.title}
                className="relative z-10 max-h-[300px] w-auto rounded-xl shadow-2xl object-cover mix-blend-multiply"
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Pagination Dots */}
        <div className="absolute bottom-6 left-8 lg:left-14 flex gap-2">
          {featuredPosts.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-blue-600" : "w-2.5 bg-blue-600/20"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
