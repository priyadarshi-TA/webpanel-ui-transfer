export interface AuthResponse {
    access_token: string;
    email: string;
    name: string;
    user_id: number;
    refresh_token?: string;
    reset_token?: string;
}

export interface SignUpResponse {
    verification_token: string;
}


export interface AuthStateData {
  accessToken: string;
  refreshToken: string;
  name: string;
  email: string;
  userId: number;
}

export type LoginPayload = {
  email: string;
  password: string;
};

export type SIgnupPayload = {
  full_name: string;
  email: string;
  password: string;
  agree_to_terms: boolean;
};

export type OtpPayload = {
  otp: string;
  verification_token: string;
  purpose: string;
};

export type ForgotPayload = {
  email: string;
};

export type ChangePasswordPayload = {
  new_password: string;
  reset_token: string;
};
export type resendPayload = {
  verification_token: string;
};
export type SettingChangePasswordPayload = {
  new_password: string;
  old_password: string;
};
export interface PortfolioListPayload {
  offset?: number;
  limit?: number;
}

export interface PortfolioSymbol {
  symbol: string;
  sector: string;
  industry: string;
}

export interface CreatePortfolioPayload {
  name: string;
  description: string;
  symbols: PortfolioSymbol[];
  id?: number
}

export interface ScreenerPayload {
  ticker_universe: string;

  min_volume?: number;
  max_volume?: number;
  min_price?: number;
  max_price?: number;

  min_market_cap?: number;
  max_market_cap?: number;

  min_pe_ratio?: number | null;
  max_pe_ratio?: number | null;

  min_dividend_yield?: number | null;
  max_dividend_yield?: number | null;

  sectors?: string[] | null;
  industries?: string[] | null;
  country?: string[] | null;
  search?: string;
}

export interface EnumParamSchema {
  type: "enum";
  values: string[]; 
}

export interface IntParamSchema {
  type: "int";
  minimum?: number;
  // maximum?: number;
}

export interface ArrayParamSchema {
  type: "array";
  items: IntParamSchema;
}
export interface IndicatorParamSchema {
  [paramName: string]: EnumParamSchema | IntParamSchema | ArrayParamSchema;
}


export interface IndicatorMeta {
  key: string;
  type: string;
  description: string;
  params_schema: IndicatorParamSchema;
}

export interface GetIndicatorsResponse  {
  indicators: IndicatorMeta[];
  operators: string[];
  risk_rules: string[];
  sizing_methods: string[];
  timeframes: string[];
  schedules: string[];
}

export interface OperatorList {
  operators: string[];
}

export interface RiskRuleList {
  risk_rules: string[];
}

export interface SizingMethodList {
  sizing_methods: string[]; 
}

export interface StrategyPayload {
  id?: string;
  name: string
  strategyType: "entry" | "exit"
  blocks: StrategyBlocks
}

export interface StrategyBlocks {
  structure: StrategyStructureBlock
}

export interface StrategyStructureBlock {
  matchType?: "ANY" | "ALL"
  groups: StrategyGroup[]
}

export interface StrategyGroup {
  logic?: "ANY" | "ALL"
  conditions: StrategyCondition[]
}

export interface StrategyCondition {
  left: StrategyIndicator
  operator: string
  right: StrategyIndicator
}

export interface StrategyIndicator {
  indicatorKey: string
  params: {
    [key: string]: string | number | boolean | null
  }
}

export interface GetStrategyResponse {
  items: StrategyItem[]
  total: number
  limit: number
  offset: number
  page: number
  next_offset: number | null
  prev_offset: number | null
  has_more: boolean
}

export interface StrategyItem {
  id: number
  user_id: number
  user_strategy_id: string
  name: string
  strategy_identifier: string | null
  description: string | null
  strategy_name: string
  is_custom_strategy: boolean
  core_settings: unknown | null
  symbols: unknown | null
  timeframes: unknown | null
  rebalance_config: unknown | null
  strategy_params: StrategyParams
  option_params: unknown | null
  options_strategy: unknown | null
  option_simulation_params: unknown | null
  portfolio_constraints: unknown | null
  entry_permission_rules: unknown | null
  re_entry_rules: unknown | null
  version: number
  is_active: boolean
  created_at: string
  updated_at: string
}
export interface StrategyParams {
  builder: StrategyBuilder
  universe: Record<string, unknown>
  tags: string[]
}
export interface StrategyBuilder {
  indicators: BuilderIndicator[]
  structure: BuilderStructure
  meta: BuilderMeta
}
export interface BuilderIndicator {
  key: string
  params: {
    [key: string]: string | number | boolean | null
  }
}
export interface BuilderStructure {
  matchType?: "ANY" | "ALL"
  groups: BuilderGroup[]
}
export interface BuilderGroup {
  logic?: "AND" | "OR"
  conditions: BuilderCondition[]
}
export interface BuilderCondition {
  left: BuilderConditionSide
  operator:
    | "equals"
    | "greater_than"
    | "less_than"
    | "crosses_above"
    | "crosses_below"
  right: BuilderConditionSide
}
export interface BuilderConditionSide {
  indicatorKey: string
  params: {
    [key: string]: string | number | boolean | null
  }
}
export interface BuilderMeta {
  strategyType: "entry" | "exit"
}
export interface StrategyListPayload {
  offset?: number;
  limit?: number;
  strategyType?: "entry" | "exit";
}
