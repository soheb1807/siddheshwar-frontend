import React from "react";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import { BRAND_INFO } from "../data/content";

export default function Footer() {
  return (
    <footer className="bg-[#3E1C0A] text-[#FFF8F0] pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-extrabold text-[#E5A93C]">
            {BRAND_INFO.name}
          </h3>
          <p className="text-xs text-white/75 mt-2">
            India’s Favourite Jaggery Tea brand with {BRAND_INFO.outletsCount}+
            outlets. Zero Franchise Fee • Zero Royalty • 50% Profit Margin.
          </p>
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs bg-white/10 px-3 py-1.5 rounded-full text-[#E5A93C]">
            <ShieldCheck size={14} /> GSTIN: {BRAND_INFO.gstin}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#E5A93C] mb-3">
            Registered Office
          </h4>
          <p className="text-xs text-white/80 font-semibold">
            {BRAND_INFO.legalName}
          </p>
          <p className="text-xs text-white/70 flex items-start gap-2 mt-2">
            <MapPin size={14} className="shrink-0 mt-0.5 text-[#E5A93C]" />
            {BRAND_INFO.address}
          </p>
          <p className="text-xs text-white/80 flex items-center gap-2 mt-2">
            <Phone size={14} className="text-[#E5A93C]" />
            <a href={`tel:${BRAND_INFO.phone}`} className="hover:underline">
              +91 {BRAND_INFO.phone}
            </a>
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-[#E5A93C] mb-3">
            Quick Links
          </h4>
          <ul className="space-y-2 text-xs text-white/75">
            <li>
              <a href="#highlights" className="hover:text-[#E5A93C]">
                Franchise Benefits
              </a>
            </li>
            <li>
              <a href="#menu" className="hover:text-[#E5A93C]">
                Menu & Pricing
              </a>
            </li>
            <li>
              <a href="#setup-kit" className="hover:text-[#E5A93C]">
                Setup Kit
              </a>
            </li>
            <li>
              <a href="#calculator" className="hover:text-[#E5A93C]">
                Profit Calculator
              </a>
            </li>
            <li>
              <a href="#enquiry" className="hover:text-[#E5A93C]">
                Apply for Franchise
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-10 pt-6 border-t border-white/15 text-center text-[11px] text-white/60">
        © {new Date().getFullYear()} {BRAND_INFO.legalName}. All rights
        reserved.
      </div>
    </footer>
  );
}
