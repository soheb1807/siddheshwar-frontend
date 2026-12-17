import React, { useState } from "react";
import { Globe } from "lucide-react";

const LANGUAGES = [
  { code: "en", label: "EN" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "mr", label: "मराठी" },
];

export default function LanguageSwitcher() {
  const [active, setActive] = useState("en");

  const changeLanguage = (langCode) => {
    setActive(langCode);
    const select = document.querySelector(".goog-te-combo");
    if (select) {
      select.value = langCode;
      select.dispatchEvent(new Event("change"));
    } else {
      // Fallback cookie for instant reload if widget is still loading
      document.cookie = `googtrans=/en/${langCode}; path=/`;
      window.location.reload();
    }
  };

  return (
    <div className="inline-flex items-center gap-1 bg-[#FFF8F0] border border-[#E5A93C]/40 rounded-full p-1 shadow-sm">
      <Globe
        size={14}
        className="text-[#5C2C16] ml-1.5 mr-0.5 hidden sm:block"
      />
      {LANGUAGES.map((lang) => (
        <button
          key={lang.code}
          onClick={() => changeLanguage(lang.code)}
          className={`px-2.5 py-1 rounded-full text-xs font-bold transition ${
            active === lang.code
              ? "bg-[#5C2C16] text-[#E5A93C] shadow-sm"
              : "text-[#3E1C0A] hover:bg-[#E5A93C]/20"
          }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
