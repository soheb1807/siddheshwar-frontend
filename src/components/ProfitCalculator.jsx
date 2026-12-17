import React, { useState } from "react";
import { TrendingUp } from "lucide-react";

export default function ProfitCalculator() {
  const [dailyCups, setDailyCups] = useState(300);
  const pricePerCup = 10;
  const marginPercent = 0.5;

  const dailyRevenue = dailyCups * pricePerCup;
  const monthlyRevenue = dailyRevenue * 30;
  const monthlyProfit = monthlyRevenue * marginPercent;

  return (
    <section
      id="calculator"
      className="py-12 md:py-20 bg-gradient-to-br from-[#5C2C16] to-[#3E1C0A] text-white"
    >
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#E5A93C]">
            Interactive ROI Estimator
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-2">
            Calculate Your Monthly Profit
          </h2>
          <p className="text-sm text-white/75 mt-2">
            Based on standard ₹10/cup pricing and 50% estimated profit margin.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-[#E5A93C]/30 rounded-3xl p-6 md:p-10 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm md:text-base font-semibold">
              Daily Cups Sold
            </span>
            <span className="text-2xl md:text-3xl font-extrabold text-[#E5A93C]">
              {dailyCups} cups/day
            </span>
          </div>

          <input
            type="range"
            min="100"
            max="1000"
            step="50"
            value={dailyCups}
            onChange={(e) => setDailyCups(Number(e.target.value))}
            className="w-full h-3 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#E5A93C]"
          />
          <div className="flex justify-between text-xs text-white/60 mt-2">
            <span>100 cups</span>
            <span>500 cups</span>
            <span>1,000 cups</span>
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <div className="p-4 rounded-2xl bg-black/25 text-center border border-white/10">
              <span className="block text-xs text-white/70">Daily Revenue</span>
              <span className="block text-xl font-extrabold mt-1">
                ₹{dailyRevenue.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-black/25 text-center border border-white/10">
              <span className="block text-xs text-white/70">
                Monthly Revenue
              </span>
              <span className="block text-xl font-extrabold mt-1">
                ₹{monthlyRevenue.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-[#E5A93C] text-[#3E1C0A] text-center shadow-lg">
              <span className="flex items-center justify-center gap-1 text-xs font-bold uppercase">
                <TrendingUp size={14} /> Est. Monthly Profit
              </span>
              <span className="block text-2xl font-extrabold mt-1">
                ₹{monthlyProfit.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-white/60 text-center mt-5">
            *Estimates are indicative and exclude rent, electricity, and staff
            salary.
          </p>
        </div>
      </div>
    </section>
  );
}
