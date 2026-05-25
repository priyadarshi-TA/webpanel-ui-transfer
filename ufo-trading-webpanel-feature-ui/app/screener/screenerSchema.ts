import { z } from "zod";

const optionalStringNumber = z
  .string()
  .optional()
  .refine(
    (v) => v === undefined || v === "" || !isNaN(Number(v)),
    { message: "Must be a number" }
  );

export const ScreenerSchema = z
  .object({
    ticker_universe: z.string().optional(),

    min_volume: optionalStringNumber,
    max_volume: optionalStringNumber,

    min_price: optionalStringNumber,
    max_price: optionalStringNumber,

    min_market_cap: optionalStringNumber,
    max_market_cap: optionalStringNumber,

    min_pe_ratio: optionalStringNumber,
    max_pe_ratio: optionalStringNumber,

    min_dividend_yield: optionalStringNumber,
    max_dividend_yield: optionalStringNumber,

    sectors: z.array(z.string()).optional(),
    industries: z.array(z.string()).optional(),
    country: z.array(z.string()).optional(),
  })
  .superRefine((data, ctx) => {
    const validatePair = (
      min?: string,
      max?: string,
      minKey?: keyof typeof data,
      maxKey?: keyof typeof data,
      minAllowed?: number,
      maxAllowed?: number
    ) => {
      if ((min && !max) || (!min && max)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Both min and max are required",
          path: [min ? maxKey! : minKey!],
        });
        return;
      }

      if (!min || !max) return;

      const minNum = Number(min);
      const maxNum = Number(max);

      if (maxNum < minNum) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Max must be greater than Min",
          path: [maxKey!],
        });
      }

      if (minNum < minAllowed!) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Minimum should be ${minAllowed}`,
          path: [minKey!],
        });
      }

      if (minNum > maxAllowed!) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Minimum should not exceed ${maxAllowed}`,
          path: [minKey!],
        });
      }

      if (maxNum < minAllowed!) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Maximum should be at least ${minAllowed}`,
          path: [maxKey!],
        });
      }

      if (maxNum > maxAllowed!) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Maximum should not exceed ${maxAllowed}`,
          path: [maxKey!],
        });
      }
    };

    validatePair(
      data.min_volume,
      data.max_volume,
      "min_volume",
      "max_volume",
      0,
      1_000_000
    );

    validatePair(
      data.min_price,
      data.max_price,
      "min_price",
      "max_price",
      0,
      1_000_000
    );

    validatePair(
      data.min_market_cap,
      data.max_market_cap,
      "min_market_cap",
      "max_market_cap",
      0,
      1_000_000_000_000_000
    );
  });

export type ScreenerFormValues = z.infer<typeof ScreenerSchema>;