


export interface Group {
  logic?: "ANY" | "ALL"
  conditions: Condition[]
}

export type ParamSchema =
  | {
      type: "enum"
      values: string[]
    }
  | {
      type: "int"
      minimum?: number
    }
  | {
      type: "array"
      items: {
        type: "int"
        minimum?: number
      }
    }
    | {
      type: "float"
      minimum?: number   // default 0
      maximum?: number   // default 1
      decimals?: number  // default 3
    }

export type ParamsSchema = Record<string, ParamSchema>

export interface IndicatorMeta {
  key: string
  type: string
  description: string
  params_schema: Record<string, ParamSchema>
}

export type IndicatorParamValue = string | number | number[]

export interface IndicatorConfig {
  indicatorKey: string
  params: Record<string, unknown>
}
export type Operator =
  | "greater_than"
  | "less_than"
  | "crosses_above"
  | "crosses_below"
  | "equals"
export interface Condition {
  left: IndicatorConfig | null
  operator: "" | "greater_than" | "less_than" | "crosses_above" | "crosses_below" | "equals"
  right: IndicatorConfig | null
}

export interface ConditionGroup {
  logic: "ANY" | "ALL"
  conditions: Condition[]
}

export interface StrategyFormValues {
  name: string
  strategyType:  "ENTRY" | "EXIT"
  matchType: "ANY" | "ALL"    
  groups: ConditionGroup[]
}

export interface StrategyDetailResponse {
  name: string
  strategyType: "entry" | "exit"
  strategy_params: {
    builder: {
      structure: {
        matchType: "ANY" | "ALL"
        groups: ConditionGroup[]
      }
    }
  }
}