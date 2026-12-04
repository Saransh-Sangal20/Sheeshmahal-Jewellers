import { useMemo, useState } from "react";
import { Calculator, MessageCircle, Minus, Plus, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatINR, PURITY_CONFIG, PURITY_ORDER } from "@/services/bullionRates";

const WHATSAPP_NUMBER = "919194055066";

const WEIGHT_PRESETS = [
  { label: "1 g", grams: 1 },
  { label: "2 g", grams: 2 },
  { label: "5 g", grams: 5 },
  { label: "8 g", grams: 8 },
  { label: "10 g", grams: 10 },
  { label: "1 tola", grams: 11.664 },
  { label: "20 g", grams: 20 },
  { label: "50 g", grams: 50 },
];

export const PriceCalculator = ({ today }) => {
  const [selectedMetal, setSelectedMetal] = useState("22K");
  const [weightGrams, setWeightGrams] = useState(10);
  const [makingPct, setMakingPct] = useState(12);

  const perGramRates = useMemo(() => {
    if (!today) {
      return { "24K": 0, "22K": 0, "18K": 0, "14K": 0, SILVER: 0 };
    }
    return {
      "24K": today["24K"] / 10,
      "22K": today["22K"] / 10,
      "18K": today["18K"] / 10,
      "14K": today["14K"] / 10,
      SILVER: today.silverKg / 1000,
    };
  }, [today]);

  const activeRatePerGram = perGramRates[selectedMetal] || 0;
  const safeWeight = Math.max(0.1, Number(weightGrams) || 0);

  const metalValue = Math.round(activeRatePerGram * safeWeight);
  const makingCharge = Math.round((metalValue * makingPct) / 100);
  const gstAmount = Math.round((metalValue + makingCharge) * 0.03);
  const totalEstimate = metalValue + makingCharge + gstAmount;
  const allInPerGram = safeWeight > 0 ? Math.round(totalEstimate / safeWeight) : 0;

  const metalSharePct = totalEstimate > 0 ? (metalValue / totalEstimate) * 100 : 100;
  const makingSharePct = totalEstimate > 0 ? (makingCharge / totalEstimate) * 100 : 0;

  const metalDisplayName =
    selectedMetal === "SILVER" ? "999 Silver" : `${selectedMetal} Gold`;

  const whatsappText = `Hi Sheeshmahal Jewellers! I used your Varanasi rate calculator for ${safeWeight}g of ${metalDisplayName} (${makingPct}% making). Estimated total: ${formatINR(
    totalEstimate
  )}. Could you share available designs and final showroom pricing?`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappText)}`;

  const handleReset = () => {
    setSelectedMetal("22K");
    setWeightGrams(10);
    setMakingPct(12);
  };

  return (
    <section
      id="calculator"
      className="py-12 sm:py-16"
      aria-labelledby="calculator-heading"
    >
      <div className="mb-8">
        <span className="uppercase tracking-[0.26em] text-xs text-amber-600 font-semibold mb-2 block">
          Interactive Estimator
        </span>
        <h2
          id="calculator-heading"
          className="font-serif text-2xl sm:text-3xl md:text-4xl text-stone-900 font-semibold flex items-center gap-3"
        >
          <span className="w-10 h-10 rounded-xl bg-stone-900 text-amber-400 inline-flex items-center justify-center flex-shrink-0">
            <Calculator className="w-5 h-5" />
          </span>
          Gold &amp; Silver Price Calculator
        </h2>
        <p className="text-stone-600 text-sm sm:text-base mt-2">
          Estimate the showroom price of your jewellery at today&apos;s live Varanasi rate.
        </p>
      </div>

      <div className="rounded-3xl bg-white border border-stone-200/80 shadow-sm p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Purity / Metal */}
            <div>
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-700 text-xs font-bold inline-flex items-center justify-center">
                  1
                </span>
                <span className="text-sm font-semibold text-stone-900">
                  Choose Metal &amp; Purity
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {PURITY_ORDER.map((purity) => {
                  const active = selectedMetal === purity;
                  return (
                    <button
                      key={purity}
                      type="button"
                      onClick={() => setSelectedMetal(purity)}
                      className={`rounded-2xl border p-3 text-center transition-all duration-200 ${
                        active
                          ? "bg-stone-900 border-stone-900 text-white shadow-md"
                          : "bg-stone-50/70 border-stone-200 text-stone-800 hover:border-amber-400 hover:bg-white"
                      }`}
                    >
                      <span
                        className={`block font-num text-lg font-bold ${
                          active ? "text-amber-400" : "text-stone-900"
                        }`}
                      >
                        {PURITY_CONFIG[purity].shortLabel}
                      </span>
                      <span
                        className={`block font-num text-[11px] mt-0.5 ${
                          active ? "text-stone-300" : "text-stone-500"
                        }`}
                      >
                        {formatINR(Math.round(perGramRates[purity]))}/g
                      </span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setSelectedMetal("SILVER")}
                  className={`col-span-2 sm:col-span-1 rounded-2xl border p-3 text-center transition-all duration-200 ${
                    selectedMetal === "SILVER"
                      ? "bg-stone-900 border-stone-900 text-white shadow-md"
                      : "bg-stone-50/70 border-stone-200 text-stone-800 hover:border-amber-400 hover:bg-white"
                  }`}
                >
                  <span
                    className={`block font-num text-lg font-bold ${
                      selectedMetal === "SILVER" ? "text-amber-400" : "text-stone-900"
                    }`}
                  >
                    Silver
                  </span>
                  <span
                    className={`block font-num text-[11px] mt-0.5 ${
                      selectedMetal === "SILVER" ? "text-stone-300" : "text-stone-500"
                    }`}
                  >
                    {formatINR(Math.round(perGramRates.SILVER))}/g
                  </span>
                </button>
              </div>
            </div>

            {/* Step 2: Weight */}
            <div>
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-700 text-xs font-bold inline-flex items-center justify-center">
                  2
                </span>
                <span className="text-sm font-semibold text-stone-900">
                  Weight (in grams)
                </span>
              </div>

              <div className="flex items-center rounded-2xl border border-stone-200 bg-stone-50/70 p-1.5 max-w-sm">
                <button
                  type="button"
                  onClick={() =>
                    setWeightGrams((w) => Math.max(1, Number((Number(w) - 1).toFixed(2))))
                  }
                  aria-label="Decrease weight"
                  className="w-11 h-11 rounded-xl bg-white border border-stone-200 text-stone-800 hover:bg-stone-900 hover:text-white inline-flex items-center justify-center transition-colors flex-shrink-0"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <div className="flex-1 flex items-center justify-center gap-1.5 px-3">
                  <input
                    type="number"
                    min="0.5"
                    step="0.5"
                    value={weightGrams}
                    onChange={(e) => setWeightGrams(e.target.value)}
                    aria-label="Weight in grams"
                    className="w-20 text-center font-num text-xl font-bold text-stone-900 bg-transparent focus:outline-none"
                  />
                  <span className="text-xs text-stone-500 font-medium">grams</span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setWeightGrams((w) => Number((Number(w) + 1).toFixed(2)))
                  }
                  aria-label="Increase weight"
                  className="w-11 h-11 rounded-xl bg-white border border-stone-200 text-stone-800 hover:bg-stone-900 hover:text-white inline-flex items-center justify-center transition-colors flex-shrink-0"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap gap-2 mt-3.5">
                {WEIGHT_PRESETS.map((preset) => {
                  const isActive = Math.abs(Number(weightGrams) - preset.grams) < 0.01;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setWeightGrams(preset.grams)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-all ${
                        isActive
                          ? "bg-stone-900 border-stone-900 text-amber-400"
                          : "bg-white border-stone-200 text-stone-700 hover:border-amber-500 hover:text-stone-900"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-stone-500 mt-2">
                1 tola = 11.664 g • Tip: Try 100 g or 1000 g for silver bars/utensils.
              </p>
            </div>

            {/* Step 3: Making Charge */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-700 text-xs font-bold inline-flex items-center justify-center">
                    3
                  </span>
                  <span className="text-sm font-semibold text-stone-900">
                    Estimated Making Charge
                  </span>
                </div>
                <span className="rounded-full bg-amber-50 border border-amber-200 px-3.5 py-1 text-xs font-bold text-amber-700">
                  {makingPct}%
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="30"
                step="1"
                value={makingPct}
                onChange={(e) => setMakingPct(Number(e.target.value))}
                aria-label="Making charge percentage"
                className="w-full h-2 rounded-full bg-stone-200 accent-amber-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-stone-400 mt-1.5 font-medium">
                <span>0% (Bullion/Coin)</span>
                <span>15%</span>
                <span>30% (Intricate Bridal)</span>
              </div>
            </div>
          </div>

          {/* Live Output Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-stone-900 text-white p-6 sm:p-7 shadow-xl border border-stone-800">
              <span className="uppercase tracking-[0.22em] text-[11px] text-amber-400 font-semibold block">
                Estimated Jewellery Price
              </span>
              <div className="mt-2 font-num text-3xl sm:text-4xl font-bold text-white">
                {formatINR(totalEstimate)}
              </div>
              <p className="font-num text-xs text-stone-400 mt-1.5">
                {metalDisplayName} · {safeWeight} g · {formatINR(allInPerGram)}/g all-in
              </p>

              {/* Proportion bar */}
              <div className="mt-5 h-2.5 w-full rounded-full bg-stone-700 overflow-hidden flex">
                <div
                  className="bg-amber-400 transition-all duration-300"
                  style={{ width: `${metalSharePct}%` }}
                  title="Metal Value"
                />
                <div
                  className="bg-amber-600 transition-all duration-300"
                  style={{ width: `${makingSharePct}%` }}
                  title="Making Charge"
                />
              </div>

              {/* Breakdown */}
              <div className="mt-6 space-y-3 border-t border-stone-800 pt-5 text-sm">
                <div className="flex items-center justify-between text-stone-300">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    {selectedMetal === "SILVER" ? "Silver value" : "Gold value"}
                  </span>
                  <span className="font-num font-semibold text-white">{formatINR(metalValue)}</span>
                </div>
                <div className="flex items-center justify-between text-stone-300">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-600" />
                    Making charge ({makingPct}%)
                  </span>
                  <span className="font-num font-semibold text-white">{formatINR(makingCharge)}</span>
                </div>
                <div className="flex items-center justify-between text-stone-300">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-stone-500" />
                    GST (3%)
                  </span>
                  <span className="font-num font-semibold text-white">{formatINR(gstAmount)}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-7 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-3">
                <Button
                  asChild
                  className="w-full rounded-full bg-amber-600 text-white hover:bg-stone-50 hover:text-stone-900 py-6 uppercase tracking-widest text-xs font-bold transition-all duration-300"
                >
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Quote on WhatsApp
                  </a>
                </Button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-1.5 text-xs text-stone-400 hover:text-amber-400 px-3 py-2 transition-colors flex-shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-stone-500 mt-5">
          * Estimate only: BIS hallmarking fee, diamond/stone charges, and exact making charges for your chosen design are confirmed at our Varanasi showroom.
        </p>
      </div>
    </section>
  );
};

export default PriceCalculator;
