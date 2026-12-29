import React from "react";
import Tilt from "react-parallax-tilt";
import { Sparkles, Quote, MapPin, Calendar, Store, Clock } from "lucide-react";

const LEADERS = [
  {
    name: "Sushant Santosh Khot",
    role: "Founder & Chairman",
    image: "/images/sushant.jpg",
    note: "Turned a tough 15-day job hunt after B.Com into a vision that now fuels 130+ entrepreneurs across Karnataka.",
  },
  {
    name: "Amit Annasaheb Akkolate",
    role: "Co-Founder & Managing Director",
    image: "/images/amit.jpg",
    note: "Sushant's B.Com classmate turned business partner — the pillar behind day-one operations, taste consistency, and partner support.",
  },
  {
    name: "Nitin Lagamanna Kamate",
    role: "Chief Executive Officer (CEO)",
    image: "/images/nitin.jpg",
    note: "Steering brand expansion, strategic partnerships, and taking Shri Siddheshwar Jaggery Tea to new markets.",
  },
];

const HIGHLIGHTS = [
  { icon: MapPin, label: "First Shop", value: "Sankeshwar" },
  { icon: Clock, label: "8 Months Grind", value: "Till 11 PM" },
  { icon: Calendar, label: "Franchise Launch", value: "Aug 2025" },
  { icon: Store, label: "Outlets Strong", value: "130+" },
];

export default function AboutUs() {
  return (
    <section id="about" className="py-16 md:py-24 bg-[#FFF8F0] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-14">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#D9232E] text-xs font-bold uppercase tracking-widest border border-[#E5A93C]/40 shadow-sm">
            <Sparkles size={14} /> About Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#3E1C0A] mt-3 leading-tight">
            Two B.Com Classmates. One Dream.{" "}
            <span className="text-[#D9232E]">130+ Outlets.</span>
          </h2>
          <p className="text-sm md:text-base text-[#5C2C16]/80 mt-3 font-medium">
            How a rejected job hunt turned into Karnataka&apos;s fastest-growing
            jaggery tea brand.
          </p>
        </div>

        <Tilt
          tiltMaxAngleX={3}
          tiltMaxAngleY={3}
          perspective={1400}
          glareEnable={true}
          glareMaxOpacity={0.08}
          glareColor="#E5A93C"
          className="mb-16 [transform-style:preserve-3d]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl bg-white border border-[#E5A93C]/40 border-b-[6px] border-b-[#3E1C0A]/20 shadow-[0_22px_50px_-20px_rgba(62,28,10,0.22)] overflow-hidden [transform-style:preserve-3d]">
            <div className="lg:col-span-5 bg-gradient-to-br from-[#5C2C16] via-[#4A2210] to-[#3E1C0A] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
              <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#E5A93C]/15 blur-3xl" />

              <div className="relative [transform:translateZ(20px)]">
                <Quote size={42} className="text-[#E5A93C]/80 mb-4" />
                <h3 className="text-2xl sm:text-3xl font-extrabold leading-snug">
                  &ldquo;Instead of working for someone else, why not build
                  something of our own?&rdquo;
                </h3>
                <p className="text-sm text-[#E5A93C] font-semibold mt-4">
                  — Sushant &amp; Amit, B.Com Classmates &amp; Co-Founders
                </p>
              </div>

              <div className="relative grid grid-cols-2 gap-3.5 mt-10 pt-8 border-t border-white/15 [transform:translateZ(16px)]">
                {HIGHLIGHTS.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-sm border border-[#E5A93C]/25"
                    >
                      <Icon size={18} className="text-[#E5A93C] mb-1.5" />
                      <p className="text-lg font-extrabold text-white leading-none">
                        {item.value}
                      </p>
                      <p className="text-[11px] text-white/75 mt-1">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 md:p-12 flex flex-col justify-center space-y-5 text-[#5C2C16]/90 text-sm sm:text-base leading-relaxed [transform:translateZ(18px)]">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D9232E]">
                Our Journey
              </div>

              <p>
                <strong className="text-[#3E1C0A]">Sushant and Amit</strong>{" "}
                started out just like thousands of graduates — as{" "}
                <strong className="text-[#3E1C0A]">B.Com classmates</strong>{" "}
                with big hopes for the future. Right after college, they set out
                to find a job and spent{" "}
                <strong className="text-[#3E1C0A]">15 straight days</strong>{" "}
                attending interviews. But every offer fell far short of the hard
                work and investment they had put into their education.
              </p>

              <p>
                That disappointment sparked a bold question:{" "}
                <em>
                  why settle for building someone else&apos;s dream when we can
                  build our own?
                </em>{" "}
                They returned to their hometown with zero backup plan, only
                belief. Capital was their first big hurdle, but with the trust
                and support of their families, they pulled together just enough
                funds to open their very first tea shop in{" "}
                <strong className="text-[#3E1C0A]">Sankeshwar</strong>.
              </p>

              <p>
                The early months tested everything they had. For{" "}
                <strong className="text-[#3E1C0A]">
                  eight straight months
                </strong>
                , both classmates stood behind the counter day and night —
                serving customers until{" "}
                <strong className="text-[#3E1C0A]">11 PM every evening</strong>.
                Soon, their signature jaggery tea became the talk of the town.
                Customers didn&apos;t just come back for another cup; they
                started asking how they could open the same tea shop in their
                own cities.
              </p>

              <p>
                In <strong className="text-[#3E1C0A]">August 2025</strong>, they
                took the leap and launched the franchise model. Today, fueled by
                unmatched taste, customer love, and the trust of partners across
                the state,{" "}
                <strong className="text-[#3E1C0A] notranslate">
                  Shri Siddheshwar Jaggery Tea
                </strong>{" "}
                has grown to{" "}
                <strong className="text-[#D9232E]">
                  130+ thriving franchises across Karnataka
                </strong>{" "}
                — serving Jaggery Tea, Kunda Tea, Malai Tea, coffee, and bun
                maska.
              </p>

              <div className="pt-4 border-t border-[#E5A93C]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="font-extrabold text-[#3E1C0A] text-sm sm:text-base">
                  And this is just the beginning.
                </p>
                <p className="text-xs font-bold uppercase tracking-wider text-[#D9232E]">
                  Uniqueness in Taste • Trust in the Journey
                </p>
              </div>
            </div>
          </div>
        </Tilt>

        <div>
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D9232E]">
              Leadership
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#3E1C0A] mt-1">
              The Visionaries Leading the Brand
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {LEADERS.map((leader, idx) => (
              <Tilt
                key={idx}
                tiltMaxAngleX={7}
                tiltMaxAngleY={7}
                perspective={1000}
                glareEnable={true}
                glareMaxOpacity={0.14}
                glareColor="#E5A93C"
                scale={1.02}
                className="h-full [transform-style:preserve-3d]"
              >
                <div className="group h-full flex flex-col rounded-3xl bg-white border border-[#E5A93C]/40 border-b-[5px] border-b-[#3E1C0A]/20 shadow-[0_16px_34px_-14px_rgba(62,28,10,0.18)] hover:shadow-[0_24px_44px_-14px_rgba(62,28,10,0.28)] transition-all duration-300 overflow-hidden [transform-style:preserve-3d]">
                  <div className="aspect-[4/4.3] w-full overflow-hidden bg-[#FFF2E0]">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between [transform:translateZ(18px)]">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-[#D9232E]">
                        {leader.role}
                      </p>
                      <h4 className="text-xl font-extrabold text-[#3E1C0A] mt-1 leading-snug notranslate">
                        {leader.name}
                      </h4>
                      <p className="text-sm text-[#5C2C16]/80 mt-2.5 leading-relaxed">
                        {leader.note}
                      </p>
                    </div>
                  </div>
                  <div className="h-1.5 w-0 bg-gradient-to-r from-[#D9232E] to-[#E5A93C] group-hover:w-full transition-all duration-500" />
                </div>
              </Tilt>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
