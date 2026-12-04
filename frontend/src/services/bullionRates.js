const TROY_OZ_TO_GRAMS = 31.1034768;

// India customs duty + AIDC + Varanasi local Sarafa bullion spread over global spot
const VARANASI_LANDED_FACTOR = 1.1753;

// Standard Indian retail counter purity ratios relative to 24K (999)
export const PURITY_CONFIG = {
  "24K": {
    key: "24K",
    label: "24 Carat",
    shortLabel: "24K",
    hallmark: "24K999",
    code: "999",
    content: "99.9%",
    colour: "Bright yellow",
    durability: "Soft",
    bestFor: "Coins, bars, investment",
    ratio: 1.0,
  },
  "22K": {
    key: "22K",
    label: "22 Carat",
    shortLabel: "22K",
    hallmark: "22K916",
    code: "916",
    content: "91.6%",
    colour: "Rich yellow",
    durability: "Good",
    bestFor: "Bridal and daily-wear jewellery",
    ratio: 0.9196,
    popular: true,
  },
  "18K": {
    key: "18K",
    label: "18 Carat",
    shortLabel: "18K",
    hallmark: "18K750",
    code: "750",
    content: "75.0%",
    colour: "Soft yellow, rose or white",
    durability: "Very good",
    bestFor: "Diamond and lightweight jewellery",
    ratio: 0.7506,
  },
  "14K": {
    key: "14K",
    label: "14 Carat",
    shortLabel: "14K",
    hallmark: "14K585",
    code: "585",
    content: "58.5%",
    colour: "Pale yellow",
    durability: "Excellent",
    bestFor: "Everyday rings and gifts on a budget",
    ratio: 0.6103,
  },
};

export const PURITY_ORDER = ["24K", "22K", "18K", "14K"];

const roundTo10 = (val) => Math.round(val / 10) * 10;

export function formatINR(amount, withDecimals = false) {
  if (amount == null || Number.isNaN(amount)) return "—";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: withDecimals ? 2 : 0,
    maximumFractionDigits: withDecimals ? 2 : 0,
  }).format(amount);
}

export function formatDateISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatShortDate(dateInput) {
  const date = typeof dateInput === "string" ? new Date(`${dateInput}T00:00:00`) : dateInput;
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
}

export function formatFullDate(dateInput) {
  const date = typeof dateInput === "string" ? new Date(`${dateInput}T00:00:00`) : dateInput;
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatDayName(dateInput) {
  const date = typeof dateInput === "string" ? new Date(`${dateInput}T00:00:00`) : dateInput;
  return date.toLocaleDateString("en-IN", { weekday: "long" });
}

function buildRatesFromSpotInr(gold24kPer10gRaw, silverPerKgRaw) {
  const gold24k10g = roundTo10(gold24kPer10gRaw * VARANASI_LANDED_FACTOR);
  const gold22k10g = roundTo10(gold24k10g * PURITY_CONFIG["22K"].ratio);
  const gold18k10g = roundTo10(gold24k10g * PURITY_CONFIG["18K"].ratio);
  const gold14k10g = roundTo10(gold24k10g * PURITY_CONFIG["14K"].ratio);
  const silver1kg = Math.round((silverPerKgRaw * VARANASI_LANDED_FACTOR) / 100) * 100;

  return {
    "24K": gold24k10g,
    "22K": gold22k10g,
    "18K": gold18k10g,
    "14K": gold14k10g,
    silverKg: silver1kg,
    silver10g: Math.round(silver1kg / 100),
  };
}

export function calcDelta(current, previous) {
  if (!current || !previous) return { diff: 0, pct: 0, direction: "flat" };
  const diff = current - previous;
  const pct = (diff / previous) * 100;
  return {
    diff,
    pct,
    direction: diff > 0 ? "up" : diff < 0 ? "down" : "flat",
  };
}

async function fetchJsonWithTimeout(url, timeoutMs = 8000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal, cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(id);
  }
}

async function fetchSnapshotForDate(dateObj, fallbackDays = [0, -1, 1, -2]) {
  for (const offset of fallbackDays) {
    const d = new Date(dateObj);
    d.setDate(d.getDate() + offset);
    const iso = formatDateISO(d);
    try {
      const [xauRes, xagRes] = await Promise.all([
        fetchJsonWithTimeout(
          `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${iso}/v1/currencies/xau.json`,
          6000
        ),
        fetchJsonWithTimeout(
          `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${iso}/v1/currencies/xag.json`,
          6000
        ),
      ]);
      const xauInrOz = xauRes?.xau?.inr;
      const xagInrOz = xagRes?.xag?.inr;
      if (xauInrOz && xagInrOz) {
        const rawGold10g = (xauInrOz / TROY_OZ_TO_GRAMS) * 10;
        const rawSilverKg = (xagInrOz / TROY_OZ_TO_GRAMS) * 1000;
        return {
          date: iso,
          ...buildRatesFromSpotInr(rawGold10g, rawSilverKg),
        };
      }
    } catch {
      // Try next offset day if CDN snapshot is unavailable for this exact date
    }
  }
  return null;
}

// Short in-memory cache so navigating between Home & Rates stays snappy
let cachedLive = null;
let cachedLiveTimestamp = 0;
let cachedHistory = null;
let cachedHistoryTimestamp = 0;

export async function fetchLiveVaranasiRates(force = false) {
  const now = Date.now();
  if (!force && cachedLive && now - cachedLiveTimestamp < 45000) {
    return cachedLive;
  }

  const [xauRes, xagRes, fxRes] = await Promise.all([
    fetchJsonWithTimeout("https://api.gold-api.com/price/XAU"),
    fetchJsonWithTimeout("https://api.gold-api.com/price/XAG"),
    fetchJsonWithTimeout("https://open.er-api.com/v6/latest/USD"),
  ]);

  const xauUsd = Number(xauRes?.price);
  const xagUsd = Number(xagRes?.price);
  const usdInr = Number(fxRes?.rates?.INR);

  if (!xauUsd || !xagUsd || !usdInr) {
    throw new Error("Incomplete live bullion feed response");
  }

  const rawGold10g = (xauUsd / TROY_OZ_TO_GRAMS) * 10 * usdInr;
  const rawSilverKg = (xagUsd / TROY_OZ_TO_GRAMS) * 1000 * usdInr;
  const todayRates = buildRatesFromSpotInr(rawGold10g, rawSilverKg);

  // Fetch yesterday, 1 week ago, and 1 month ago in parallel for live comparison deltas
  const todayDate = new Date();
  const yestDate = new Date(todayDate);
  yestDate.setDate(yestDate.getDate() - 1);
  const weekDate = new Date(todayDate);
  weekDate.setDate(weekDate.getDate() - 7);
  const monthDate = new Date(todayDate);
  monthDate.setMonth(monthDate.getMonth() - 1);

  const [yesterday, oneWeekAgo, oneMonthAgo] = await Promise.all([
    fetchSnapshotForDate(yestDate, [0, -1, -2]),
    fetchSnapshotForDate(weekDate, [0, -1, 1, -2]),
    fetchSnapshotForDate(monthDate, [0, -1, 1, -2]),
  ]);

  const payload = {
    location: "Varanasi",
    updatedAt: xauRes?.updatedAt || new Date().toISOString(),
    fetchedAt: new Date().toISOString(),
    spot: {
      xauUsd,
      xagUsd,
      usdInr,
    },
    today: {
      date: formatDateISO(todayDate),
      ...todayRates,
    },
    comparisons: {
      yesterday,
      oneWeekAgo,
      oneMonthAgo,
    },
  };

  cachedLive = payload;
  cachedLiveTimestamp = now;
  return payload;
}

export async function fetchHistoricalVaranasiSeries(liveToday) {
  const now = Date.now();
  if (cachedHistory && now - cachedHistoryTimestamp < 300000) {
    // Always keep final point synced with latest live rate
    return {
      ...cachedHistory,
      dailyRows: liveToday
        ? [liveToday, ...cachedHistory.dailyRows.filter((r) => r.date !== liveToday.date)]
        : cachedHistory.dailyRows,
    };
  }

  const today = new Date();

  // Last 8 daily entries for the Daily History table
  const dailyDates = [];
  for (let i = 1; i <= 8; i += 1) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    dailyDates.push(d);
  }

  // Sampled dates for 30 days, 6 months, and 1 year trend charts
  const chart30Dates = [];
  for (let i = 30; i >= 3; i -= 3) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    chart30Dates.push(d);
  }

  const chart6mDates = [];
  for (let i = 180; i >= 15; i -= 15) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    chart6mDates.push(d);
  }

  const chart1yDates = [];
  for (let i = 365; i >= 30; i -= 30) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    chart1yDates.push(d);
  }

  const [dailySnaps, snaps30, snaps6m, snaps1y] = await Promise.all([
    Promise.all(dailyDates.map((d) => fetchSnapshotForDate(d, [0]))),
    Promise.all(chart30Dates.map((d) => fetchSnapshotForDate(d, [0, -1]))),
    Promise.all(chart6mDates.map((d) => fetchSnapshotForDate(d, [0, -1, 1]))),
    Promise.all(chart1yDates.map((d) => fetchSnapshotForDate(d, [0, -1, 1]))),
  ]);

  const dedupeSorted = (arr) => {
    const map = new Map();
    arr.filter(Boolean).forEach((item) => map.set(item.date, item));
    if (liveToday) map.set(liveToday.date, liveToday);
    return Array.from(map.values()).sort((a, b) => a.date.localeCompare(b.date));
  };

  const dailyRows = [
    ...(liveToday ? [liveToday] : []),
    ...dailySnaps.filter(Boolean),
  ].filter((row, idx, arr) => arr.findIndex((r) => r.date === row.date) === idx);

  const result = {
    dailyRows,
    series: {
      "30d": dedupeSorted(snaps30),
      "6m": dedupeSorted(snaps6m),
      "1y": dedupeSorted(snaps1y),
    },
  };

  cachedHistory = result;
  cachedHistoryTimestamp = now;
  return result;
}
