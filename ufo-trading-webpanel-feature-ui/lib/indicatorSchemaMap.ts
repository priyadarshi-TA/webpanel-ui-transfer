import { IndicatorMeta } from "@/interface/strategyInterface";

export function buildIndicatorSchemaMap(
  indicators: IndicatorMeta[]
): Record<string, IndicatorMeta["params_schema"]> {
  return indicators.reduce<Record<string, IndicatorMeta["params_schema"]>>(
    (acc, indicator) => {
      acc[indicator.key] = indicator.params_schema;
      return acc;
    },
    {}
  );
}

