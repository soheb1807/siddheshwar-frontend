import React from "react";
import Tilt from "react-parallax-tilt";
import {
  Gift,
  Truck,
  PackageCheck,
  TrendingUp,
  Megaphone,
  GraduationCap,
} from "lucide-react";

const BENEFITS = [
  {
    icon: Gift,
    title: "₹25,000 Free Raw Materials",
    desc: "Start your business with initial raw materials worth ₹25,000 completely free.",
  },
  {
    icon: Truck,
    title: "Free Transport Facility",
    desc: "All setup materials and equipment are delivered to your location at zero transport cost.",
  },
  {
    icon: PackageCheck,
    title: "Premium Quality Supply",
    desc: "Consistent taste guaranteed with direct raw material supply from our central unit.",
  },
  {
    icon: TrendingUp,
    title: "50% Profit Margin",
    desc: "Earn high returns with an industry-leading 50% profit margin on sales.",
  },
  {
    icon: Megaphone,
    title: "Full Marketing Support",
    desc: "Complete advertising, posters, and promotional guidance to grow your outlet.",
  },
  {
    icon: GraduationCap,
    title: "Professional Training",
    desc: "Expert hands-on training for you and your staff to run the tea business smoothly.",
  },
];

export default function Highlights() {
  return (
    <section
      id="highlights"
      className="py-14 md:py-22 bg-gradient-to-b from-white via-[#FFF8F0]/60 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#D9232E]/10 text-xs font-bold uppercase tracking-widest text-[#D9232E]">
            Why Choose Us
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#3E1C0A] mt-3">
            Unbeatable Franchise Benefits
          </h2>
          <p className="text-sm md:text-base text-[#5C2C16]/80 mt-2 font-medium">
            No Franchise Fee • No Royalty • No Commission • No Hidden Charges
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Tilt
                key={idx}
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                perspective={900}
                glareEnable={true}
                glareMaxOpacity={0.18}
                glareColor="#E5A93C"
                glarePosition="all"
                scale={1.02}
                transitionSpeed={500}
                className="h-full [transform-style:preserve-3d]"
              >
                <div className="group relative h-full p-6 rounded-2xl bg-gradient-to-br from-[#FFFDF9] to-[#FFF2E0] border border-[#E5A93C]/40 border-b-[4px] border-b-[#5C2C16]/25 shadow-[0_12px_28px_-10px_rgba(62,28,10,0.18)] hover:shadow-[0_22px_40px_-12px_rgba(62,28,10,0.28)] active:translate-y-0.5 transition-all duration-300 [transform-style:preserve-3d]">
                  {/* Subtle top highlight line for 3D glass edge */}
                  <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />

                  {/* Floating 3D Icon Box */}
                  <div className="w-13 h-13 w-[52px] h-[52px] rounded-2xl bg-gradient-to-br from-[#7A3B1E] to-[#3E1C0A] text-[#E5A93C] flex items-center justify-center mb-5 shadow-[0_10px_18px_-5px_rgba(62,28,10,0.45),inset_0_1px_1px_rgba(255,255,255,0.25)] border border-[#E5A93C]/30 group-hover:scale-105 transition-transform duration-300 [transform:translateZ(30px)]">
                    <Icon size={24} strokeWidth={2.2} />
                  </div>

                  {/* Pop-out Title & Description */}
                  <h3 className="text-lg font-extrabold text-[#3E1C0A] leading-snug [transform:translateZ(20px)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5C2C16]/85 mt-2 leading-relaxed [transform:translateZ(15px)]">
                    {item.desc}
                  </p>
                </div>
              </Tilt>
            );
          })}
        </div>
      </div>
    </section>
  );
}
