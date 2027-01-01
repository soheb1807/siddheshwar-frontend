import React, { useState } from "react";
import {
  CheckCircle2,
  FileText,
  Download,
  Eye,
  X,
  ExternalLink,
  Store,
  Flame,
  Crown,
  ArrowRight,
  Package,
  Utensils,
  Monitor,
  Armchair,
  Scale,
  Coffee,
  Sparkles,
  Maximize2,
  Gift,
} from "lucide-react";

const SETUP_KIT_PDF = "/pdf/setup-kit.pdf";

const PACKAGES = [
  {
    id: "starter",
    shortName: "Starter",
    name: "Starter Kiosk Model",
    price: "₹1,50,000",
    badge: "Budget Friendly",
    icon: Store,
    space: "100 – 150 sq. ft.",
    freeStock: "₹25,000 Free Stock",
    tagline: "Best for small shops, busy corners & takeaway counters.",
    perks: [
      "0% Franchise Fee & 0% Royalty",
      "50% Profit Margin",
      "Free Transport Delivery",
      "Complete Staff Training",
    ],
    items: [
      {
        title: "SS Main Branded Counter",
        qty: "1 Unit",
        icon: Package,
        note: "Logo front panel, cash drawer & shelf",
      },
      {
        title: "Acrylic Front Signboard",
        qty: "1 Unit",
        icon: Monitor,
        note: '"Taste with Health" branding board',
      },
      {
        title: "2-Burner Commercial Stove",
        qty: "1 Unit",
        icon: Flame,
        note: "High-flame steel stove for bulk tea",
      },
      {
        title: "Branded Ceramic Tea Cups",
        qty: "50 Cups",
        icon: Coffee,
        note: "Signature logo cups for launch day",
      },
      {
        title: "Heavy Boiling Patilas & Tools",
        qty: "2 Sizes",
        icon: Utensils,
        note: "Vessels, strainers, ladles & saucepan",
      },
      {
        title: "Digital Scale & Menu Posters",
        qty: "1 Kit",
        icon: Scale,
        note: "SF-400 scale, lighter, knife & posters",
      },
    ],
  },
  {
    id: "standard",
    shortName: "Standard",
    name: "Standard Cafe Model",
    price: "₹3,50,000",
    badge: "Most Popular",
    icon: Flame,
    space: "150 – 300 sq. ft.",
    freeStock: "₹25,000 Free Stock",
    tagline: "Complete turnkey cafe setup for high-footfall locations.",
    perks: [
      "0% Franchise Fee & 0% Royalty",
      "50% Profit Margin",
      "Free Transport Delivery",
      "LED Glow Board + Seating Included",
    ],
    items: [
      {
        title: "SS Main Branded Counter",
        qty: "1 Full Unit",
        icon: Package,
        note: "Full-size steel counter with storage",
      },
      {
        title: "LED Glowing Name Board",
        qty: "1 Unit",
        icon: Monitor,
        note: "Illuminated board for day & night pull",
      },
      {
        title: "Acrylic Board & Standees",
        qty: "Full Set",
        icon: Sparkles,
        note: "Storefront board, rate cards & standees",
      },
      {
        title: "2-Burner Stove + Prep Table",
        qty: "1 Set",
        icon: Flame,
        note: "Commercial stove + sturdy SS work table",
      },
      {
        title: "SS Sink / Wash Table",
        qty: "1 Unit",
        icon: Utensils,
        note: "Rust-free hygienic washing station",
      },
      {
        title: "Serving Tables & Red Stools",
        qty: "Full Set",
        icon: Armchair,
        note: "Round steel tables, trays & red stools",
      },
      {
        title: "Cups & Glass Mugs",
        qty: "50+ Pcs",
        icon: Coffee,
        note: "Ceramic cups + Tucson & Caroline mugs",
      },
      {
        title: "Milton Thermosteel Dispenser",
        qty: "1 Unit",
        icon: Package,
        note: "Keeps jaggery tea piping hot for hours",
      },
      {
        title: "Patilas, Scale & Utensils",
        qty: "Full Kit",
        icon: Scale,
        note: "2 patilas, strainers, ladles & SF-400 scale",
      },
    ],
  },
  {
    id: "premium",
    shortName: "Flagship",
    name: "Flagship Lounge Model",
    price: "₹4,50,000",
    badge: "Complete Setup",
    icon: Crown,
    space: "300 – 500+ sq. ft.",
    freeStock: "₹25,000 Free Stock",
    tagline: "Grand flagship outlet for highways, malls & prime squares.",
    perks: [
      "0% Franchise Fee & 0% Royalty",
      "50% Profit Margin",
      "Free Transport Delivery",
      "Mascot Statue + Extra Seating & Branding",
    ],
    items: [
      {
        title: "Everything in Standard Cafe",
        qty: "All 9 Sets",
        icon: CheckCircle2,
        note: "Counter, stove, sink, tables, dispenser & kit",
      },
      {
        title: "Traditional Mascot Statue",
        qty: "1 Piece",
        icon: Crown,
        note: "Signature brand statue & selfie point",
      },
      {
        title: "Upgraded LED Storefront Pack",
        qty: "Full Pack",
        icon: Monitor,
        note: "Wider LED fascia, acrylic panels & standees",
      },
      {
        title: "Extra Serving Tables & Stools",
        qty: "Expanded",
        icon: Armchair,
        note: "More round tables, trays & stools for rush",
      },
      {
        title: "Extra SS Work & Storage Table",
        qty: "1 Unit",
        icon: Utensils,
        note: "More prep space for coffee & bun maska",
      },
      {
        title: "Bulk Cups & Mug Inventory",
        qty: "100+ Pcs",
        icon: Coffee,
        note: "Extra branded ceramic cups & glass mugs",
      },
    ],
  },
];

export default function SetupKit() {
  const [selectedId, setSelectedId] = useState("standard");
  const [showPdf, setShowPdf] = useState(false);

  const pkg = PACKAGES.find((p) => p.id === selectedId);
  const PkgIcon = pkg.icon;

  return (
    <section id="setup-kit" className="py-12 md:py-20 bg-[#FFF8F0]">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-7 md:mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#D9232E]/10 text-[#D9232E] text-[11px] font-bold uppercase tracking-widest border border-[#D9232E]/20">
            <Sparkles size={13} /> Packages &amp; Setup Kit
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#3E1C0A] mt-2.5 leading-tight">
            Franchise Models &amp; Equipment
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#5C2C16]/80 mt-2">
            Pick a model to see exact pricing &amp; items. For real equipment
            photos, open the catalogue PDF below.
          </p>
        </div>

        <div className="max-w-md mx-auto grid grid-cols-3 p-1.5 rounded-2xl bg-white border border-[#E5A93C]/35 shadow-sm mb-7">
          {PACKAGES.map((p) => {
            const isActive = p.id === selectedId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedId(p.id)}
                className={`relative py-2.5 px-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all ${
                  isActive
                    ? "bg-[#3E1C0A] text-[#E5A93C] shadow-md"
                    : "text-[#5C2C16] hover:bg-[#FFF2E0]"
                }`}
              >
                {p.shortName}
                {p.id === "standard" && (
                  <span
                    className={`hidden sm:inline-block ml-1 text-[9px] px-1.5 py-0.5 rounded-full align-middle ${
                      isActive
                        ? "bg-[#D9232E] text-white"
                        : "bg-[#D9232E]/10 text-[#D9232E]"
                    }`}
                  >
                    Hot
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="rounded-3xl bg-white border border-[#E5A93C]/40 border-b-[5px] border-b-[#3E1C0A]/20 shadow-[0_16px_38px_-16px_rgba(62,28,10,0.2)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 bg-gradient-to-br from-[#4D2411] to-[#3E1C0A] text-white p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#E5A93C]/20 text-[#E5A93C] flex items-center justify-center">
                    <PkgIcon size={22} />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#D9232E] text-white text-[11px] font-bold uppercase tracking-wider">
                    {pkg.badge}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                  {pkg.name}
                </h3>
                <p className="text-xs sm:text-sm text-white/75 mt-1.5 leading-relaxed">
                  {pkg.tagline}
                </p>

                <div className="mt-5 pb-5 border-b border-white/15">
                  <p className="text-3xl sm:text-4xl font-extrabold text-[#E5A93C]">
                    {pkg.price}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 text-[11px] font-semibold">
                      <Maximize2 size={12} className="text-[#E5A93C]" />{" "}
                      {pkg.space}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-200 text-[11px] font-semibold">
                      <Gift size={12} /> {pkg.freeStock}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {pkg.perks.map((perk, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-xs sm:text-sm text-white/90"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-[#E5A93C] shrink-0"
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#enquiry"
                className="mt-7 w-full py-3 rounded-xl bg-[#E5A93C] text-[#3E1C0A] font-extrabold text-sm inline-flex items-center justify-center gap-1.5 shadow-lg hover:bg-[#f0b952] transition"
              >
                Book {pkg.shortName} Package <ArrowRight size={16} />
              </a>
            </div>

            <div className="lg:col-span-7 p-5 sm:p-8 bg-white">
              <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[#E5A93C]/25">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#D9232E]">
                    Setup Kit Checklist
                  </p>
                  <h4 className="text-lg sm:text-xl font-extrabold text-[#3E1C0A]">
                    {pkg.items.length} Items Included
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPdf(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFF2E0] text-[#3E1C0A] border border-[#E5A93C]/40 text-xs font-bold hover:bg-[#E5A93C]/25 transition shrink-0"
                >
                  <Eye size={14} /> Photos PDF
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pkg.items.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-[#FFFDF9] border border-[#E5A93C]/30 border-b-[3px] border-b-[#3E1C0A]/15 flex items-start gap-3"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#FFF2E0] text-[#5C2C16] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-1.5">
                          <h5 className="text-sm font-extrabold text-[#3E1C0A] leading-snug">
                            {item.title}
                          </h5>
                        </div>
                        <p className="text-xs text-[#5C2C16]/75 mt-0.5 leading-snug">
                          {item.note}
                        </p>
                        <span className="inline-block mt-1.5 px-2 py-0.5 rounded-md bg-[#3E1C0A]/5 text-[#D9232E] text-[10px] font-bold">
                          {item.qty}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="text-[11px] sm:text-xs text-[#5C2C16]/70 mt-5 text-center sm:text-left">
                Note: For actual photos of counters, boards, cups &amp; stoves,
                please refer to the official Setup Kit PDF below.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#3E1C0A] text-white border border-[#E5A93C]/35 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-[#E5A93C]/20 text-[#E5A93C] flex items-center justify-center shrink-0">
              <FileText size={20} />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-[#E5A93C]">
                Equipment Photo Catalogue (PDF)
              </h3>
              <p className="text-[11px] sm:text-xs text-white/75">
                View or download real photos of every setup kit item.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setShowPdf(true)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#3E1C0A] text-xs font-bold hover:bg-[#FFF8F0] transition"
            >
              <Eye size={15} /> View PDF
            </button>
            <a
              href={SETUP_KIT_PDF}
              download="Shri-Siddheshwar-Setup-Kit.pdf"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#D9232E] text-white text-xs font-bold hover:bg-[#b81b25] transition"
            >
              <Download size={15} /> Download
            </a>
          </div>
        </div>
      </div>

      {showPdf && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setShowPdf(false)}
        >
          <div
            className="relative w-full max-w-4xl h-[85vh] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 bg-[#3E1C0A] text-white">
              <span className="font-bold text-sm text-[#E5A93C]">
                Setup Kit Photo Catalogue (PDF)
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={SETUP_KIT_PDF}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold transition"
                >
                  <ExternalLink size={14} /> Open
                </a>
                <button
                  type="button"
                  onClick={() => setShowPdf(false)}
                  className="w-8 h-8 rounded-lg bg-[#D9232E] text-white flex items-center justify-center hover:bg-[#b81b25] transition"
                  aria-label="Close PDF"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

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
