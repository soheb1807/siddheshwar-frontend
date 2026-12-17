import React, { useState } from "react";
import {
  Package,
  Flame,
  Utensils,
  FileText,
  Download,
  Eye,
  X,
  ExternalLink,
} from "lucide-react";

const SETUP_KIT_PDF = "/pdf/setup-kit.pdf";

const KIT_CATEGORIES = [
  {
    id: "branding",
    label: "Counter & Branding",
    icon: Package,
    items: [
      "Stainless Steel Main Counter with Logo Branding",
      'Front Acrylic Signboard ("Taste with Health")',
      "LED Glowing Name Board",
      "Traditional Mascot Statue",
      "Menu Posters & Promotional Standees",
    ],
  },
  {
    id: "equipment",
    label: "Heavy Equipment",
    icon: Flame,
    items: [
      "2-Burner Commercial Gas Stove",
      "Stainless Steel Sink / Wash Table",
      "Stainless Steel Work Table",
      "Round Steel Serving Tables",
      "Serving Trays",
      "Red Customer Stools",
    ],
  },
  {
    id: "utensils",
    label: "Utensils & Cups",
    icon: Utensils,
    items: [
      "50+ Branded Ceramic Tea Cups",
      "Glass Mugs (Tucson & Caroline Sets)",
      "Milton Thermosteel Beverage Dispenser",
      "Heavy Boiling Patilas (2 Sizes)",
      "Tea Strainers, Ladles & Saucepan",
      "Digital Weighing Scale (SF-400), Lighter & Knife",
    ],
  },
];

export default function SetupKit() {
  const [activeTab, setActiveTab] = useState("branding");
  const [showPdf, setShowPdf] = useState(false);
  const current = KIT_CATEGORIES.find((c) => c.id === activeTab);

  return (
    <section id="setup-kit" className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D9232E]">
            Complete Turnkey Package
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#3E1C0A] mt-2">
            What You Get in the Setup Kit
          </h2>
          <p className="text-sm md:text-base text-[#5C2C16]/80 mt-2">
            Delivered directly to your outlet with free transport.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto gap-2 pb-2 justify-start sm:justify-center mb-8">
          {KIT_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-bold transition ${
                  isActive
                    ? "bg-[#5C2C16] text-[#E5A93C] shadow-md"
                    : "bg-[#FFF8F0] text-[#3E1C0A] border border-[#E5A93C]/30"
                }`}
              >
                <Icon size={16} />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {current.items.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[#FFF8F0] border border-[#E5A93C]/30 flex items-center gap-3 shadow-sm"
            >
              <span className="w-7 h-7 rounded-full bg-[#D9232E] text-white text-xs font-bold flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <span className="text-sm font-semibold text-[#3E1C0A]">
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* PDF View & Download Card */}
        <div className="max-w-3xl mx-auto mt-10 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#5C2C16] to-[#3E1C0A] text-white shadow-lg border border-[#E5A93C]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-12 h-12 rounded-xl bg-[#E5A93C]/20 text-[#E5A93C] flex items-center justify-center shrink-0 mx-auto sm:mx-0">
              <FileText size={24} />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg text-[#E5A93C]">
                Complete Equipment Photo Catalogue (PDF)
              </h3>
              <p className="text-xs sm:text-sm text-white/80">
                View photos of every counter, stove, cup, and utensil in one
                file.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
            <button
              onClick={() => setShowPdf(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white text-[#3E1C0A] text-xs sm:text-sm font-bold shadow hover:bg-[#FFF8F0] transition"
            >
              <Eye size={16} /> View PDF
            </button>
            <a
              href={SETUP_KIT_PDF}
              download="Shri-Siddheshwar-Setup-Kit.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#D9232E] text-white text-xs sm:text-sm font-bold shadow hover:bg-[#b81b25] transition"
            >
              <Download size={16} /> Download
            </a>
          </div>
        </div>
      </div>

      {/* PDF Preview Modal */}
      {showPdf && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setShowPdf(false)}
        >
          <div
            className="relative w-full max-w-4xl h-[85vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#5C2C16] text-white">
              <span className="font-bold text-sm sm:text-base text-[#E5A93C]">
                Setup Kit Equipment PDF
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={SETUP_KIT_PDF}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-semibold transition"
                >
                  <ExternalLink size={14} /> Open Fullscreen
                </a>
                <button
                  onClick={() => setShowPdf(false)}
                  className="w-8 h-8 rounded-full bg-[#D9232E] text-white flex items-center justify-center hover:bg-[#b81b25] transition"
                  aria-label="Close PDF"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewer */}
            <iframe
              src={SETUP_KIT_PDF}
              title="Setup Kit Equipment Catalogue"
              className="w-full flex-1 border-0 bg-gray-100"
            />
          </div>
        </div>
      )}
    </section>
  );
}
