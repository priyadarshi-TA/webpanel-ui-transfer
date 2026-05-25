import { ScreenerFormValues } from "@/app/screener/screenerSchema";
import { ScreenerPayload } from "@/rtk/types";

const n = (v?: string) => (v && v !== "" ? Number(v) : undefined);
const has = <T>(v?: T[]) => v && v.length > 0;

export function buildScreenerPayload(
  data: ScreenerFormValues
): ScreenerPayload {
  return {
    ticker_universe: "sp500",

    ...(n(data.min_market_cap) !== undefined &&
      n(data.max_market_cap) !== undefined && {
        min_market_cap: n(data.min_market_cap)!,
        max_market_cap: n(data.max_market_cap)!,
      }),

    ...(n(data.min_price) !== undefined &&
      n(data.max_price) !== undefined && {
        min_price: n(data.min_price)!,
        max_price: n(data.max_price)!,
      }),

    ...(n(data.min_volume) !== undefined &&
      n(data.max_volume) !== undefined && {
        min_volume: n(data.min_volume)!,
        max_volume: n(data.max_volume)!,
      }),

    ...(has(data.sectors) && { sectors: data.sectors! }),
    ...(has(data.industries) && { industries: data.industries! }),
    ...(has(data.country) && { country: data.country! }),
  };
}