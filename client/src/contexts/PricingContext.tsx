import { trpc } from "@/lib/trpc";
import { type Musical, musicals as editorialMusicals } from "@/lib/data";
import { applyPriceSaleOverrides } from "@/lib/price-sale-overrides";
import { createContext, useContext, useMemo } from "react";

// Keep existing public imports compatible; the implementation is React-/tRPC-free.
export { applyPriceSaleOverrides, type PriceSaleOverride } from "@/lib/price-sale-overrides";

type PricingContextValue = {
  musicals: Musical[];
  isLoading: boolean;
};

const PricingContext = createContext<PricingContextValue | null>(null);

export function PricingProvider({ children }: { children: React.ReactNode }) {
  const { data: overrides = [], isLoading } = trpc.priceSales.listPublic.useQuery(undefined, {
    staleTime: 60_000,
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
  });

  const value = useMemo(
    () => ({
      musicals: applyPriceSaleOverrides(editorialMusicals, overrides),
      isLoading,
    }),
    [isLoading, overrides],
  );

  return <PricingContext.Provider value={value}>{children}</PricingContext.Provider>;
}

export function useManagedMusicals(): PricingContextValue {
  const value = useContext(PricingContext);
  if (!value) {
    throw new Error("useManagedMusicals must be used within PricingProvider");
  }
  return value;
}
