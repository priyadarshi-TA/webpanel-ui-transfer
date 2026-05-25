import { Option } from "@/components/ui/multiselect";
import { ParamsSchema } from "@/interface/strategyInterface";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { StrategyFormValues } from "@/interface/strategyInterface"
import { StrategyPayload } from "@/rtk/types";

interface ApiErrorData {
  detail?: string;
}


export const getInitials = (fullName?: string) => {
  if (!fullName) return "";
  const parts = fullName.trim().split(" ");
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export const capitalizeFirstLetter = (str?: string) => {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};
export const formatNumber = (num?: number | string): string => {
  const parsed = Number(num);

  if (isNaN(parsed) || parsed === null || parsed === undefined) return "0";

  if (parsed >= 1_000_000) {
    return `${(parsed / 1_000_000).toFixed(parsed % 1_000_000 === 0 ? 0 : 1)}M`;
  } else if (parsed >= 1_000) {
    return `${(parsed / 1_000).toFixed(parsed % 1_000 === 0 ? 0 : 1)}K`;
  } else {
    return parsed.toString();
  }
};

export const formatDate = (dateString: string | Date | null | undefined): string => {
  if (!dateString) return "N/A";

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return "Invalid Date";

  const day = date.getDate();
  const month = date.toLocaleString("en-US", { month: "long" });
  const year = date.getFullYear();

  return `${day} ${month}, ${year}`;
};

export const formatTime = (timeString: string | null | undefined) => {
  if (!timeString) return "N/A";

  const [hours, minutes] = timeString.split(":");
  const date = new Date();
  date.setHours(parseInt(hours), parseInt(minutes));

  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

export const convertTo24Hour = (time12h: string) => {
  const [time, modifier] = time12h.split(" ")
  const parts = time.split(":").map(Number)

  let hours = parts[0]
  const minutes = parts[1]

  if (modifier === "PM" && hours !== 12) {
    hours += 12
  }
  if (modifier === "AM" && hours === 12) {
    hours = 0
  }

  return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`
}

export const getErrorMessage =(
  error: FetchBaseQueryError | undefined
): string | undefined =>{
  if (!error || !("data" in error)) return undefined;
  return (error.data as ApiErrorData)?.detail;
}

export const singleOptions = (list: string[] = []): Option[] =>
  list
    .filter(v => v && v.toLowerCase() !== "nan")
    .map(v => ({
      label: v,
      value: v,
    })
  );

export function areParamsValid(
  indicatorKey: string | undefined,
  params: Record<string, unknown> | undefined,
  schemaMap: Record<string, ParamsSchema>
) {
  if (!indicatorKey) return false

  const schema = schemaMap[indicatorKey]
  if (!schema) return false

  return Object.entries(schema).every(([key, def]) => {
    const value = params?.[key]

    /* ===== ENUM ===== */
    if (def.type === "enum") {
      return typeof value === "string" && value.trim() !== ""
    }

    /* ===== INT ===== */
    if (def.type === "int") {
      return (
        typeof value === "number" &&
        (def.minimum === undefined || value >= def.minimum)
      )
    }

    /* ===== FLOAT ===== */
    if (def.type === "float") {
      const num =
        typeof value === "number"
          ? value
          : typeof value === "string"
          ? Number(value)
          : NaN

      if (!Number.isFinite(num)) return false

      const min = def.minimum ?? 0
      const max = def.maximum ?? 1

      if (num < min || num > max) return false

      const decimals = num.toString().split(".")[1]
      if (decimals && decimals.length > 3) return false

      return true
    }

    /* ===== ARRAY[int] ===== */
    if (def.type === "array") {
      if (!Array.isArray(value) || value.length === 0) return false

      const min = def.items.minimum ?? 1
      return value.every(v => {
        const num = typeof v === "number" ? v : Number(v)
        return Number.isFinite(num) && num >= min
      })
    }

    return false
  })
}

function normalizeParams(
  params: Record<string, unknown>
): { [key: string]: string | number | boolean | null } {
  const normalized: { [key: string]: string | number | boolean | null } = {}

  Object.entries(params).forEach(([key, value]) => {
    if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean" ||
      value === null
    ) {
      normalized[key] = value
    }
  })

  return normalized
}

export function transformStrategyPayload(
  values: StrategyFormValues
): StrategyPayload {
  const { name, strategyType, matchType, groups } = values

  return {
    name,
    strategyType: strategyType === "ENTRY" ? "entry" : "exit",
    blocks: {
      structure: {
        ...(groups.length > 1 ? { matchType } : {}),
        groups: groups.map(group => ({
          ...(group.conditions.length > 1 ? { logic: group.logic } : {}),
          conditions: group.conditions.map(cond => ({
            left: {
              indicatorKey: cond.left!.indicatorKey,
              params: normalizeParams(cond.left!.params),
            },
            operator: cond.operator,
            right: {
              indicatorKey: cond.right!.indicatorKey,
              params: normalizeParams(cond.right!.params),
            },
          }))
        }))
      }
    }
  }
}


