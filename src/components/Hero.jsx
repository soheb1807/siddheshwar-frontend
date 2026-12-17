import React from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { BRAND_INFO } from "../data/content";

export default function Hero() {
  return (
    <section className="relative pt-8 pb-14 md:py-20 overflow-hidden bg-gradient-to-b from-[#FFF8F0] via-[#FDEBD0]/40 to-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#5C2C16]/10 border border-[#5C2C16]/20 text-[#5C2C16] text-xs md:text-sm font-bold mb-5">
            <Sparkles size={14} className="text-[#D9232E]" />
            {BRAND_INFO.outletsCount}+ Successful Outlets Across India
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#3E1C0A] leading-tight">
            India’s Favourite <br />
            <span className="text-[#D9232E]">Jaggery Tea</span> Franchise
          </h1>

          <p className="mt-4 text-sm sm:text-base md:text-lg text-[#5C2C16]/90 max-w-xl mx-auto lg:mx-0">
            Start your own profitable tea business with low investment,
            authentic taste, and full end-to-end brand support.
          </p>

          {/* Trust Pills */}
          <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-2.5 text-xs sm:text-sm font-semibold text-[#3E1C0A]">
            <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full shadow-sm border border-[#E5A93C]/30">
              <CheckCircle2 size={15} className="text-green-600" /> 0% Franchise
              Fee
            </span>
            <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full shadow-sm border border-[#E5A93C]/30">
              <CheckCircle2 size={15} className="text-green-600" /> 0% Royalty
            </span>
            <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full shadow-sm border border-[#E5A93C]/30">
              <CheckCircle2 size={15} className="text-green-600" /> 50% Profit
              Margin
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <a
              href="#enquiry"
              className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#D9232E] text-white font-bold text-sm md:text-base shadow-lg hover:bg-[#b81b25] transition"
            >
              Apply for Franchise <ArrowRight size={18} />
            </a>
            <a
              href="#setup-kit"
              className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#5C2C16] font-bold text-sm md:text-base border-2 border-[#5C2C16]/20 hover:border-[#5C2C16] transition"
            >
              View Setup Kit
            </a>
          </div>
        </motion.div>

        {/* Right 3D Visual Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <Tilt
            tiltMaxAngleX={12}
            tiltMaxAngleY={12}
            scale={1.03}
            className="w-full max-w-md"
          >
            <div className="relative rounded-3xl bg-gradient-to-br from-[#5C2C16] to-[#3E1C0A] p-6 sm:p-8 text-white shadow-2xl border border-[#E5A93C]/40">
              {/* Floating Offer Badge */}
              <div className="absolute -top-4 -right-2 sm:-right-4 bg-[#E5A93C] text-[#3E1C0A] font-extrabold text-xs sm:text-sm px-4 py-2 rounded-full shadow-lg rotate-3 z-10">
                ₹25,000 FREE Stock!
              </div>

              <div className="flex flex-col items-center text-center">
                {/* Full-Cover Floating Hero Cup Image */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3,
                    ease: "easeInOut",
                  }}
                  className="w-full h-56 sm:h-64 mb-4 overflow-hidden rounded-2xl border border-[#E5A93C]/30 shadow-lg"
                >
                  <img
                    src="/images/hero-cup.png"
                    alt="Shri Siddheshwar Jaggery Tea"
                    className="w-full h-full object-cover object-center"
                  />
                </motion.div>

                <h2 className="text-2xl font-extrabold text-[#E5A93C] mt-1">
                  Complete Turnkey Setup
                </h2>
                <p className="text-xs sm:text-sm text-[#FFF8F0]/80 mt-2">
                  Includes SS Counter, LED Board, Commercial Stove, Utensils,
                  50+ Cups & Free Transport.
                </p>

                <div className="grid grid-cols-3 gap-3 w-full mt-6 pt-5 border-t border-white/15">
                  <div>
                    <span className="block text-xl sm:text-2xl font-extrabold text-[#E5A93C]">
                      125+
                    </span>
                    <span className="text-[11px] text-white/75">Outlets</span>
                  </div>
                  <div>
                    <span className="block text-xl sm:text-2xl font-extrabold text-[#E5A93C]">
                      50%
                    </span>
                    <span className="text-[11px] text-white/75">Margin</span>
                  </div>
                  <div>
                    <span className="block text-xl sm:text-2xl font-extrabold text-[#E5A93C]">
                      15 Days
                    </span>
                    <span className="text-[11px] text-white/75">Launch</span>
                  </div>
                </div>
              </div>
            </div>
          </Tilt>
        </motion.div>
      </div>
    </section>
  );
}
