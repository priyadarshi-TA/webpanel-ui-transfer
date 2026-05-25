import { validations } from "@/lib/constants/validations";
import { z } from "zod";
import { parse } from "date-fns";

const DATE_FORMAT = "dd-MM-yyyy";

const requiredString = z.string().trim().min(1, validations.required);

const requiredSelectString = z.string().min(1, validations.required);

const requiredNumberString = (min: number, message: string) =>
  z
    .string()
    .min(1, validations.required)
    .refine((val) => !Number.isNaN(Number(val)), validations.required)
    .refine((val) => Number(val) >= min, message);

const isValidDate = (value: string) => {
  const parsed = parse(value, DATE_FORMAT, new Date());
  return !isNaN(parsed.getTime());
};

export const BacktestSchema = z
  .object({
    // ✅ Selects as STRING in RHF
    portfolio_id: requiredSelectString,
    entry_strategy_id: requiredSelectString,
    exit_strategy_id: requiredSelectString,

    // ✅ Inputs as STRING in RHF
    stop_loss: requiredNumberString(0, "Stop Loss must be >= 0"),
    take_profit: requiredNumberString(0, "Take Profit must be >= 0"),
    initial_balance: requiredNumberString(1, "Capital must be greater than 0"),

    start_date: requiredString.refine(isValidDate, {
      message: "Invalid date format (dd-mm-yyyy)",
    }),

    end_date: requiredString.refine(isValidDate, {
      message: "Invalid date format (dd-mm-yyyy)",
    }),

    timeframes: z.array(z.string()).min(1, "Select at least 1 timeframe"),

    optimization_techniques: z
      .array(z.string())
      .min(1, "Select at least 1 optimization technique"),

    rebalancing: z.array(z.string()).min(1, "Select at least 1 rebalancing"),

    constraints: z.array(z.string()).min(1, "Select at least 1 constraint"),
  })
  .superRefine((data, ctx) => {
    const start = parse(data.start_date, DATE_FORMAT, new Date());
    const end = parse(data.end_date, DATE_FORMAT, new Date());

    if (!isNaN(start.getTime()) && !isNaN(end.getTime()) && end < start) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["end_date"],
        message: "End date must be after start date",
      });
    }

    if (Number(data.stop_loss) === 0 && Number(data.take_profit) === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["take_profit"],
        message: "Stop Loss and Take Profit both cannot be 0",
      });
    }
  });

export type BacktestFormInput = z.infer<typeof BacktestSchema>;

export type BacktestFormValues = BacktestFormInput & { portfolio_id: string };