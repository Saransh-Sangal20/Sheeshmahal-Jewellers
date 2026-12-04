import { useCallback, useEffect, useRef, useState } from "react";
import {
  fetchHistoricalVaranasiSeries,
  fetchLiveVaranasiRates,
} from "@/services/bullionRates";

const REFRESH_INTERVAL_MS = 60000;

export function useVaranasiRates({ includeHistory = false } = {}) {
  const [liveData, setLiveData] = useState(null);
  const [historyData, setHistoryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(includeHistory);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const hasHistoryRef = useRef(false);

  const loadRates = useCallback(
    async ({ force = false, silent = false } = {}) => {
      if (!silent) {
        setRefreshing(true);
      }
      try {
        const live = await fetchLiveVaranasiRates(force);
        setLiveData(live);
        setError(null);

        if (includeHistory) {
          if (!hasHistoryRef.current) setHistoryLoading(true);
          const history = await fetchHistoricalVaranasiSeries(live.today);
          hasHistoryRef.current = true;
          setHistoryData(history);
          setHistoryLoading(false);
        }
      } catch (err) {
        console.error("Failed to load live Varanasi bullion rates:", err);
        setError("Unable to reach live bullion feed right now.");
      } finally {
        setLoading(false);
        setRefreshing(false);
        if (includeHistory) setHistoryLoading(false);
      }
    },
    [includeHistory]
  );

  useEffect(() => {
    loadRates({ force: false, silent: true });
    const timer = setInterval(() => {
      loadRates({ force: true, silent: true });
    }, REFRESH_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [loadRates]);

  return {
    liveData,
    historyData,
    loading,
    historyLoading,
    refreshing,
    error,
    refresh: () => loadRates({ force: true, silent: false }),
  };
}

export default useVaranasiRates;
