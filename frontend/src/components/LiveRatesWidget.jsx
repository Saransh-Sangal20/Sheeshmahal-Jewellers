import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";
import useVaranasiRates from "@/hooks/useVaranasiRates";
import { calcDelta, formatINR } from "@/services/bullionRates";

export const LiveRatesWidget = () => {
  const { liveData, loading, refreshing, refresh } = useVaranasiRates();
  const [expanded, setExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState("22K");

  const today = liveData?.today;
  const yesterday = liveData?.comparisons?.yesterday;

  const activeConfig = {
    "22K": {
      label: "22K Gold Today",
      price: today?.["22K"],
      prev: yesterday?.["22K"],
      unit: "/ 10 g",
    },
    "24K": {
      label: "24K Gold Today",
      price: today?.["24K"],
      prev: yesterday?.["24K"],
      unit: "/ 10 g",
    },
    SILVER: {
      label: "Silver Today",
      price: today?.silverKg,
      prev: yesterday?.silverKg,
      unit: "/ kg",
    },
  }[activeTab];

  const delta = calcDelta(activeConfig.price, activeConfig.prev);
  const gold22Delta = calcDelta(today?.["22K"], yesterday?.["22K"]);
  const silverDelta = calcDelta(today?.silverKg, yesterday?.silverKg);

  return (
    <>
      {/* Desktop & Tablet Docked Right-Side Live Bullion Drawer */}
      <div
        className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 items-center"
        data-testid="live-rates-widget-desktop"
      >
        {/* Expandable Panel */}
        {expanded && (
          <div className="w-[268px] rounded-l-2xl bg-white/95 backdrop-blur-md border border-r-0 border-stone-200/90 shadow-2xl p-4 transition-all duration-300">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="inline-flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                </span>
                <span className="text-[10px] uppercase tracking-[0.18em] font-bold text-stone-500">
                  Varanasi Live
                </span>
              </div>
              <button
                type="button"
                onClick={refresh}
                aria-label="Refresh live rates"
                className="text-stone-400 hover:text-amber-600 transition-colors p-1 rounded-full"
              >
                <RefreshCw className={`w-3 h-3 ${refreshing ? "animate-spin" : ""}`} />
              </button>
            </div>

            {/* Quick Metal Tabs */}
            <div className="grid grid-cols-3 gap-1 rounded-full bg-stone-100 p-1 mb-3">
              {["22K", "24K", "SILVER"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full py-1 text-[10px] font-bold uppercase tracking-wider transition-all ${
                    activeTab === tab
                      ? "bg-stone-900 text-amber-400 shadow-sm"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {tab === "SILVER" ? "Silver" : tab}
                </button>
              ))}
            </div>

            {/* Active Price */}
            <div>
              <p className="text-[11px] uppercase tracking-wider font-semibold text-amber-700">
                {activeConfig.label}
              </p>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="font-num text-2xl font-bold text-stone-900">
                  {loading ? "Loading..." : formatINR(activeConfig.price)}
                </span>
                {!loading && (
                  <span className="text-xs text-stone-500">{activeConfig.unit}</span>
                )}
              </div>

              {!loading && activeConfig.prev && (
                <p
                  className={`text-[11px] font-semibold mt-1 ${
                    delta.direction === "up"
                      ? "text-emerald-700"
                      : delta.direction === "down"
                      ? "text-rose-700"
                      : "text-stone-500"
                  }`}
                >
                  {delta.direction === "up" ? "▲" : delta.direction === "down" ? "▼" : "•"}{" "}
                  {Math.abs(delta.pct).toFixed(2)}% vs yesterday
                </p>
              )}
            </div>

            {/* Mini secondary row + Link */}
            <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between gap-2 text-[11px]">
              <span className="text-stone-500">
                {activeTab === "SILVER"
                  ? `22K: ${formatINR(today?.["22K"])}`
                  : `Silver: ${formatINR(today?.silverKg)}/kg`}
              </span>
              <Link
                to="/rates"
                className="inline-flex items-center gap-1 font-semibold text-amber-700 hover:text-stone-900 transition-colors"
              >
                All Rates
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        )}

        {/* Vertical Toggle Handle */}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label={expanded ? "Collapse live rates widget" : "Expand live rates widget"}
          className="flex flex-col items-center justify-center gap-2 bg-stone-900 hover:bg-amber-600 text-amber-400 hover:text-white px-2 py-3.5 rounded-l-xl shadow-xl border border-r-0 border-stone-700 transition-colors"
        >
          <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold inline-flex items-center justify-center">
            ₹
          </span>
          <span
            className="text-[10px] font-bold tracking-[0.2em] uppercase"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            Live Rates
          </span>
          {expanded ? (
            <ChevronRight className="w-3.5 h-3.5" />
          ) : (
            <ChevronLeft className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {/* Mobile Compact Live Bullion Strip (Inline below Trust Bar, zero hero overlap) */}
      <div className="md:hidden px-4 sm:px-6 mt-4" data-testid="live-rates-widget-mobile">
        <div className="rounded-2xl bg-stone-900 text-white p-4 shadow-lg border border-stone-800">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-amber-400">
                Varanasi Live Rates
              </span>
            </div>
            <Link
              to="/rates"
              className="inline-flex items-center gap-1 rounded-full bg-amber-600 px-3 py-1 text-[11px] font-semibold text-white hover:bg-amber-500 transition-colors"
            >
              Calculator &amp; Chart
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/rates"
              className="rounded-xl bg-stone-800/80 border border-stone-700/70 p-3 block"
            >
              <span className="text-[10px] uppercase tracking-wider text-stone-400 block">
                22K Gold (10 g)
              </span>
              <span className="font-num text-lg font-bold text-white block mt-0.5">
                {loading ? "—" : formatINR(today?.["22K"])}
              </span>
              {!loading && yesterday?.["22K"] && (
                <span
                  className={`text-[10px] font-semibold ${
                    gold22Delta.direction === "up"
                      ? "text-emerald-400"
                      : "text-rose-400"
                  }`}
                >
                  {gold22Delta.direction === "up" ? "▲" : "▼"}{" "}
                  {Math.abs(gold22Delta.pct).toFixed(2)}%
                </span>
              )}
            </Link>

            <Link
              to="/rates"
              className="rounded-xl bg-stone-800/80 border border-stone-700/70 p-3 block"
            >
              <span className="text-[10px] uppercase tracking-wider text-stone-400 block">
                Silver (1 kg)
              </span>
              <span className="font-num text-lg font-bold text-white block mt-0.5">
                {loading ? "—" : formatINR(today?.silverKg)}
              </span>
              {!loading && yesterday?.silverKg && (
                <span
                  className={`text-[10px] font-semibold ${
                    silverDelta.direction === "up"
                      ? "text-emerald-400"
                      : "text-rose-400"
                  }`}
                >
                  {silverDelta.direction === "up" ? "▲" : "▼"}{" "}
                  {Math.abs(silverDelta.pct).toFixed(2)}%
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default LiveRatesWidget;
