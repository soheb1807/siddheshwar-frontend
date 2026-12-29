import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, Gift } from "lucide-react";
import { BRAND_INFO } from "../data/content";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] md:min-h-[92vh] w-full flex items-center overflow-hidden bg-[#FFF8F0]">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/images/hero-cup.png"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01] contrast-[1.05] saturate-[1.08]"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFF8F0]/35 via-transparent to-[#FFF8F0]/45 lg:bg-gradient-to-r lg:from-[#FFF8F0]/60 lg:via-[#FFF8F0]/20 lg:to-transparent" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-14 md:py-20">
        <div className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#E5A93C]/50 text-[#3E1C0A] text-xs sm:text-sm font-bold shadow-sm mb-5"
          >
            <Sparkles size={14} className="text-[#D9232E]" />
            <span>
              {BRAND_INFO?.outletsCount || "130"}+ Successful Outlets Across
              Karnataka
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#3E1C0A] leading-[1.1] tracking-tight drop-shadow-[0_2px_10px_rgba(255,248,240,0.9)]"
          >
            India&apos;s Favourite{" "}
            <span className="text-[#D9232E]">Jaggery Tea</span> Franchise
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-sm sm:text-base md:text-lg text-[#3E1C0A] font-semibold max-w-xl mx-auto lg:mx-0 leading-relaxed drop-shadow-[0_1px_6px_rgba(255,248,240,0.95)]"
          >
            Start your own profitable tea business with low investment,
            authentic taste, and complete end-to-end brand support.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 flex flex-wrap justify-center lg:justify-start gap-2.5 text-xs sm:text-sm font-bold text-[#3E1C0A]"
          >
            <span className="flex items-center gap-1.5 bg-white/85 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow-sm border border-[#E5A93C]/40">
              <CheckCircle2 size={15} className="text-emerald-600" /> 0%
              Franchise Fee
            </span>
            <span className="flex items-center gap-1.5 bg-white/85 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow-sm border border-[#E5A93C]/40">
              <CheckCircle2 size={15} className="text-emerald-600" /> 0% Royalty
            </span>
            <span className="flex items-center gap-1.5 bg-white/85 backdrop-blur-sm px-3.5 py-1.5 rounded-full shadow-sm border border-[#E5A93C]/40">
              <CheckCircle2 size={15} className="text-emerald-600" /> 50% Profit
              Margin
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
          >
            <a
              href="#enquiry"
              className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#D9232E] text-white font-bold text-sm md:text-base shadow-lg hover:bg-[#b81b25] hover:-translate-y-0.5 transition-all"
            >
              Apply for Franchise <ArrowRight size={18} />
            </a>
            <a
              href="#setup-kit"
              className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/90 text-[#3E1C0A] font-bold text-sm md:text-base border-2 border-[#3E1C0A]/15 hover:border-[#3E1C0A] shadow-sm transition-all"
            >
              View Setup Kit
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-10 p-4 sm:p-5 rounded-2xl bg-[#3E1C0A]/90 backdrop-blur-md text-white border border-[#E5A93C]/40 shadow-xl grid grid-cols-2 sm:grid-cols-4 gap-4 text-center"
          >
            <div className="flex flex-col items-center justify-center">
              <span className="inline-flex items-center gap-1 text-lg sm:text-xl font-extrabold text-[#E5A93C]">
                <Gift size={16} /> ₹25K
              </span>
              <span className="text-[11px] text-white/80">Free Stock</span>
            </div>
            <div className="flex flex-col items-center justify-center border-l border-white/15">
              <span className="text-lg sm:text-xl font-extrabold text-[#E5A93C]">
                {BRAND_INFO?.outletsCount || "130"}+
              </span>
              <span className="text-[11px] text-white/80">Outlets</span>
            </div>
            <div className="flex flex-col items-center justify-center sm:border-l border-white/15">
              <span className="text-lg sm:text-xl font-extrabold text-[#E5A93C]">
                50%
              </span>
              <span className="text-[11px] text-white/80">Margin</span>
            </div>
            <div className="flex flex-col items-center justify-center border-l border-white/15">
              <span className="text-lg sm:text-xl font-extrabold text-[#E5A93C]">
                15 Days
              </span>
              <span className="text-[11px] text-white/80">Launch</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
