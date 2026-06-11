import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Currency } from "@/types";

// ============================================
// Currency Store - Zustand (replaces CurrencyContext)
// ============================================

interface CurrencyStore {
  currency: Currency;
  rate: number;

  // Actions
  setCurrency: (currency: Currency) => void;
  formatPrice: (usdAmount: number) => string;
  convertPrice: (usdAmount: number) => number;
}

export const useCurrencyStore = create<CurrencyStore>()(
  persist(
    (set, get) => ({
      currency: "USD",
      rate: 91, // Base INR conversion rate

      setCurrency: (currency: Currency) => {
        set({ currency });
      },

      convertPrice: (usdAmount: number): number => {
        const { currency, rate } = get();
        return currency === "INR" ? usdAmount * rate : usdAmount;
      },

      formatPrice: (usdAmount: number): string => {
        const { currency, rate } = get();
        const converted =
          currency === "INR" ? usdAmount * rate : usdAmount;

        if (currency === "INR") {
          return `₹${Math.round(converted).toLocaleString("en-IN")}`;
        }
        return `$${Math.round(converted).toLocaleString("en-US")}`;
      },
    }),
    {
      name: "tvarus-currency-storage",
      partialize: (state) => ({
        currency: state.currency,
      }),
    }
  )
);
