import React, { useState } from "react";
import { Menu, X, PhoneCall } from "lucide-react";
import { BRAND_INFO } from "../data/content";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "Benefits", href: "#highlights" },
    { name: "About Us", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Setup Kit", href: "#setup-kit" },
    { name: "Profit Calc", href: "#calculator" },
    { name: "Reviews", href: "#reviews" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FFF8F0]/95 backdrop-blur-md border-b border-[#E5A93C]/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-2">
        {/* Brand Logo / Name */}
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <img
            src="/images/logo.png"
            alt="Shri Siddheshwar Jaggery Tea"
            className="h-11 w-11 rounded-full object-cover shadow-md border border-[#E5A93C]/40 bg-white"
          />
          <div className="leading-tight notranslate">
            <span className="block font-extrabold text-[#5C2C16] text-base md:text-lg tracking-tight">
              Shri Siddheshwar
            </span>
            <span className="block text-[11px] font-semibold text-[#D9232E] uppercase tracking-wider">
              Jaggery Tea
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-[#3E1C0A] hover:text-[#D9232E] transition whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}

          {/* Language Switcher (Desktop) */}
          <LanguageSwitcher />

          <a
            href="#enquiry"
            className="px-5 py-2.5 rounded-full bg-[#D9232E] text-white text-sm font-bold shadow-md hover:bg-[#b81b25] transition whitespace-nowrap"
          >
            Apply Franchise
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={`tel:${BRAND_INFO.phone}`}
            className="p-2 rounded-full bg-[#5C2C16]/10 text-[#5C2C16]"
            aria-label="Call Now"
          >
            <PhoneCall size={18} />
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-lg text-[#5C2C16] hover:bg-[#5C2C16]/10"
            aria-label="Toggle Menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden bg-[#FFF8F0] border-t border-[#E5A93C]/20 px-4 py-4 space-y-3 shadow-lg">
          {/* Language Switcher (Mobile) */}
          <div className="flex items-center justify-between pb-3 border-b border-[#E5A93C]/20">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5C2C16]/75">
              Language
            </span>
            <LanguageSwitcher />
          </div>

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-base font-semibold text-[#3E1C0A] border-b border-[#E5A93C]/15"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#enquiry"
            onClick={() => setOpen(false)}
            className="block text-center w-full py-3 mt-2 rounded-xl bg-[#D9232E] text-white font-bold shadow"
          >
            Apply for Franchise
          </a>
        </div>
      )}
    </header>
  );
}
