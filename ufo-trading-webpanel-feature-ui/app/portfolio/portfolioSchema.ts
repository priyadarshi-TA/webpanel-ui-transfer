import { validations } from "@/lib/constants/validations";
import { z } from "zod";

const requiredField: z.ZodString = z
  .string()
  .trim()
  .min(1, {
    message: validations.required
  });

export const CreatePortfolioSchema = z.object({
  name: requiredField,
  description: requiredField,

  symbols: z
    .array(
      z.object({
        label: z.string(),
        value: z.string(),
        sector: z.string(),
        industry: z.string(),
      })
    )
    .min(1, "Select at least one asset"),
});
