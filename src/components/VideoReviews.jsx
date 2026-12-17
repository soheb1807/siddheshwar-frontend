import React, { useState, useRef } from "react";
import {
  Play,
  X,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { VIDEO_REVIEWS } from "../data/content";

// Inline Instagram SVG Icon (avoids lucide-react brand icon export errors)
function InstagramIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const INSTAGRAM_URL = "https://www.instagram.com/shri_siddeshwar_jaggery_tea/";

export default function VideoReviews() {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = direction === "left" ? -300 : 300;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <section id="reviews" className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header + Instagram Button + Desktop Scroll Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div className="text-center sm:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D9232E]">
              Our Happy Clients
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#3E1C0A] mt-1.5">
              Featured Franchise Stories
            </h2>
            <p className="text-sm text-[#5C2C16]/80 mt-1.5">
              A glimpse of feedback from our growing 125+ outlet family.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3">
            {/* Open Instagram Profile Button */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white text-xs sm:text-sm font-bold shadow-md hover:opacity-95 hover:scale-[1.02] transition"
            >
              <InstagramIcon className="w-4 h-4" />
              Follow @shri_siddeshwar_jaggery_tea
            </a>

            {/* Desktop Scroll Arrows */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => scroll("left")}
                className="w-10 h-10 rounded-full border border-[#E5A93C]/40 bg-[#FFF8F0] text-[#5C2C16] flex items-center justify-center hover:bg-[#5C2C16] hover:text-white transition"
                aria-label="Scroll Left"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => scroll("right")}
                className="w-10 h-10 rounded-full border border-[#E5A93C]/40 bg-[#FFF8F0] text-[#5C2C16] flex items-center justify-center hover:bg-[#5C2C16] hover:text-white transition"
                aria-label="Scroll Right"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Single-Row Horizontal Scrollable Reels */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory scroll-smooth"
        >
          {VIDEO_REVIEWS.map((review) => (
            <div
              key={review.id}
              onClick={() => setSelectedVideo(review)}
              className="snap-center shrink-0 w-[68%] sm:w-[230px] md:w-[245px] cursor-pointer group relative aspect-[9/15] rounded-2xl overflow-hidden bg-gradient-to-br from-[#5C2C16] to-[#3E1C0A] shadow-md hover:shadow-xl transition"
            >
              {/* Cover Photo */}
              {review.cover && (
                <img
                  src={review.cover}
                  alt={review.owner}
                  onError={(e) => {
                    e.target.style.display = "none";
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              )}

              {/* Dark Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15" />

              {/* Center Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-[#D9232E]/95 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                  <Play size={22} className="ml-0.5" />
                </div>
              </div>

              {/* Bottom Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <p className="text-xs text-white/90 line-clamp-2 mb-2">
                  "{review.title}"
                </p>
                <h3 className="font-bold text-sm text-[#E5A93C] truncate">
                  {review.owner}
                </h3>
                <p className="text-[11px] text-white/75 flex items-center gap-1 mt-0.5">
                  <MapPin size={11} /> {review.city}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA to View More Reels */}
        <div className="mt-6 text-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#5C2C16] hover:text-[#D9232E] transition"
          >
            <InstagramIcon className="w-4 h-4 text-[#D9232E]" />
            See more franchise stories on Instagram
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

      {/* Instagram Reel Embed Popup Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="relative w-full max-w-[360px] bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-[#D9232E] transition"
              aria-label="Close Video"
            >
              <X size={18} />
            </button>

            <iframe
              src={`https://www.instagram.com/reel/${selectedVideo.reelId}/embed/`}
              title={selectedVideo.owner}
              className="w-full h-[490px] border-0 bg-white"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
            />

            {/* Backup Direct Link */}
            <div className="p-3 bg-[#FFF8F0] border-t border-[#E5A93C]/30 flex items-center justify-between gap-2">
              <a
                href={`https://www.instagram.com/reel/${selectedVideo.reelId}/`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D9232E] hover:underline"
              >
                <InstagramIcon className="w-3.5 h-3.5" /> Open Reel
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#5C2C16] hover:underline"
              >
                Visit Profile <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
