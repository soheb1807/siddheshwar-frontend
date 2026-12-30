import React, { useState } from "react";
import {
  X,
  ZoomIn,
  Sparkles,
  Coffee,
  Leaf,
  CupSoda,
  Cookie,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const MENU_DATA = [
  {
    name: "Jaggery Tea",
    kn: "ಬೆಲ್ಲದ ಚಹಾ",
    category: "tea",
    tag: "Signature",
    price: 10,
    icon: Sparkles,
  },
  {
    name: "Kunda Tea",
    kn: "ಕುಂದಾ ಚಹಾ",
    category: "tea",
    tag: "Special",
    price: 20,
    icon: Coffee,
  },
  {
    name: "Malai Tea",
    kn: "ಮಲಾಯಿ ಚಹಾ",
    category: "tea",
    tag: "Popular",
    price: 20,
    icon: Coffee,
  },
  {
    name: "Lemon Tea",
    kn: "ಲೆಮನ್ ಟೀ",
    category: "tea",
    tag: "Refreshing",
    price: 20,
    icon: Leaf,
  },
  {
    name: "Green Tea",
    kn: "ಹಸಿರು ಚಹಾ",
    category: "tea",
    tag: "Healthy",
    price: 20,
    icon: Leaf,
  },
  {
    name: "Black Tea",
    kn: "ಕಪ್ಪು ಚಹಾ",
    category: "tea",
    tag: "Classic",
    price: 20,
    icon: Coffee,
  },
  {
    name: "Sugar-Free Tea",
    kn: "ಸಕ್ಕರೆ ರಹಿತ ಚಹಾ",
    category: "tea",
    tag: "Diet",
    price: 20,
    icon: Leaf,
  },
  {
    name: "Coffee",
    kn: "ಕಾಫಿ",
    category: "coffee",
    tag: "Hot",
    price: 20,
    icon: Coffee,
  },
  {
    name: "Black Coffee",
    kn: "ಬ್ಲ್ಯಾಕ್ ಕಾಫಿ",
    category: "coffee",
    tag: "Strong",
    price: 20,
    icon: Coffee,
  },
  {
    name: "Boost",
    kn: "ಬೂಸ್ಟ್",
    category: "coffee",
    tag: "Energy",
    price: 20,
    icon: CupSoda,
  },
  {
    name: "Badam Milk",
    kn: "ಬಾದಾಮಿ ಹಾಲು",
    category: "coffee",
    tag: "Rich",
    price: 20,
    icon: CupSoda,
  },
  {
    name: "Bun Maska",
    kn: "ಬನ್ ಮಸ್ಕಾ",
    category: "snacks",
    tag: "Snack",
    price: 20,
    icon: Cookie,
  },
  {
    name: "Badam Bun Maska",
    kn: "ಬಾದಾಮಿ ಬನ್ ಮಸ್ಕಾ",
    category: "snacks",
    tag: "Special",
    price: 20,
    icon: Cookie,
  },
];

const POSTERS = [
  {
    id: "tea",
    src: "/images/menu-poster.png",
    label: "Tea Specialities",
    short: "Tea",
  },
  {
    id: "coffee",
    src: "/images/coffee-milk-poster.png",
    label: "Coffee & Milk",
    short: "Coffee & Milk",
  },
  {
    id: "snacks",
    src: "/images/snacks-poster.png",
    label: "Special Snacks",
    short: "Snacks",
  },
];

const CATEGORIES = [
  { id: "all", label: "All Items (13)" },
  { id: "tea", label: "Tea Specialities" },
  { id: "coffee", label: "Coffee & Milk" },
  { id: "snacks", label: "Special Snacks" },
];

export default function MenuSection() {
  const [activeCat, setActiveCat] = useState("all");
  const [posterIdx, setPosterIdx] = useState(0);
  const [zoomPoster, setZoomPoster] = useState(null);

  const visibleItems =
    activeCat === "all"
      ? MENU_DATA
      : MENU_DATA.filter((item) => item.category === activeCat);

  const handleCategoryChange = (catId) => {
    setActiveCat(catId);
    const matchedPoster = POSTERS.findIndex((p) => p.id === catId);
    if (matchedPoster !== -1) {
      setPosterIdx(matchedPoster);
    }
  };

  const currentPoster = POSTERS[posterIdx];

  const prevPoster = (e) => {
    e.stopPropagation();
    setPosterIdx((prev) => (prev === 0 ? POSTERS.length - 1 : prev - 1));
  };

  const nextPoster = (e) => {
    e.stopPropagation();
    setPosterIdx((prev) => (prev === POSTERS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="menu" className="py-12 md:py-20 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-7 md:mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-[#D9232E] text-[11px] font-bold uppercase tracking-widest border border-[#E5A93C]/40 shadow-sm">
            <Sparkles size={13} /> Our Menu
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#3E1C0A] mt-2.5 leading-tight">
            Our Premium Tea &amp; Beverage Collection
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#5C2C16]/80 mt-2">
            Signature Jaggery Tea at{" "}
            <strong className="text-[#D9232E]">₹10/-</strong> and all other
            specials at <strong className="text-[#D9232E]">₹20/-</strong>.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-2 sm:gap-2.5 mb-8 md:mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-3 sm:px-5 py-2.5 sm:py-2 rounded-xl sm:rounded-full text-xs sm:text-sm font-bold text-center transition-all ${
                  isActive
                    ? "bg-[#3E1C0A] text-[#E5A93C] shadow-md"
                    : "bg-white text-[#5C2C16] border border-[#E5A93C]/35 hover:border-[#E5A93C]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none lg:sticky lg:top-24">
            <div className="relative px-2 sm:px-0">
              <div className="pointer-events-none absolute inset-x-2 inset-y-0 rounded-3xl bg-gradient-to-br from-[#E5A93C] to-[#5C2C16] rotate-2 translate-x-1.5 translate-y-2 opacity-75" />

              <div
                onClick={() => setZoomPoster(currentPoster)}
                className="group relative cursor-pointer rounded-3xl overflow-hidden bg-white p-2.5 border-2 border-[#E5A93C]/60 border-b-[6px] border-b-[#3E1C0A]/30 shadow-[0_20px_40px_-16px_rgba(62,28,10,0.35)]"
              >
                <div className="flex items-center justify-between gap-2 mb-2 px-1">
                  <span className="px-3 py-1 rounded-full bg-[#FFF2E0] border border-[#E5A93C]/40 text-[#3E1C0A] text-[11px] font-extrabold uppercase tracking-wider">
                    {currentPoster.label}
                  </span>
                  <span className="text-[11px] font-bold text-[#5C2C16]/70">
                    {posterIdx + 1} / {POSTERS.length}
                  </span>
                </div>

                <div className="relative w-full rounded-2xl overflow-hidden bg-[#FFF8F0]">
                  <img
                    key={currentPoster.src}
                    src={currentPoster.src}
                    alt={currentPoster.label}
                    loading="lazy"
                    className="w-full h-auto max-h-[460px] sm:max-h-[520px] mx-auto object-contain rounded-2xl"
                  />

                  <button
                    type="button"
                    onClick={prevPoster}
                    aria-label="Previous Poster"
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#3E1C0A]/85 text-[#E5A93C] flex items-center justify-center shadow-lg hover:bg-[#D9232E] hover:text-white transition"
                  >
                    <ChevronLeft size={20} />
                  </button>

                  <button
                    type="button"
                    onClick={nextPoster}
                    aria-label="Next Poster"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#3E1C0A]/85 text-[#E5A93C] flex items-center justify-center shadow-lg hover:bg-[#D9232E] hover:text-white transition"
                  >
                    <ChevronRight size={20} />
                  </button>

                  <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-[#3E1C0A]/90 text-[#E5A93C] text-[11px] font-bold flex items-center gap-1.5 shadow-md">
                    <ZoomIn size={13} /> Zoom
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4">
              {POSTERS.map((poster, idx) => {
                const isSelected = idx === posterIdx;
                return (
                  <button
                    key={poster.id}
                    type="button"
                    onClick={() => setPosterIdx(idx)}
                    className={`py-2 px-2 rounded-xl text-[11px] sm:text-xs font-extrabold transition-all border ${
                      isSelected
                        ? "bg-[#3E1C0A] text-[#E5A93C] border-[#E5A93C] shadow-md"
                        : "bg-white text-[#5C2C16] border-[#E5A93C]/35 hover:bg-[#FFF2E0]"
                    }`}
                  >
                    {poster.short}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
            {visibleItems.map((item) => {
              const Icon = item.icon;
              const isSignature = item.price === 10;

              return (
                <div
                  key={item.name}
                  className={`rounded-2xl p-3.5 sm:p-4 border border-b-[4px] flex items-center justify-between gap-2.5 transition-all hover:-translate-y-0.5 ${
                    isSignature
                      ? "bg-gradient-to-br from-[#5C2C16] to-[#3E1C0A] text-white border-[#E5A93C]/60 border-b-[#E5A93C] shadow-md"
                      : "bg-gradient-to-br from-white to-[#FFF7EC] text-[#3E1C0A] border-[#E5A93C]/35 border-b-[#3E1C0A]/20 shadow-sm"
                  }`}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                    <div
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                        isSignature
                          ? "bg-[#E5A93C] text-[#3E1C0A]"
                          : "bg-gradient-to-br from-[#5C2C16] to-[#3E1C0A] text-[#E5A93C]"
                      }`}
                    >
                      <Icon size={17} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span
                        className={`inline-block text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mb-0.5 ${
                          isSignature
                            ? "bg-[#E5A93C]/20 text-[#E5A93C]"
                            : "bg-[#D9232E]/10 text-[#D9232E]"
                        }`}
                      >
                        {item.tag}
                      </span>
                      <h3 className="font-extrabold text-sm sm:text-base leading-tight break-words">
                        {item.name}
                      </h3>
                      <p
                        className={`text-[11px] sm:text-xs leading-snug mt-0.5 notranslate ${
                          isSignature ? "text-white/80" : "text-[#5C2C16]/75"
                        }`}
                      >
                        {item.kn}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`px-3 py-1.5 rounded-xl text-sm font-black whitespace-nowrap shrink-0 shadow-sm ${
                      isSignature
                        ? "bg-[#E5A93C] text-[#3E1C0A]"
                        : "bg-[#D9232E] text-white"
                    }`}
                  >
                    ₹{item.price}/-
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 sm:mt-10 p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#5C2C16] to-[#3E1C0A] text-white border border-[#E5A93C]/40 shadow-lg text-center">
          <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5A93C]">
            Taste • Quality • Tradition
          </p>
          <p className="text-sm sm:text-lg font-extrabold mt-1 notranslate">
            ಪ್ರತಿ ಕಪ್‌ನಲ್ಲೂ ನಮ್ಮದೇ ಆದ ವಿಶಿಷ್ಟ ರುಚಿ!
          </p>
          <p className="text-xs sm:text-sm text-white/80 mt-1">
            Authentic Taste. Premium Quality. Memorable Experience.
          </p>
        </div>
      </div>

      {zoomPoster && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
          onClick={() => setZoomPoster(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl p-1.5 sm:p-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomPoster(null)}
              className="absolute top-3 right-3 sm:-top-3 sm:-right-3 w-9 h-9 rounded-full bg-[#D9232E] text-white flex items-center justify-center shadow-lg hover:bg-[#b81b25] transition z-10"
              aria-label="Close Menu Preview"
            >
              <X size={20} />
            </button>
            <img
              src={zoomPoster.src}
              alt={zoomPoster.label}
              className="w-full max-h-[82vh] object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
