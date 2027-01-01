import React, { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  MapPin,
  Search,
  Navigation,
  Store,
  Sparkles,
  Hand,
  Lock,
} from "lucide-react";

const OUTLETS = [
  { id: 1, name: "Nippani", region: "Belagavi", lat: 16.3982, lng: 74.3827 },
  { id: 2, name: "Galataga", region: "Belagavi", lat: 16.4331, lng: 74.4774 },
  { id: 3, name: "Boargaon", region: "Belagavi", lat: 16.5882, lng: 74.5681 },
  { id: 4, name: "Kurundwad", region: "Kolhapur", lat: 16.6887, lng: 74.5977 },
  { id: 5, name: "Nilagi", region: "Belagavi", lat: 16.3112, lng: 74.5021 },
  { id: 6, name: "Sankeshwar", region: "Belagavi", lat: 16.2564, lng: 74.4822 },
  {
    id: 7,
    name: "Arabhavi Matt",
    region: "Belagavi",
    lat: 16.2244,
    lng: 74.8286,
  },
  { id: 8, name: "Gokak", region: "Belagavi", lat: 16.1691, lng: 74.8239 },
  {
    id: 9,
    name: "Maldinni Cross",
    region: "Belagavi",
    lat: 16.1432,
    lng: 74.8015,
  },
  { id: 10, name: "Yargatti", region: "Belagavi", lat: 15.9678, lng: 75.0191 },
  { id: 11, name: "Jeevapur", region: "Belagavi", lat: 15.9321, lng: 75.0612 },
  {
    id: 12,
    name: "Chachadi Cross",
    region: "Belagavi",
    lat: 15.8872,
    lng: 75.1145,
  },
  {
    id: 13,
    name: "Kariyamma Devi Temple",
    region: "Belagavi",
    lat: 15.9951,
    lng: 74.9912,
  },
  { id: 14, name: "Dharwad", region: "Dharwad", lat: 15.4589, lng: 75.0078 },
  { id: 15, name: "Gadag", region: "Gadag", lat: 15.4315, lng: 75.6355 },
  { id: 16, name: "Koujalagi", region: "Belagavi", lat: 16.1837, lng: 75.0641 },
  { id: 17, name: "Laxmeshwar", region: "Gadag", lat: 15.1257, lng: 75.4748 },
  { id: 18, name: "Nangnur", region: "Belagavi", lat: 16.2895, lng: 74.5934 },
  { id: 19, name: "Hunasyala", region: "Belagavi", lat: 16.1205, lng: 74.9412 },
  { id: 20, name: "Vijaypur", region: "Vijayapura", lat: 16.8302, lng: 75.71 },
  {
    id: 21,
    name: "Devar Hipparagi",
    region: "Vijayapura",
    lat: 16.6524,
    lng: 75.9518,
  },
  { id: 22, name: "Indi", region: "Vijayapura", lat: 17.1751, lng: 75.9619 },
  { id: 23, name: "Koppal", region: "Koppal", lat: 15.3547, lng: 76.1548 },
  { id: 24, name: "Raichur", region: "Raichur", lat: 16.2076, lng: 77.3463 },
  { id: 25, name: "Sindhanur", region: "Raichur", lat: 15.7745, lng: 76.7571 },
  {
    id: 26,
    name: "Alamatti Dam",
    region: "Vijayapura",
    lat: 16.3315,
    lng: 75.8878,
  },
  {
    id: 27,
    name: "Nidagundi",
    region: "Vijayapura",
    lat: 16.3422,
    lng: 75.9261,
  },
  { id: 28, name: "Kolar", region: "Kolar", lat: 13.1367, lng: 78.1291 },
  {
    id: 29,
    name: "Basavana Bagewadi",
    region: "Vijayapura",
    lat: 16.5754,
    lng: 75.9715,
  },
  {
    id: 30,
    name: "Kalaburagi",
    region: "Kalaburagi",
    lat: 17.3297,
    lng: 76.8343,
  },
  { id: 31, name: "Rahura", region: "Belagavi", lat: 16.3511, lng: 74.6114 },
];

const createBrandPin = (isActive) =>
  L.divIcon({
    className: "custom-tea-pin",
    html: `<div style="
      width:${isActive ? "34px" : "26px"};
      height:${isActive ? "34px" : "26px"};
      background:${isActive ? "#D9232E" : "#3E1C0A"};
      border:3px solid #E5A93C;
      border-radius:50%;
      box-shadow:0 4px 12px rgba(62,28,10,0.45);
      display:flex;
      align-items:center;
      justify-content:center;
      color:#FFF8F0;
      font-size:${isActive ? "15px" : "12px"};
      transition:all 0.25s ease;
    ">☕</div>`,
    iconSize: isActive ? [34, 34] : [26, 26],
    iconAnchor: isActive ? [17, 17] : [13, 13],
    popupAnchor: [0, -14],
  });

function MapFlyController({ target }) {
  const map = useMap();
  useEffect(() => {
    if (target) {
      map.flyTo([target.lat, target.lng], 11, { duration: 1.1 });
    }
  }, [target, map]);
  return null;
}

function MapTouchController({ isInteractive }) {
  const map = useMap();

  useEffect(() => {
    const updateInteraction = () => {
      const isDesktop = window.innerWidth >= 1024;
      if (isDesktop || isInteractive) {
        map.dragging.enable();
        map.touchZoom.enable();
      } else {
        map.dragging.disable();
        map.touchZoom.disable();
      }
    };

    updateInteraction();
    window.addEventListener("resize", updateInteraction);
    return () => window.removeEventListener("resize", updateInteraction);
  }, [isInteractive, map]);

  return null;
}

export default function OutletsMap() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(OUTLETS[0]);
  const [isMapInteractive, setIsMapInteractive] = useState(false);

  const filteredOutlets = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return OUTLETS;
    return OUTLETS.filter(
      (o) =>
        o.name.toLowerCase().includes(q) || o.region.toLowerCase().includes(q),
    );
  }, [search]);

  return (
    <section
      id="outlets"
      className="py-14 md:py-20 bg-[#FFF8F0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#D9232E] text-xs font-bold uppercase tracking-widest border border-[#E5A93C]/40 shadow-sm">
            <Sparkles size={13} /> Our Presence
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#3E1C0A] mt-3 leading-tight">
            Live Outlet Map Across{" "}
            <span className="text-[#D9232E]">Karnataka &amp; Beyond</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#5C2C16]/80 mt-2">
            Explore our thriving network of 130+ outlets across {OUTLETS.length}{" "}
            key towns and cities. Tap any city to locate it on the map.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-4 rounded-3xl bg-white border border-[#E5A93C]/40 border-b-[5px] border-b-[#3E1C0A]/15 shadow-lg p-4 flex flex-col max-h-[460px] lg:max-h-[540px]">
            <div className="relative mb-3">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C2C16]/50"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search city or district..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FFF8F0] border border-[#E5A93C]/35 text-sm text-[#3E1C0A] placeholder:text-[#5C2C16]/50 focus:outline-none focus:border-[#D9232E]"
              />
            </div>

            <div className="flex items-center justify-between text-[11px] font-bold text-[#5C2C16]/70 px-1 mb-2">
              <span>{filteredOutlets.length} Locations</span>
              <span className="text-[#D9232E]">130+ Total Outlets</span>
            </div>

            <div className="flex-1 overflow-y-auto pr-1 space-y-2">
              {filteredOutlets.map((outlet) => {
                const isActive = selected?.id === outlet.id;
                return (
                  <button
                    key={outlet.id}
                    type="button"
                    onClick={() => setSelected(outlet)}
                    className={`w-full text-left p-3 rounded-2xl border transition-all flex items-center justify-between gap-2 ${
                      isActive
                        ? "bg-[#3E1C0A] text-white border-[#E5A93C] shadow-md"
                        : "bg-[#FFFDF9] text-[#3E1C0A] border-[#E5A93C]/25 hover:border-[#E5A93C] hover:bg-[#FFF2E0]"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-extrabold ${
                          isActive
                            ? "bg-[#E5A93C] text-[#3E1C0A]"
                            : "bg-[#FFF2E0] text-[#5C2C16]"
                        }`}
                      >
                        {String(outlet.id).padStart(2, "0")}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold truncate notranslate">
                          {outlet.name}
                        </p>
                        <p
                          className={`text-[11px] truncate ${
                            isActive ? "text-white/75" : "text-[#5C2C16]/65"
                          }`}
                        >
                          {outlet.region}
                        </p>
                      </div>
                    </div>
                    <MapPin
                      size={16}
                      className={
                        isActive
                          ? "text-[#E5A93C] shrink-0"
                          : "text-[#D9232E]/70 shrink-0"
                      }
                    />
                  </button>
                );
              })}

              {filteredOutlets.length === 0 && (
                <div className="text-center py-8 text-sm text-[#5C2C16]/65">
                  No city matched &ldquo;{search}&rdquo;
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-8 rounded-3xl overflow-hidden border border-[#E5A93C]/45 border-b-[5px] border-b-[#3E1C0A]/20 shadow-xl bg-white relative h-[420px] sm:h-[480px] lg:h-[540px]">
            {/* Mobile Lock/Unlock Button */}
            <button
              type="button"
              onClick={() => setIsMapInteractive((prev) => !prev)}
              className={`lg:hidden absolute top-3 right-3 z-[500] px-3 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-1.5 border transition-all ${
                isMapInteractive
                  ? "bg-[#D9232E] text-white border-[#E5A93C]"
                  : "bg-[#3E1C0A]/90 text-[#FFF8F0] border-[#E5A93C]/50"
              }`}
            >
              {isMapInteractive ? (
                <>
                  <Lock size={13} /> Lock Map
                </>
              ) : (
                <>
                  <Hand size={13} /> Tap to Move Map
                </>
              )}
            </button>

            <MapContainer
              center={[16.1691, 75.5]}
              zoom={7}
              scrollWheelZoom={false}
              dragging={false}
              touchZoom={false}
              className={`w-full h-full z-0 ${
                !isMapInteractive ? "touch-pan-y lg:touch-auto" : ""
              }`}
            >
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <MapFlyController target={selected} />
              <MapTouchController isInteractive={isMapInteractive} />

              {OUTLETS.map((outlet) => {
                const isActive = selected?.id === outlet.id;
                const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `Shri Siddheshwar Jaggery Tea ${outlet.name}`,
                )}`;

                return (
                  <Marker
                    key={outlet.id}
                    position={[outlet.lat, outlet.lng]}
                    icon={createBrandPin(isActive)}
                    eventHandlers={{
                      click: () => setSelected(outlet),
                    }}
                  >
                    <Popup>
                      <div className="text-center p-1 min-w-[160px]">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#D9232E] m-0">
                          {outlet.region}
                        </p>
                        <h4 className="text-sm font-extrabold text-[#3E1C0A] my-0.5 notranslate">
                          {outlet.name}
                        </h4>
                        <p className="text-[11px] text-[#5C2C16]/80 mb-2">
                          Shri Siddheshwar Jaggery Tea
                        </p>
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#3E1C0A] text-[#E5A93C] text-[11px] font-bold no-underline"
                        >
                          <Navigation size={11} /> Directions
                        </a>
                      </div>
                    </Popup>
                  </Marker>
                );
              })}
            </MapContainer>

            {selected && (
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:min-w-[290px] z-[400] p-3.5 rounded-2xl bg-[#3E1C0A]/92 backdrop-blur-md text-white border border-[#E5A93C]/40 shadow-2xl flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#E5A93C]/20 text-[#E5A93C] flex items-center justify-center shrink-0">
                    <Store size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#E5A93C]">
                      Selected Location
                    </p>
                    <p className="text-sm font-extrabold truncate notranslate">
                      {selected.name} ({selected.region})
                    </p>
                  </div>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    `Shri Siddheshwar Jaggery Tea ${selected.name}`,
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-[#D9232E] text-white text-xs font-bold inline-flex items-center gap-1 shrink-0 hover:bg-[#b81b25] transition"
                >
                  <Navigation size={12} /> Go
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
