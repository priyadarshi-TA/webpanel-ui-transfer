import { ScreenerPayload } from "@/rtk/types";

export interface ScreenerFilterProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (payload: ScreenerPayload) => void;
  filters: ScreenerPayload;
}

export interface ScreenerResponse {
  assets: ScreenerAsset[];
  total_results: number;
  filters_applied: ScreenerFiltersApplied;
}
export interface ScreenerAsset {
  symbol: string;
  name: string;
  sector: string | null;
  industry: string | null;
  market_cap: number;
  pe_ratio: number | null;
  dividend_yield: number | null;
  price: number;
  volume: number;
  exchange: string;
  country: string;
  beta: number;
}
export interface ScreenerFiltersApplied {
  ticker_universe: string;

  min_volume: number;
  min_price: number;
  max_price: number;

  min_market_cap: number;
  max_market_cap: number;

  min_pe_ratio: number | null;
  max_pe_ratio: number | null;

  min_dividend_yield: number | null;
  max_dividend_yield: number | null;

  sectors: string[] | null;
  industries: string[] | null;
}
export interface ScreenerFilterResponse {
  sectors: string[];
  industries: string[];
  countries: string[];
}

export interface assetsDetail {
  symbol: string;    
  name: string;      
  sector: string;    
  industry: string;  
}

export interface ScreenerPopularResponse {
  symbols: string[];        
  details: assetsDetail[];  
}
