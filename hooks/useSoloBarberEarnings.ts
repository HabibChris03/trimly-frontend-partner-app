import { useCallback, useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { barberService } from "@/services/barberService";

export function formatEarningsShort(amount: number): string {
  if (!amount || amount <= 0) return "0 CFA";
  if (amount >= 1_000_000) {
    const m = (amount / 1_000_000).toFixed(1).replace(/\.0$/, "");
    return `${m}M CFA`;
  }
  if (amount >= 100_000) {
    const k = Math.round(amount / 1_000);
    return `${k}k CFA`;
  }
  if (amount >= 10_000) {
    const k = (amount / 1_000).toFixed(1).replace(/\.0$/, "");
    return `${k}k CFA`;
  }
  return `${amount.toLocaleString()} CFA`;
}

export function formatEarningsFull(amount: number): string {
  if (!amount || amount <= 0) return "0 CFA";
  return `${amount.toLocaleString()} CFA`;
}

// In-memory cache to share live earnings across bottom and top navigation bars
let globalSoloEarningsCache: {
  totalEarnings: number;
  availableBalance: number;
  completedEarnings: number;
  lastUpdated: number;
} | null = null;

const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => {
    try {
      listener();
    } catch {}
  });
}

export function useSoloBarberEarnings(options?: { period?: "today" | "week" | "month" | "all_time" }) {
  const period = options?.period ?? "all_time";
  const { user } = useAuth();

  const isSoloBarber = Boolean(
    user &&
      (user.role === "barber" || user.role === "hairdresser") &&
      !user.parent_salon_id &&
      !user.is_sub_barber &&
      !(user as any).is_manager
  );

  const [totalEarnings, setTotalEarnings] = useState<number>(
    globalSoloEarningsCache?.totalEarnings ?? 0
  );
  const [availableBalance, setAvailableBalance] = useState<number>(
    globalSoloEarningsCache?.availableBalance ?? 0
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const refresh = useCallback(async () => {
    if (!user || (!isSoloBarber && user.role !== "barber" && user.role !== "hairdresser")) {
      return;
    }
    setIsLoading(true);
    try {
      const summary = await barberService.getEarningsSummary(period);
      if (summary) {
        const total = Number(summary.total_earnings ?? summary.completed_earnings ?? 0);
        const avail = Number(summary.available_payout_balance ?? total);
        const comp = Number(summary.completed_earnings ?? total);

        globalSoloEarningsCache = {
          totalEarnings: total,
          availableBalance: avail,
          completedEarnings: comp,
          lastUpdated: Date.now(),
        };

        setTotalEarnings(total);
        setAvailableBalance(avail);
        notifyListeners();
      }
    } catch {
      // Ignore network errors and keep cached values
    } finally {
      setIsLoading(false);
    }
  }, [user, isSoloBarber, period]);

  useEffect(() => {
    const onGlobalUpdate = () => {
      if (globalSoloEarningsCache) {
        setTotalEarnings(globalSoloEarningsCache.totalEarnings);
        setAvailableBalance(globalSoloEarningsCache.availableBalance);
      }
    };
    listeners.add(onGlobalUpdate);

    // Initial fetch if cache is older than 30 seconds
    const shouldFetch =
      !globalSoloEarningsCache || Date.now() - globalSoloEarningsCache.lastUpdated > 30000;
    if (shouldFetch) {
      refresh();
    }

    return () => {
      listeners.delete(onGlobalUpdate);
    };
  }, [refresh]);

  return {
    isSoloBarber,
    totalEarnings,
    availableBalance,
    formattedEarnings: formatEarningsFull(totalEarnings),
    shortEarnings: formatEarningsShort(totalEarnings),
    isLoading,
    refresh,
  };
}
