import {
  calcDelta,
  formatDayName,
  formatFullDate,
  formatINR,
  formatShortDate,
  PURITY_CONFIG,
  PURITY_ORDER,
} from "@/services/bullionRates";
import LiningNumbers from "@/components/LiningNumbers";

function DeltaBadge({ current, previous }) {
  if (!previous) {
    return <span className="block text-xs text-stone-400 mt-0.5">—</span>;
  }
  const { pct, direction } = calcDelta(current, previous);
  if (direction === "flat") {
    return <span className="block text-xs text-stone-400 mt-0.5">0.00%</span>;
  }
  const isUp = direction === "up";
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-semibold mt-0.5 ${
        isUp ? "text-emerald-700" : "text-rose-700"
      }`}
    >
      <span>{isUp ? "▲" : "▼"}</span>
      <span>{Math.abs(pct).toFixed(2)}%</span>
    </span>
  );
}

export const RatesTables = ({ liveData, historyData, historyLoading }) => {
  const today = liveData?.today;
  const comparisons = liveData?.comparisons || {};
  const yesterday = comparisons.yesterday;
  const oneWeekAgo = comparisons.oneWeekAgo;
  const oneMonthAgo = comparisons.oneMonthAgo;
  const dailyRows = historyData?.dailyRows || [];

  const weightRows = [
    { label: "1 gram", factor: 0.1 },
    { label: "8 gram", factor: 0.8 },
    { label: "10 gram", factor: 1.0 },
    { label: "1 tola (11.66 g)", factor: 1.1664 },
    { label: "100 gram", factor: 10.0 },
  ];

  return (
    <div className="space-y-12 sm:space-y-16 py-6">
      {/* 1. Purity Rate Comparison Table */}
      <section aria-labelledby="comparison-table-heading">
        <div className="mb-5">
          <span className="uppercase tracking-[0.26em] text-xs text-amber-600 font-semibold mb-2 block">
            Historical Benchmark
          </span>
          <h2
            id="comparison-table-heading"
            className="font-serif text-2xl sm:text-3xl text-stone-900 font-semibold"
          >
            <LiningNumbers text="24K, 22K, 18K, 14K Gold & Silver Rate Comparison in Varanasi" />
          </h2>
        </div>

        <div className="rounded-3xl bg-white border border-stone-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse font-num">
              <thead>
                <tr className="bg-stone-100/90 border-b border-stone-200 text-xs uppercase tracking-wider text-stone-600">
                  <th className="py-4 px-5 font-semibold">Purity / Metal</th>
                  <th className="py-4 px-5 font-semibold bg-amber-50/90 text-amber-800">
                    Today
                    <span className="block font-normal normal-case text-[11px] text-amber-700 mt-0.5">
                      {today?.date ? formatShortDate(today.date) : "Live"}
                    </span>
                  </th>
                  <th className="py-4 px-5 font-semibold">
                    Yesterday
                    <span className="block font-normal normal-case text-[11px] text-stone-500 mt-0.5">
                      {yesterday?.date ? formatShortDate(yesterday.date) : "—"}
                    </span>
                  </th>
                  <th className="py-4 px-5 font-semibold">
                    1 Week Ago
                    <span className="block font-normal normal-case text-[11px] text-stone-500 mt-0.5">
                      {oneWeekAgo?.date ? formatShortDate(oneWeekAgo.date) : "—"}
                    </span>
                  </th>
                  <th className="py-4 px-5 font-semibold">
                    1 Month Ago
                    <span className="block font-normal normal-case text-[11px] text-stone-500 mt-0.5">
                      {oneMonthAgo?.date ? formatShortDate(oneMonthAgo.date) : "—"}
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-sm">
                {PURITY_ORDER.map((purity) => {
                  const cfg = PURITY_CONFIG[purity];
                  const valToday = today?.[purity];
                  return (
                    <tr key={purity} className="hover:bg-stone-50/70 transition-colors">
                      <td className="py-4 px-5 font-medium text-stone-900">
                        {cfg.label}{" "}
                        <span className="text-stone-500 font-normal">({cfg.code})</span>
                        <span className="block text-[11px] text-stone-400">per 10 g</span>
                      </td>
                      <td className="py-4 px-5 font-semibold text-stone-900 bg-amber-50/40">
                        {formatINR(valToday)}
                      </td>
                      <td className="py-4 px-5 text-stone-700">
                        {formatINR(yesterday?.[purity])}
                        <DeltaBadge current={valToday} previous={yesterday?.[purity]} />
                      </td>
                      <td className="py-4 px-5 text-stone-700">
                        {formatINR(oneWeekAgo?.[purity])}
                        <DeltaBadge current={valToday} previous={oneWeekAgo?.[purity]} />
                      </td>
                      <td className="py-4 px-5 text-stone-700">
                        {formatINR(oneMonthAgo?.[purity])}
                        <DeltaBadge current={valToday} previous={oneMonthAgo?.[purity]} />
                      </td>
                    </tr>
                  );
                })}
                {/* Silver Row */}
                <tr className="hover:bg-stone-50/70 transition-colors bg-stone-50/40">
                  <td className="py-4 px-5 font-medium text-stone-900">
                    Pure Silver <span className="text-stone-500 font-normal">(999)</span>
                    <span className="block text-[11px] text-stone-400">per 1 kg</span>
                  </td>
                  <td className="py-4 px-5 font-semibold text-stone-900 bg-amber-50/40">
                    {formatINR(today?.silverKg)}
                  </td>
                  <td className="py-4 px-5 text-stone-700">
                    {formatINR(yesterday?.silverKg)}
                    <DeltaBadge current={today?.silverKg} previous={yesterday?.silverKg} />
                  </td>
                  <td className="py-4 px-5 text-stone-700">
                    {formatINR(oneWeekAgo?.silverKg)}
                    <DeltaBadge current={today?.silverKg} previous={oneWeekAgo?.silverKg} />
                  </td>
                  <td className="py-4 px-5 text-stone-700">
                    {formatINR(oneMonthAgo?.silverKg)}
                    <DeltaBadge current={today?.silverKg} previous={oneMonthAgo?.silverKg} />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <p className="text-xs text-stone-500 mt-3">
          Percentages show how much today&apos;s Varanasi rate is higher (▲) or lower (▼) compared to that day.
        </p>
      </section>

      {/* 2. Price by Weight Matrix */}
      <section aria-labelledby="weight-table-heading">
        <div className="mb-5">
          <span className="uppercase tracking-[0.26em] text-xs text-amber-600 font-semibold mb-2 block">
            Quick Weight Chart
          </span>
          <h2
            id="weight-table-heading"
            className="font-serif text-2xl sm:text-3xl text-stone-900 font-semibold"
          >
            <LiningNumbers text="22K, 18K, 24K & 14K Gold Price by Weight" />
          </h2>
        </div>

        <div className="rounded-3xl bg-white border border-stone-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left border-collapse font-num">
              <thead>
                <tr className="bg-stone-100/90 border-b border-stone-200 text-xs uppercase tracking-wider text-stone-600">
                  <th className="py-4 px-5 font-semibold">Weight</th>
                  <th className="py-4 px-5 font-semibold text-amber-800 bg-amber-50/70">22K</th>
                  <th className="py-4 px-5 font-semibold">18K</th>
                  <th className="py-4 px-5 font-semibold">24K</th>
                  <th className="py-4 px-5 font-semibold">14K</th>
                  <th className="py-4 px-5 font-semibold">Silver</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-sm">
                {weightRows.map((row) => (
                  <tr key={row.label} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-4 px-5 font-semibold text-stone-900">{row.label}</td>
                    <td className="py-4 px-5 font-semibold text-stone-900 bg-amber-50/30">
                      {today ? formatINR(Math.round(today["22K"] * row.factor)) : "—"}
                    </td>
                    <td className="py-4 px-5 text-stone-700">
                      {today ? formatINR(Math.round(today["18K"] * row.factor)) : "—"}
                    </td>
                    <td className="py-4 px-5 text-stone-700">
                      {today ? formatINR(Math.round(today["24K"] * row.factor)) : "—"}
                    </td>
                    <td className="py-4 px-5 text-stone-700">
                      {today ? formatINR(Math.round(today["14K"] * row.factor)) : "—"}
                    </td>
                    <td className="py-4 px-5 text-stone-700">
                      {today
                        ? formatINR(Math.round((today.silverKg / 100) * row.factor))
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. Daily History Table */}
      <section aria-labelledby="daily-history-heading">
        <div className="mb-5">
          <span className="uppercase tracking-[0.26em] text-xs text-amber-600 font-semibold mb-2 block">
            Recent Sessions
          </span>
          <h2
            id="daily-history-heading"
            className="font-serif text-2xl sm:text-3xl text-stone-900 font-semibold"
          >
            Gold &amp; Silver Rate in Varanasi: Daily History
          </h2>
        </div>

        <div className="rounded-3xl bg-white border border-stone-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left border-collapse font-num">
              <thead>
                <tr className="bg-stone-100/90 border-b border-stone-200 text-xs uppercase tracking-wider text-stone-600">
                  <th className="py-4 px-5 font-semibold">Date</th>
                  <th className="py-4 px-5 font-semibold">24K (10g)</th>
                  <th className="py-4 px-5 font-semibold text-amber-800 bg-amber-50/70">
                    22K (10g)
                  </th>
                  <th className="py-4 px-5 font-semibold">18K (10g)</th>
                  <th className="py-4 px-5 font-semibold">14K (10g)</th>
                  <th className="py-4 px-5 font-semibold">Silver (per kg)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-sm">
                {historyLoading && dailyRows.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-stone-500">
                      Loading daily Varanasi bullion history...
                    </td>
                  </tr>
                ) : (
                  dailyRows.map((row, idx) => {
                    const prev = dailyRows[idx + 1];
                    return (
                      <tr key={row.date} className="hover:bg-stone-50/70 transition-colors">
                        <td className="py-4 px-5">
                          <span className="font-semibold text-stone-900 block">
                            {formatFullDate(row.date)}
                          </span>
                          <span className="text-xs text-stone-500">
                            {idx === 0 ? "Today • " : ""}
                            {formatDayName(row.date)}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-stone-800">
                          {formatINR(row["24K"])}
                          <DeltaBadge current={row["24K"]} previous={prev?.["24K"]} />
                        </td>
                        <td className="py-4 px-5 font-semibold text-stone-900 bg-amber-50/30">
                          {formatINR(row["22K"])}
                          <DeltaBadge current={row["22K"]} previous={prev?.["22K"]} />
                        </td>
                        <td className="py-4 px-5 text-stone-800">
                          {formatINR(row["18K"])}
                          <DeltaBadge current={row["18K"]} previous={prev?.["18K"]} />
                        </td>
                        <td className="py-4 px-5 text-stone-800">
                          {formatINR(row["14K"])}
                          <DeltaBadge current={row["14K"]} previous={prev?.["14K"]} />
                        </td>
                        <td className="py-4 px-5 text-stone-800">
                          {formatINR(row.silverKg)}
                          <DeltaBadge current={row.silverKg} previous={prev?.silverKg} />
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RatesTables;
