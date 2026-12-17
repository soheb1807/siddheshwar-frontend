import React from "react";
import { Phone, MessageCircle, FileText } from "lucide-react";
import { BRAND_INFO } from "../data/content";

export default function MobileBottomBar() {
  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsapp}?text=${encodeURIComponent(
    "Hello Shri Siddheshwar Jaggery Tea, I am interested in your franchise.",
  )}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-[#E5A93C]/30 shadow-[0_-4px_15px_rgba(0,0,0,0.08)] grid grid-cols-3">
      <a
        href={`tel:${BRAND_INFO.phone}`}
        className="flex flex-col items-center justify-center py-2.5 text-[#5C2C16] active:bg-[#FFF8F0]"
      >
        <Phone size={18} />
        <span className="text-[11px] font-bold mt-1">Call Now</span>
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="flex flex-col items-center justify-center py-2.5 bg-green-600 text-white active:bg-green-700"
      >
        <MessageCircle size={18} />
        <span className="text-[11px] font-bold mt-1">WhatsApp</span>
      </a>
      <a
        href="#enquiry"
        className="flex flex-col items-center justify-center py-2.5 bg-[#D9232E] text-white active:bg-[#b81b25]"
      >
        <FileText size={18} />
        <span className="text-[11px] font-bold mt-1">Apply Now</span>
      </a>
    </div>
  );
}
