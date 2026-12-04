import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingDown, TrendingUp } from "lucide-react";
import { formatINR, formatShortDate, PURITY_ORDER } from "@/services/bullionRates";

const TIMEFRAMES = [
  { key: "30d", label: "30 Days" },
  { key: "6m", label: "6 Months" },
  { key: "1y", label: "1 Year" },
];

export const PriceTrendChart = ({ historyData, historyLoading }) => {
  const [metal, setMetal] = useState("22K");
  const [timeframe, setTimeframe] = useState("30d");

  const chartPoints = useMemo(() => {
    const raw = historyData?.series?.[timeframe] || [];
    return raw.map((row) => ({
      date: row.date,
      label: formatShortDate(row.date),
      value: metal === "SILVER" ? row.silverKg : row[metal],
    }));
  }, [historyData, timeframe, metal]);

  const summary = useMemo(() => {
    if (chartPoints.length < 2) return null;
    const first = chartPoints[0].value;
    const last = chartPoints[chartPoints.length - 1].value;
    const diff = last - first;
    const pct = first > 0 ? (diff / first) * 100 : 0;
    return {
      firstLabel: chartPoints[0].label,
      diff,
      pct,
      isUp: diff >= 0,
    };
  }, [chartPoints]);

  const unitLabel = metal === "SILVER" ? "per kg" : "per 10 g";
  const metalLabel = metal === "SILVER" ? "999 Silver" : `${metal} Gold`;

  return (
    <section className="py-12 sm:py-16" aria-labelledby="trend-chart-heading">
      <div className="mb-6">
        <span className="uppercase tracking-[0.26em] text-xs text-amber-600 font-semibold mb-2 block">
          Market Movement
        </span>
        <h2
          id="trend-chart-heading"
          className="font-serif text-2xl sm:text-3xl md:text-4xl text-stone-900 font-semibold"
        >
          Gold &amp; Silver Price Trend in Varanasi
        </h2>
        {summary && (
          <p className="text-stone-600 text-sm sm:text-base mt-2 flex flex-wrap items-center gap-2">
            <span>
              {metalLabel} is{" "}
              <strong className={summary.isUp ? "text-emerald-700" : "text-rose-700"}>
                {summary.isUp ? "up" : "down"} {formatINR(Math.abs(summary.diff))} (
                {Math.abs(summary.pct).toFixed(2)}%)
              </strong>{" "}
              {unitLabel} since {summary.firstLabel}.
            </span>
          </p>
        )}
      </div>

      <div className="rounded-3xl bg-white border border-stone-200/80 shadow-sm p-4 sm:p-6 md:p-8">
        {/* Controls Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          {/* Purity / Metal Tabs */}
          <div className="inline-flex flex-wrap gap-1.5 rounded-full bg-stone-100 p-1.5 w-fit">
            {[...PURITY_ORDER, "SILVER"].map((key) => {
              const active = metal === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setMetal(key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-stone-900 text-amber-400 shadow-sm"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {key === "SILVER" ? "Silver" : key}
                </button>
              );
            })}
          </div>

          {/* Timeframe Tabs */}
          <div className="inline-flex gap-1.5 rounded-full bg-stone-100 p-1.5 w-fit">
            {TIMEFRAMES.map((tf) => {
              const active = timeframe === tf.key;
              return (
                <button
                  key={tf.key}
                  type="button"
                  onClick={() => setTimeframe(tf.key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-amber-600 text-white shadow-sm"
                      : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {tf.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Chart Area */}
        <div className="h-[260px] sm:h-[320px] w-full">
          {historyLoading && chartPoints.length === 0 ? (
            <div className="h-full w-full rounded-2xl bg-stone-100 animate-pulse flex items-center justify-center text-xs text-stone-500">
              Loading Varanasi bullion trend...
            </div>
          ) : chartPoints.length === 0 ? (
            <div className="h-full w-full rounded-2xl bg-stone-50 flex items-center justify-center text-sm text-stone-500">
              Historical trend points unavailable right now.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartPoints}
                margin={{ top: 12, right: 12, left: 6, bottom: 4 }}
              >
                <defs>
                  <linearGradient id="goldAreaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d97706" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#d97706" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" stroke="#e7e5e4" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: "#78716c", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  minTickGap={24}
                />
                <YAxis
                  domain={["auto", "auto"]}
                  tickFormatter={(v) => `₹${Math.round(v / 1000)}k`}
                  tick={{ fill: "#78716c", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={52}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const point = payload[0].payload;
                    return (
                      <div className="rounded-xl bg-stone-900 text-white px-4 py-2.5 shadow-xl border border-stone-700 text-xs">
                        <p className="font-num text-stone-400">{point.date}</p>
                        <p className="font-num text-base font-bold text-amber-400 mt-0.5">
                          {formatINR(point.value)}
                        </p>
                        <p className="text-[11px] text-stone-300">
                          {metalLabel} ({unitLabel})
                        </p>
                      </div>
                    );
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#b45309"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#goldAreaGradient)"
                  activeDot={{ r: 5, fill: "#d97706", stroke: "#ffffff", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        {summary && (
          <div className="mt-4 pt-4 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
            <span className="inline-flex items-center gap-1.5">
              {summary.isUp ? (
                <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5 text-rose-600" />
              )}
              Latest point reflects live Varanasi rate ({formatINR(chartPoints[chartPoints.length - 1]?.value)})
            </span>
            <span>Hover or tap chart points for exact date values</span>
          </div>
        )}
      </div>
    </section>
  );
};

export default PriceTrendChart;
