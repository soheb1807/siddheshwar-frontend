import React, { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { MENU_ITEMS } from "../data/content";

export default function MenuSection() {
  const [openPoster, setOpenPoster] = useState(false);

  return (
    <section id="menu" className="py-12 md:py-16 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D9232E]">
            Our Menu
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#3E1C0A] mt-1.5">
            Authentic Taste & Best Prices
          </h2>
          <p className="text-sm text-[#5C2C16]/80 mt-2">
            High-demand beverages loved by customers across 125+ outlets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Single Full Menu Image (Click to Zoom) */}
          <div
            onClick={() => setOpenPoster(true)}
            className="group relative cursor-pointer rounded-3xl overflow-hidden bg-white p-2 shadow-lg border border-[#E5A93C]/35"
          >
            <img
              src="/images/menu-poster.png"
              alt="Shri Siddheshwar Jaggery Tea Menu"
              className="w-full h-auto rounded-2xl object-contain"
            />
            <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full bg-black/65 text-white text-xs font-semibold flex items-center gap-1.5 opacity-90 group-hover:bg-[#D9232E] transition">
              <ZoomIn size={14} /> Tap to Zoom
            </div>
          </div>

          {/* Clean Price List beside the Poster */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MENU_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-4 border border-[#E5A93C]/30 shadow-sm flex items-center justify-between"
              >
                <div>
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E5A93C]/20 text-[#5C2C16] mb-1">
                    {item.tag}
                  </span>
                  <h3 className="font-bold text-[#3E1C0A] text-sm sm:text-base">
                    {item.name}
                  </h3>
                </div>
                <span className="text-lg font-extrabold text-[#D9232E] whitespace-nowrap ml-3">
                  ₹{item.price}/-
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Zoom Popup Modal */}
      {openPoster && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setOpenPoster(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpenPoster(false)}
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#D9232E] text-white flex items-center justify-center shadow-lg hover:bg-[#b81b25] transition"
              aria-label="Close Menu Preview"
            >
              <X size={20} />
            </button>
            <img
              src="/images/menu-poster.png"
              alt="Shri Siddheshwar Jaggery Tea Full Menu"
              className="w-full max-h-[85vh] object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
