import { Option } from "@/components/ui/multiselect";

export interface PortfolioSymbol {
  [key: string]: unknown;
}

export interface CreatePortfolioFormValues {
  name: string;
  description: string;
  symbols: PortfolioOption[];
  id?: number
}
export interface PortfolioOption extends Option {
  sector: string;
  industry: string;
}
export interface PortfolioListResponse {
  items: PortfolioItem[];
  total: number;
  limit: number;
  offset: number;
  page: number;
  next_offset: number | null;
  prev_offset: number | null;
  has_more: boolean;
}

export interface PortfolioItem {
  id: number;
  user_id: number;
  strategy_id: number | null;
  name: string;
  description: string;
  symbols: PortfolioSymbol[];
  total_value: number;
  daily_pnl: number;
  total_return_pct: number;
  buying_power: number;
  created_at: string; // ISO datetime
  updated_at: string; // ISO datetime
}

export interface PortfolioSymbol {
  symbol: string;
  sector: string;
  industry: string;
}

export interface CreatePortfolioSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  updateData: () => void
  data?: PortfolioItem | null
  setCurrentData: (data: PortfolioItem | null) => void;
}