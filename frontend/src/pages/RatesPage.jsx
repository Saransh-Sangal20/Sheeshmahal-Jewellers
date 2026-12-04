import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  RefreshCw,
  MessageCircle,
  Phone,
  MapPin,
  Calculator,
  ChevronRight,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/components/Seo";
import useVaranasiRates from "@/hooks/useVaranasiRates";
import {
  calcDelta,
  formatFullDate,
  formatINR,
  PURITY_CONFIG,
  PURITY_ORDER,
} from "@/services/bullionRates";
import RatesTables from "@/components/rates/RatesTables";
import PriceTrendChart from "@/components/rates/PriceTrendChart";
import PriceCalculator from "@/components/rates/PriceCalculator";
import BuyingGuideAndFaq from "@/components/rates/BuyingGuideAndFaq";

const WHATSAPP_NUMBER = "919194055066";

export const RatesPage = () => {
  const {
    liveData,
    historyData,
    loading,
    historyLoading,
    refreshing,
    error,
    refresh,
  } = useVaranasiRates({ includeHistory: true });

  const today = liveData?.today;
  const yesterday = liveData?.comparisons?.yesterday;

  const formattedToday = today?.date ? formatFullDate(today.date) : "Today";
  const lastUpdatedTime = liveData?.fetchedAt
    ? new Date(liveData.fetchedAt).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  const whatsappRateMsg = today
    ? `Hi Sheeshmahal Jewellers! I checked today's live Varanasi rates on your website (24K: ${formatINR(
        today["24K"]
      )}, 22K: ${formatINR(today["22K"])}, Silver: ${formatINR(
        today.silverKg
      )}/kg). Could you share today's counter details?`
    : "Hi Sheeshmahal Jewellers! Please share today's gold and silver rates in Varanasi.";

  const silverDelta = calcDelta(today?.silverKg, yesterday?.silverKg);

  return (
    <div className="bg-stone-50 min-h-screen" data-testid="rates-page">
      <Seo
        title="Gold & Silver Rate Today in Varanasi | 24K, 22K, 18K, 14K & Silver"
        description="Check live gold and silver rates today in Varanasi at Sheeshmahal Jewellers. View 24K, 22K, 18K, 14K gold prices, silver rate per kg, interactive jewellery calculator, and historical price charts."
        keywords={[
          "gold rate today in Varanasi",
          "silver rate today in Varanasi",
          "22K gold price Varanasi",
          "24K gold price Varanasi",
          "Sheeshmahal Jewellers rates",
        ]}
      />

      {/* Editorial Header */}
      <section className="bg-gradient-to-b from-amber-50/75 via-stone-50 to-stone-50 border-b border-stone-200/70 pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-stone-500 mb-5"
          >
            <Link to="/" className="hover:text-amber-700 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <span className="text-stone-800 font-medium">
              Gold &amp; Silver Rates in Varanasi
            </span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-900 font-semibold leading-tight">
              Gold &amp; Silver Rate Today in Varanasi{" "}
              <span className="font-num text-amber-600 font-semibold text-2xl sm:text-3xl lg:text-4xl">
                ({formattedToday})
              </span>
            </h1>

            <p className="text-stone-600 text-sm sm:text-base mt-3 max-w-3xl leading-relaxed">
              {today ? (
                <>
                  Today&apos;s live Varanasi rate is{" "}
                  <strong className="text-stone-900">{formatINR(today["22K"])}</strong> per 10 g for 22K,{" "}
                  <strong className="text-stone-900">{formatINR(today["24K"])}</strong> for 24K,{" "}
                  <strong className="text-stone-900">{formatINR(today["18K"])}</strong> for 18K,{" "}
                  <strong className="text-stone-900">{formatINR(today["14K"])}</strong> for 14K, and{" "}
                  <strong className="text-stone-900">{formatINR(today.silverKg)}</strong> per kg for silver.
                </>
              ) : (
                "Fetching real-time gold and silver bullion rates for Varanasi..."
              )}
            </p>

            {/* Live Status Pill + Refresh */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-stone-200/90 px-4 py-1.5 text-xs text-stone-700 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                </span>
                <span>
                  {lastUpdatedTime
                    ? `Live Varanasi Feed • Updated ${lastUpdatedTime}, ${formattedToday}`
                    : "Connecting to live bullion feed..."}
                </span>
              </div>

              <button
                type="button"
                onClick={refresh}
                disabled={refreshing}
                className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-3.5 py-1.5 text-xs font-semibold text-stone-700 hover:border-amber-500 hover:text-amber-700 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
                {refreshing ? "Refreshing..." : "Refresh Rates"}
              </button>
            </div>

            {error && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 px-4 py-2.5 text-xs text-rose-700">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error} Please try refreshing in a moment.</span>
              </div>
            )}
          </motion.div>

          {/* 4 Gold Purity Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-8">
            {PURITY_ORDER.map((purity) => {
              const cfg = PURITY_CONFIG[purity];
              const rate10g = today?.[purity];
              const prev10g = yesterday?.[purity];
              const delta = calcDelta(rate10g, prev10g);
              const isPopular = cfg.popular;

              return (
                <motion.div
                  key={purity}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className={`rounded-2xl bg-white p-5 sm:p-6 shadow-sm transition-all duration-300 hover:shadow-lg ${
                    isPopular
                      ? "border-2 border-amber-500 ring-4 ring-amber-500/10"
                      : "border border-stone-200/80"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-num text-xl font-bold text-amber-700">
                        {cfg.shortLabel}
                      </span>
                      <span className="rounded-md bg-stone-100 border border-stone-200 px-2 py-0.5 text-[11px] font-num font-medium text-stone-600">
                        {cfg.code}
                      </span>
                    </div>
                    {isPopular && (
                      <span className="rounded-full bg-stone-900 text-amber-400 px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-bold">
                        Most Bought
                      </span>
                    )}
                  </div>

                  {loading ? (
                    <div className="animate-pulse space-y-2 py-2">
                      <div className="h-8 bg-stone-200 rounded-lg w-3/4" />
                      <div className="h-4 bg-stone-100 rounded-lg w-1/2" />
                    </div>
                  ) : (
                    <>
                      <div className="font-num text-2xl sm:text-3xl font-bold text-stone-900">
                        {formatINR(rate10g)}
                      </div>
                      <p className="font-num text-xs text-stone-500 mt-1">
                        per 10 g · {formatINR(rate10g ? Math.round(rate10g / 10) : 0)}/g
                      </p>

                      <div className="mt-4 pt-3 border-t border-stone-100 text-xs">
                        {prev10g ? (
                          <span
                            className={`inline-flex items-center gap-1 font-semibold ${
                              delta.direction === "up"
                                ? "text-emerald-700"
                                : delta.direction === "down"
                                ? "text-rose-700"
                                : "text-stone-500"
                            }`}
                          >
                            <span>
                              {delta.direction === "up"
                                ? "▲"
                                : delta.direction === "down"
                                ? "▼"
                                : "•"}
                            </span>
                            <span>
                              {formatINR(Math.abs(delta.diff))} (
                              {Math.abs(delta.pct).toFixed(2)}%) vs yesterday
                            </span>
                          </span>
                        ) : (
                          <span className="text-stone-400">Live Varanasi counter rate</span>
                        )}
                      </div>
                    </>
                  )}
                </motion.div>
              );
            })}
          </div>

          <p className="text-xs text-stone-500 mt-4">
            Live Varanasi bullion estimates derived from real-time global XAU/XAG spot and USD/INR exchange rates. Final showroom counter billing is confirmed in person or via phone.
          </p>

          {/* Action CTAs */}
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              asChild
              className="rounded-full bg-stone-900 text-white hover:bg-amber-600 px-6 py-5 uppercase tracking-widest text-xs font-bold transition-all duration-300"
            >
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  whatsappRateMsg
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-4 h-4 mr-2 text-amber-400" />
                WhatsApp for Today&apos;s Rate
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="group rounded-full border-stone-300 bg-white text-stone-900 hover:bg-amber-600 hover:text-white hover:border-amber-600 px-6 py-5 uppercase tracking-widest text-xs font-bold transition-all duration-300"
            >
              <a href="tel:+919839555066">
                <Phone className="w-4 h-4 mr-2 text-amber-600 group-hover:text-white transition-colors" />
                Call Us
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="group rounded-full border-stone-300 bg-white text-stone-900 hover:bg-amber-600 hover:text-white hover:border-amber-600 px-6 py-5 uppercase tracking-widest text-xs font-bold transition-all duration-300"
            >
              <Link to="/location">
                <MapPin className="w-4 h-4 mr-2 text-amber-600 group-hover:text-white transition-colors" />
                Visit Showroom
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="group rounded-full border-stone-300 bg-white text-stone-900 hover:bg-amber-600 hover:text-white hover:border-amber-600 px-6 py-5 uppercase tracking-widest text-xs font-bold transition-all duration-300"
            >
              <a href="#calculator">
                <Calculator className="w-4 h-4 mr-2 text-amber-600 group-hover:text-white transition-colors" />
                Price Calculator
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pb-20">
        {/* Silver & Gold Spotlight Summary */}
        <section className="py-10 sm:py-12" aria-labelledby="silver-gold-summary">
          <div className="mb-5">
            <span className="uppercase tracking-[0.26em] text-xs text-amber-600 font-semibold mb-2 block">
              Daily Bullion Snapshot
            </span>
            <h2
              id="silver-gold-summary"
              className="font-serif text-2xl sm:text-3xl text-stone-900 font-semibold"
            >
              Gold &amp; Silver Rate in Varanasi Today
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Silver Card */}
            <div className="rounded-3xl bg-white border border-stone-200/80 p-6 sm:p-7 shadow-sm flex flex-col justify-between">
              <div>
                <span className="uppercase tracking-widest text-xs font-semibold text-stone-500 block mb-2">
                  Silver (999 Fine)
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-num text-3xl sm:text-4xl font-bold text-stone-900">
                    {loading ? "—" : formatINR(today?.silverKg)}
                  </span>
                  <span className="text-sm text-stone-500">per kg</span>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-stone-100 flex flex-wrap items-center gap-2 text-xs text-stone-600">
                <span>{today ? `${formatINR(today.silver10g)} per 10 g` : "—"}</span>
                {yesterday?.silverKg && (
                  <span
                    className={`font-semibold ${
                      silverDelta.direction === "up"
                        ? "text-emerald-700"
                        : silverDelta.direction === "down"
                        ? "text-rose-700"
                        : "text-stone-500"
                    }`}
                  >
                    • {silverDelta.direction === "up" ? "▲" : "▼"}{" "}
                    {formatINR(Math.abs(silverDelta.diff))} (
                    {Math.abs(silverDelta.pct).toFixed(2)}%) vs yesterday
                  </span>
                )}
              </div>
            </div>

            {/* 22K & 24K Gold Summary Card */}
            <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-white to-stone-50 border border-amber-200/80 p-6 sm:p-7 shadow-sm flex flex-col justify-between">
              <div>
                <span className="uppercase tracking-widest text-xs font-semibold text-amber-700 block mb-2">
                  22K Hallmarked Gold
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-num text-3xl sm:text-4xl font-bold text-stone-900">
                    {loading ? "—" : formatINR(today?.["22K"])}
                  </span>
                  <span className="text-sm text-stone-500">per 10 g</span>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-amber-200/50 text-xs text-stone-700 flex flex-wrap items-center justify-between gap-2">
                <span>
                  24K (999):{" "}
                  <strong className="text-stone-900">{formatINR(today?.["24K"])}</strong> per 10 g
                </span>
                <span>
                  18K (750):{" "}
                  <strong className="text-stone-900">{formatINR(today?.["18K"])}</strong> per 10 g
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Tables: Comparison, By Weight, Daily History */}
        <RatesTables
          liveData={liveData}
          historyData={historyData}
          historyLoading={historyLoading}
        />

        {/* Interactive Price Trend Chart */}
        <PriceTrendChart historyData={historyData} historyLoading={historyLoading} />

        {/* Interactive Gold & Silver Calculator */}
        <PriceCalculator today={today} />

        {/* Formula, Purity Comparison, BIS Hallmark & FAQs */}
        <BuyingGuideAndFaq today={today} />
      </div>
    </div>
  );
};

export default RatesPage;
