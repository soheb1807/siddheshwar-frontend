import React, { useState } from "react";
import Tilt from "react-parallax-tilt";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { LEADERSHIP } from "../data/content";

export default function TeamSection() {
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <section
      id="team"
      className="py-14 md:py-24 bg-gradient-to-b from-[#FFF8F0] via-[#FDEBD0]/30 to-[#FFF8F0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#D9232E]/10 text-xs font-bold uppercase tracking-widest text-[#D9232E]">
            Leadership Team
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#3E1C0A] mt-3">
            Meet Our Founders & Directors
          </h2>
          <p className="text-sm md:text-base text-[#5C2C16]/80 mt-2">
            The visionaries behind Shri Siddheshwar Jaggery Tea.
          </p>
        </motion.div>

        {/* 3D Animated Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 max-w-5xl mx-auto">
          {LEADERSHIP.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.15 }}
            >
              <Tilt
                tiltMaxAngleX={14}
                tiltMaxAngleY={14}
                scale={1.04}
                glareEnable={true}
                glareMaxOpacity={0.22}
                glareColor="#E5A93C"
                glarePosition="all"
                glareBorderRadius="24px"
                transitionSpeed={1200}
                className="h-full"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  onClick={() => setSelectedMember(member)}
                  style={{ transformStyle: "preserve-3d" }}
                  className="group relative h-full cursor-pointer bg-white rounded-3xl p-4 text-center border border-[#E5A93C]/35 shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden"
                >
                  {/* 3D Rectangular Portrait Image */}
                  <div
                    style={{ transform: "translateZ(30px)" }}
                    className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-[#5C2C16]/10 mb-4 shadow-md border border-[#E5A93C]/25"
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Hover Zoom Hint */}
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white">
                      <ZoomIn size={28} />
                    </div>
                  </div>

                  {/* Name & Role with 3D Depth */}
                  <div
                    style={{ transform: "translateZ(20px)" }}
                    className="pb-2"
                  >
                    <h3 className="text-lg font-extrabold text-[#3E1C0A] group-hover:text-[#D9232E] transition-colors">
                      {member.name}
                    </h3>
                    <span className="inline-block mt-1.5 px-3 py-1 rounded-full bg-[#E5A93C]/20 text-[11px] font-bold text-[#5C2C16] uppercase tracking-wider">
                      {member.role}
                    </span>
                    <p className="text-[11px] text-[#5C2C16]/60 mt-2">
                      Tap to view photo
                    </p>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animated Image Preview Popup Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedMember(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.75, y: 30, rotateX: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="relative w-full max-w-xs sm:max-w-sm bg-white rounded-3xl p-4 shadow-2xl text-center border-2 border-[#E5A93C]/40"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Cancel (X) Button */}
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#D9232E] text-white flex items-center justify-center shadow-lg hover:scale-110 hover:bg-[#b81b25] transition"
                aria-label="Close Preview"
              >
                <X size={20} />
              </button>

              <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden bg-[#5C2C16]/10 mb-4 shadow-inner">
                <img
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <h3 className="text-lg font-extrabold text-[#3E1C0A]">
                {selectedMember.name}
              </h3>
              <span className="inline-block mt-1.5 px-3 py-1 rounded-full bg-[#D9232E]/10 text-xs font-bold text-[#D9232E] uppercase tracking-wider">
                {selectedMember.role}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
