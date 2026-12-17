import React, { useState } from "react";
import axios from "axios";
import { Send, CheckCircle2, MessageCircle, Loader2 } from "lucide-react";
import { BRAND_INFO } from "../data/content";

export default function EnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    space: "Yes, I have a shop",
    budget: "₹1L – ₹2L",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  // Local test: http://localhost:5000 | Live: aapka Render backend URL
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await axios.post(`${API_URL}/api/enquiry`, formData);
      if (res.data.success) {
        setStatus({
          type: "success",
          message:
            "Thank you! Your enquiry has been sent. Our team will call you soon.",
        });
        setFormData({
          name: "",
          phone: "",
          city: "",
          space: "Yes, I have a shop",
          budget: "₹1L – ₹2L",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message:
          "Could not send email right now. Please click WhatsApp below to connect directly.",
      });
    } finally {
      setLoading(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello Shri Siddheshwar Jaggery Tea,\nName: ${formData.name}\nPhone: ${formData.phone}\nCity: ${formData.city}\nShop Space: ${formData.space}\nBudget: ${formData.budget}`,
  );

  return (
    <section id="enquiry" className="py-12 md:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 md:px-8">
        <div className="bg-[#FFF8F0] border border-[#E5A93C]/40 rounded-3xl p-6 sm:p-8 md:p-10 shadow-lg">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D9232E]">
              Apply Now
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#3E1C0A] mt-2">
              Start Your Franchise Journey
            </h2>
            <p className="text-sm text-[#5C2C16]/80 mt-2">
              Fill the form below for a free callback & franchise brochure.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#3E1C0A] mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-3 rounded-xl border border-[#E5A93C]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#D9232E] text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#3E1C0A] mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  inputMode="numeric"
                  required
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-[#E5A93C]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#D9232E] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#3E1C0A] mb-1">
                  City / State *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kolhapur, Maharashtra"
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-[#E5A93C]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#D9232E] text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#3E1C0A] mb-1">
                  Shop Space Available?
                </label>
                <select
                  value={formData.space}
                  onChange={(e) =>
                    setFormData({ ...formData, space: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-[#E5A93C]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#D9232E] text-sm"
                >
                  <option>Yes, I have a shop</option>
                  <option>Looking for a shop</option>
                  <option>Planning to start in 1–2 months</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#3E1C0A] mb-1">
                  Investment Budget
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) =>
                    setFormData({ ...formData, budget: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-[#E5A93C]/40 bg-white focus:outline-none focus:ring-2 focus:ring-[#D9232E] text-sm"
                >
                  <option>Under ₹1L</option>
                  <option>₹1L – ₹2L</option>
                  <option>₹2L – ₹3L</option>
                  <option>Above ₹3L</option>
                </select>
              </div>
            </div>

            {status.message && (
              <div
                className={`p-3.5 rounded-xl text-sm font-medium flex items-center gap-2 ${
                  status.type === "success"
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {status.type === "success" && (
                  <CheckCircle2 size={18} className="shrink-0" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#D9232E] text-white font-bold text-sm shadow-md hover:bg-[#b81b25] transition disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Send size={18} />
                )}
                {loading ? "Sending..." : "Submit Enquiry"}
              </button>

              <a
                href={`https://wa.me/${BRAND_INFO.whatsapp}?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-green-600 text-white font-bold text-sm shadow-md hover:bg-green-700 transition"
              >
                <MessageCircle size={18} />
                Send on WhatsApp
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
