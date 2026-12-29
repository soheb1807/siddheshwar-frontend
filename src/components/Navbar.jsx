import React, { useState } from "react";
import { Menu, X, PhoneCall, ArrowRight } from "lucide-react";
import { BRAND_INFO } from "../data/content";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { name: "About Us", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Outlets", href: "#outlets" },
    { name: "Reviews", href: "#reviews" },
    { name: "Setup Kit", href: "#setup-kit" },
    { name: "Profit Calc", href: "#calculator" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FFF8F0]/95 backdrop-blur-md border-b border-[#E5A93C]/35 shadow-[0_4px_20px_-10px_rgba(62,28,10,0.18)]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-[72px] flex items-center justify-between gap-3">
        <a
          href="#"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 shrink-0"
        >
          <img
            src="/images/logo.png"
            alt="Shri Siddheshwar Jaggery Tea"
            className="h-10 w-10 md:h-11 md:w-11 rounded-full object-cover shadow-md border-2 border-[#E5A93C]/50 bg-white"
          />
          <div className="leading-tight notranslate">
            <span className="block font-extrabold text-[#3E1C0A] text-sm sm:text-base md:text-lg tracking-tight">
              Shri Siddheshwar
            </span>
            <span className="block text-[10px] sm:text-[11px] font-bold text-[#D9232E] uppercase tracking-widest">
              Jaggery Tea
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-bold text-[#3E1C0A]/90 hover:text-[#D9232E] transition whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}

          <div className="h-5 w-px bg-[#E5A93C]/40" />

          <LanguageSwitcher />

          <a
            href="#enquiry"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#D9232E] text-white text-sm font-bold shadow-md hover:bg-[#b81b25] hover:-translate-y-0.5 transition-all whitespace-nowrap"
          >
            Apply Franchise <ArrowRight size={15} />
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${BRAND_INFO.phone}`}
            className="w-9 h-9 rounded-full bg-[#3E1C0A]/10 text-[#3E1C0A] flex items-center justify-center hover:bg-[#3E1C0A] hover:text-[#E5A93C] transition"
            aria-label="Call Now"
          >
            <PhoneCall size={17} />
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="w-9 h-9 rounded-xl bg-white border border-[#E5A93C]/35 text-[#3E1C0A] flex items-center justify-center shadow-sm"
            aria-label="Toggle Menu"
          >
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-[#FFF8F0] border-t border-[#E5A93C]/25 px-4 pt-3 pb-5 shadow-xl">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-[#E5A93C]/20">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5C2C16]/75">
              Language
            </span>
            <LanguageSwitcher />
          </div>

          <div className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2.5 px-2 text-base font-bold text-[#3E1C0A] hover:text-[#D9232E] hover:bg-[#FFF2E0] rounded-lg border-b border-[#E5A93C]/15 transition"
              >
                {link.name}
              </a>
            ))}
          </div>

          <a
            href="#enquiry"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3 mt-4 rounded-xl bg-[#D9232E] text-white font-bold shadow-md hover:bg-[#b81b25] transition"
          >
            Apply for Franchise <ArrowRight size={17} />
          </a>
        </div>
      )}
    </header>
  );
}
