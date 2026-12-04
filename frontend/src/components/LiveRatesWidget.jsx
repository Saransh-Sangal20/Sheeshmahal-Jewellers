import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  RefreshCw,
  X,
} from "lucide-react";
import useVaranasiRates from "@/hooks/useVaranasiRates";
import { calcDelta, formatINR } from "@/services/bullionRates";

export const LiveRatesWidget = () => {
  const { liveData, loading, refreshing, refresh } = useVaranasiRates();
  const [desktopExpanded, setDesktopExpanded] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("22K");

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setDesktopExpanded(true);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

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

  return (
    <>
      {/* =====================================================================
          MOBILE & SMALL SCREENS (< 768px): Minimal floating pill + expandable card
          Positioned bottom-left so it never overlaps Hero text or bottom-right WhatsApp
         ===================================================================== */}
      <div
        className="md:hidden fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 max-w-[calc(100vw-5.5rem)]"
        data-testid="live-rates-widget-mobile"
      >
        {/* Expandable Popover Card on Mobile */}
        {mobileOpen && (
          <div className="mb-2.5 w-[min(300px,calc(100vw-2rem))] rounded-2xl bg-white/95 backdrop-blur-md border border-stone-200 shadow-2xl p-4 animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-stone-100">
              <div className="inline-flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                </span>
                <span className="text-[11px] uppercase tracking-widest font-bold text-stone-700">
                  Varanasi Live Rates
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={refresh}
                  aria-label="Refresh live rates"
                  className="p-1.5 rounded-full text-stone-400 hover:text-amber-600 transition-colors"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
                </button>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close live rates"
                  className="p-1.5 rounded-full text-stone-400 hover:text-stone-900 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mt-3">
              <div className="rounded-xl bg-amber-50/70 border border-amber-200/70 p-2.5">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-amber-800 block">
                  22K Gold / 10g
                </span>
                <span className="font-num text-base font-bold text-stone-900 block mt-0.5">
                  {loading ? "—" : formatINR(today?.["22K"])}
                </span>
              </div>
              <div className="rounded-xl bg-stone-50 border border-stone-200/70 p-2.5">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-stone-600 block">
                  24K Gold / 10g
                </span>
                <span className="font-num text-base font-bold text-stone-900 block mt-0.5">
                  {loading ? "—" : formatINR(today?.["24K"])}
                </span>
              </div>
              <div className="rounded-xl bg-stone-50 border border-stone-200/70 p-2.5">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-stone-600 block">
                  18K Gold / 10g
                </span>
                <span className="font-num text-base font-bold text-stone-900 block mt-0.5">
                  {loading ? "—" : formatINR(today?.["18K"])}
                </span>
              </div>
              <div className="rounded-xl bg-stone-50 border border-stone-200/70 p-2.5">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-stone-600 block">
                  Silver / 1 kg
                </span>
                <span className="font-num text-base font-bold text-stone-900 block mt-0.5">
                  {loading ? "—" : formatINR(today?.silverKg)}
                </span>
              </div>
            </div>

            <Link
              to="/rates"
              className="mt-3 w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-stone-900 hover:bg-amber-600 text-white py-2.5 px-4 text-[11px] font-semibold uppercase tracking-widest transition-colors"
            >
              Calculator &amp; Trend Chart
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* Minimal Floating Pill Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle live Varanasi gold and silver rates"
          className="inline-flex items-center gap-2 sm:gap-2.5 rounded-full bg-stone-900/95 backdrop-blur-md text-white pl-3 pr-3.5 py-2 sm:py-2.5 shadow-xl border border-amber-500/40 hover:border-amber-400 transition-all active:scale-95"
        >
          <span className="relative flex h-2 w-2 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>

          <div className="flex items-baseline gap-1.5 text-left">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-wider font-bold text-amber-400">
              22K
            </span>
            <span className="font-num text-xs sm:text-sm font-bold text-white whitespace-nowrap">
              {loading ? "Live Rates..." : formatINR(today?.["22K"])}
            </span>
            <span className="hidden sm:inline font-num text-[10px] text-stone-400">
              /10g
            </span>
          </div>

          {!loading && yesterday?.["22K"] && (
            <span
              className={`font-num text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                gold22Delta.direction === "up"
                  ? "bg-emerald-500/20 text-emerald-300"
                  : gold22Delta.direction === "down"
                  ? "bg-rose-500/20 text-rose-300"
                  : "bg-stone-700 text-stone-300"
              }`}
            >
              {gold22Delta.direction === "up" ? "▲" : "▼"}
              {Math.abs(gold22Delta.pct).toFixed(1)}%
            </span>
          )}

          {mobileOpen ? (
            <ChevronDown className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
          ) : (
            <ChevronUp className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
          )}
        </button>
      </div>

      {/* =====================================================================
          TABLET & DESKTOP (>= 768px): Docked Right-Side Progressive Drawer
          Grows smoothly from md (240px) -> lg (268px) -> xl (304px)
         ===================================================================== */}
      <div
        className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 items-center"
        data-testid="live-rates-widget-desktop"
      >
        {/* Expandable Panel */}
        {desktopExpanded && (
          <div className="w-[240px] lg:w-[272px] xl:w-[304px] rounded-l-2xl bg-white/95 backdrop-blur-md border border-r-0 border-stone-200/90 shadow-2xl p-4 xl:p-5 transition-all duration-300">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="inline-flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                </span>
                <span className="text-[10px] xl:text-[11px] uppercase tracking-[0.18em] font-bold text-stone-500">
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
                  className={`rounded-full py-1 text-[10px] xl:text-[11px] font-bold uppercase tracking-wider transition-all ${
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
                <span className="font-num text-xl lg:text-2xl xl:text-[26px] font-bold text-stone-900">
                  {loading ? "Loading..." : formatINR(activeConfig.price)}
                </span>
                {!loading && (
                  <span className="text-xs text-stone-500">{activeConfig.unit}</span>
                )}
              </div>

              {!loading && activeConfig.prev && (
                <p
                  className={`font-num text-[11px] font-semibold mt-1 ${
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

            {/* Extra Breakdown on Large Desktop Screens (xl+) */}
            {!loading && (
              <div className="hidden xl:grid grid-cols-3 gap-1.5 mt-3.5 pt-3 border-t border-stone-100 text-center">
                <div className="rounded-lg bg-stone-50 p-1.5">
                  <span className="block text-[10px] text-stone-500 font-medium">24K</span>
                  <span className="font-num text-[11px] font-bold text-stone-900">
                    {formatINR(today?.["24K"])}
                  </span>
                </div>
                <div className="rounded-lg bg-stone-50 p-1.5">
                  <span className="block text-[10px] text-stone-500 font-medium">18K</span>
                  <span className="font-num text-[11px] font-bold text-stone-900">
                    {formatINR(today?.["18K"])}
                  </span>
                </div>
                <div className="rounded-lg bg-stone-50 p-1.5">
                  <span className="block text-[10px] text-stone-500 font-medium">Silver/kg</span>
                  <span className="font-num text-[11px] font-bold text-stone-900">
                    {formatINR(today?.silverKg)}
                  </span>
                </div>
              </div>
            )}

            {/* Footer Row + Link */}
            <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between gap-2 text-[11px]">
              <span className="xl:hidden font-num text-stone-500 truncate">
                {activeTab === "SILVER"
                  ? `22K: ${formatINR(today?.["22K"])}`
                  : `Silver: ${formatINR(today?.silverKg)}/kg`}
              </span>
              <span className="hidden xl:inline text-stone-500">
                Calculator &amp; History
              </span>
              <Link
                to="/rates"
                className="inline-flex items-center gap-1 font-semibold text-amber-700 hover:text-stone-900 transition-colors flex-shrink-0"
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
          onClick={() => setDesktopExpanded((v) => !v)}
          aria-label={
            desktopExpanded ? "Collapse live rates widget" : "Expand live rates widget"
          }
          className="flex flex-col items-center justify-center gap-2 bg-stone-900 hover:bg-amber-600 text-amber-400 hover:text-white px-2 lg:px-2.5 py-3.5 rounded-l-xl shadow-xl border border-r-0 border-stone-700 transition-colors"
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
          {desktopExpanded ? (
            <ChevronRight className="w-3.5 h-3.5" />
          ) : (
            <ChevronLeft className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
    </>
  );
};

export default LiveRatesWidget;
