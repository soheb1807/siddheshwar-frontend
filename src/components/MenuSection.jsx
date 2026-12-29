import React, { useState } from "react";
import { X, ZoomIn, Sparkles, Coffee } from "lucide-react";
import { MENU_ITEMS } from "../data/content";

export default function MenuSection() {
  const [openPoster, setOpenPoster] = useState(false);

  const uniqueItems = MENU_ITEMS.filter(
    (item, index, self) =>
      index ===
      self.findIndex(
        (t) => t.name?.trim().toLowerCase() === item.name?.trim().toLowerCase(),
      ),
  );

  const getItemPrice = (item) => {
    return item.name?.toLowerCase().includes("jaggery") ? 10 : 20;
  };

  return (
    <section id="menu" className="py-12 md:py-20 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-[#D9232E] text-[11px] font-bold uppercase tracking-widest border border-[#E5A93C]/40 shadow-sm">
            <Sparkles size={13} /> Our Menu
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#3E1C0A] mt-2.5 leading-tight">
            Authentic Taste &amp; Best Prices
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#5C2C16]/80 mt-2">
            High-demand beverages loved across 130+ outlets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-5">
            <div
              onClick={() => setOpenPoster(true)}
              className="group relative cursor-pointer rounded-3xl overflow-hidden bg-white p-2.5 border border-[#E5A93C]/45 border-b-[6px] border-b-[#3E1C0A]/25 shadow-[0_18px_36px_-14px_rgba(62,28,10,0.22)] hover:-translate-y-1 hover:shadow-[0_24px_44px_-14px_rgba(62,28,10,0.3)] transition-all duration-300"
            >
              <img
                src="/images/menu-poster.png"
                alt="Shri Siddheshwar Jaggery Tea Menu"
                loading="lazy"
                className="w-full h-auto rounded-2xl object-contain"
              />
              <div className="absolute bottom-5 right-5 px-3.5 py-1.5 rounded-full bg-[#3E1C0A]/90 text-[#E5A93C] text-xs font-bold flex items-center gap-1.5 shadow-md group-hover:bg-[#D9232E] group-hover:text-white transition">
                <ZoomIn size={14} /> Tap to Zoom
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {uniqueItems.map((item, idx) => {
              const price = getItemPrice(item);
              const isSignature = price === 10;

              return (
                <div
                  key={`${item.name}-${idx}`}
                  className={`group relative rounded-2xl p-4 border border-b-[5px] flex items-center justify-between gap-3 transition-all duration-300 hover:-translate-y-1 ${
                    isSignature
                      ? "bg-gradient-to-br from-[#5C2C16] to-[#3E1C0A] text-white border-[#E5A93C]/60 border-b-[#E5A93C] shadow-[0_14px_28px_-10px_rgba(62,28,10,0.4)]"
                      : "bg-gradient-to-br from-white to-[#FFF7EC] text-[#3E1C0A] border-[#E5A93C]/35 border-b-[#3E1C0A]/20 shadow-[0_10px_24px_-12px_rgba(62,28,10,0.16)] hover:shadow-[0_16px_30px_-12px_rgba(62,28,10,0.24)]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-md ${
                        isSignature
                          ? "bg-[#E5A93C] text-[#3E1C0A]"
                          : "bg-gradient-to-br from-[#5C2C16] to-[#3E1C0A] text-[#E5A93C]"
                      }`}
                    >
                      <Coffee size={18} />
                    </div>
                    <div className="min-w-0">
                      {item.tag && (
                        <span
                          className={`inline-block text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-1 ${
                            isSignature
                              ? "bg-[#E5A93C]/20 text-[#E5A93C]"
                              : "bg-[#D9232E]/10 text-[#D9232E]"
                          }`}
                        >
                          {item.tag}
                        </span>
                      )}
                      <h3 className="font-extrabold text-sm sm:text-base leading-snug truncate">
                        {item.name}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`px-3.5 py-1.5 rounded-xl text-sm sm:text-base font-black whitespace-nowrap shrink-0 shadow-sm ${
                      isSignature
                        ? "bg-[#E5A93C] text-[#3E1C0A]"
                        : "bg-[#D9232E] text-white"
                    }`}
                  >
                    ₹{price}/-
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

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
              type="button"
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
