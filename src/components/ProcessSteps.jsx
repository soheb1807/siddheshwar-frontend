import React from "react";
import Tilt from "react-parallax-tilt";
import { PROCESS_STEPS } from "../data/content";

export default function ProcessSteps() {
  return (
    <section
      id="process"
      className="py-14 md:py-22 bg-gradient-to-b from-[#FFF8F0] via-[#FFF3E2] to-[#FFF8F0]"
    >
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#D9232E]/10 text-xs font-bold uppercase tracking-widest text-[#D9232E]">
            How It Works
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#3E1C0A] mt-3">
            Start Your Outlet in 15 Days
          </h2>
          <p className="text-sm md:text-base text-[#5C2C16]/80 mt-2">
            A simple, transparent 6-step launch process from enquiry to grand
            opening.
          </p>
        </div>

        {/* 3D Step Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROCESS_STEPS.map((item) => (
            <Tilt
              key={item.step}
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              perspective={900}
              glareEnable={true}
              glareMaxOpacity={0.16}
              glareColor="#E5A93C"
              glarePosition="all"
              scale={1.02}
              transitionSpeed={500}
              className="h-full [transform-style:preserve-3d]"
            >
              <div className="group relative h-full p-6 rounded-2xl bg-gradient-to-br from-white to-[#FFF7EC] border border-[#E5A93C]/40 border-b-[4px] border-b-[#5C2C16]/25 shadow-[0_12px_28px_-10px_rgba(62,28,10,0.16)] hover:shadow-[0_22px_40px_-12px_rgba(62,28,10,0.26)] active:translate-y-0.5 transition-all duration-300 overflow-hidden [transform-style:preserve-3d]">
                {/* Top glass highlight edge */}
                <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />

                {/* Top Row: Floating 3D Step Badge + Day Pill */}
                <div className="flex items-center justify-between gap-3 mb-4 [transform:translateZ(26px)]">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7A3B1E] to-[#3E1C0A] text-[#E5A93C] text-base font-extrabold flex items-center justify-center shadow-[0_8px_16px_-4px_rgba(62,28,10,0.45),inset_0_1px_1px_rgba(255,255,255,0.25)] border border-[#E5A93C]/30 group-hover:scale-105 transition-transform duration-300">
                    {item.step}
                  </div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#D9232E]/10 border border-[#D9232E]/20 text-[#D9232E] text-xs font-bold shadow-sm">
                    {item.day}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-lg font-extrabold text-[#3E1C0A] leading-snug [transform:translateZ(18px)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5C2C16]/85 mt-2 leading-relaxed [transform:translateZ(12px)]">
                  {item.desc}
                </p>

                {/* Bottom accent bar on hover */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-[#D9232E] to-[#E5A93C] group-hover:w-full transition-all duration-500" />
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
