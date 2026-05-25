import { z } from "zod"
import { validations } from "@/lib/constants/validations"
import { ParamsSchema } from "@/interface/strategyInterface"

const requiredString = z
  .string()
  .trim()
  .min(1, { message: validations.required })

const IndicatorParamsSchema = z.record(z.string(), z.any())

const IndicatorConfigSchema = z.object({
  indicatorKey: requiredString,
  params: IndicatorParamsSchema,
})

const OperatorSchema = z.enum([
  "greater_than",
  "less_than",
  "crosses_above",
  "crosses_below",
  "equals",
])

const ConditionSchema = z.object({
  left: IndicatorConfigSchema.nullable(),
  operator: z.union([z.literal(""), OperatorSchema]),
  right: IndicatorConfigSchema.nullable(),
})

export const createStrategySchema = (
  indicatorSchemaMap: Record<string, ParamsSchema>
) =>
  z
    .object({
      name: requiredString,
      strategyType: z
      .enum(["ENTRY", "EXIT"])
      .refine(val => !!val, {
        message: validations.required,
      }),
      matchType: z.enum(["ANY", "ALL"]),
      groups: z.array(
        z.object({
          logic: z.enum(["ANY", "ALL"]),
          conditions: z.array(ConditionSchema),
        })
      ),
    })
    .superRefine((val, ctx) => {
      val.groups.forEach((group, gi) => {
        group.conditions.forEach((cond, ci) => {

          if (!cond.operator) {
            ctx.addIssue({
              code: z.ZodIssueCode.custom,
              message: validations.required,
              path: ["groups", gi, "conditions", ci, "operator"],
            })
          }

          const validateSide = (side: "left" | "right") => {
            const config = cond[side]

            if (!config?.indicatorKey) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: validations.required,
                path: ["groups", gi, "conditions", ci, side, "indicatorKey"],
              })
              return
            }

            const schema = indicatorSchemaMap[config.indicatorKey]

            if (!schema) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: validations.required,
                path: ["groups", gi, "conditions", ci, side, "indicatorKey"],
              })
              return
            }

            Object.entries(schema).forEach(([paramKey, def]) => {
              const value = config.params?.[paramKey]

              if (def.type === "enum") {
                if (typeof value !== "string" || !value.trim()) {
                  ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: validations.required,
                    path: [
                      "groups",
                      gi,
                      "conditions",
                      ci,
                      side,
                      "params",
                      paramKey,
                    ],
                  })
                }
              }

              if (def.type === "int") {
                if (typeof value !== "number") {
                  ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: validations.required,
                    path: [
                      "groups",
                      gi,
                      "conditions",
                      ci,
                      side,
                      "params",
                      paramKey,
                    ],
                  })
                  return
                }

                if (
                  def.minimum !== undefined &&
                  value < def.minimum
                ) {
                  ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: `Minimum value is ${def.minimum}`,
                    path: [
                      "groups",
                      gi,
                      "conditions",
                      ci,
                      side,
                      "params",
                      paramKey,
                    ],
                  })
                }
                if (value > 256) {
                  ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: "Maximum value is 256",
                    path: [
                      "groups",
                      gi,
                      "conditions",
                      ci,
                      side,
                      "params",
                      paramKey,
                    ],
                  })
                }
              }

              if (def.type === "array") {
                if (!Array.isArray(value) || value.length === 0) {
                  ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: validations.required,
                    path: [
                      "groups",
                      gi,
                      "conditions",
                      ci,
                      side,
                      "params",
                      paramKey,
                    ],
                  })
                  return
                }

                const min = def.items.minimum ?? 1

                value.forEach((v, i) => {
                  const num = typeof v === "number" ? v : Number(v)

                  if (!Number.isFinite(num) || num < min) {
                    ctx.addIssue({
                      code: z.ZodIssueCode.custom,
                      message: `Minimum value is ${min}`,
                      path: [
                        "groups",
                        gi,
                        "conditions",
                        ci,
                        side,
                        "params",
                        paramKey,
                        i,
                      ],
                    })
                  }
                })
              }

              if (def.type === "float") {
                const num =
                  typeof value === "number"
                    ? value
                    : typeof value === "string"
                    ? Number(value)
                    : NaN

                if (!Number.isFinite(num)) {
                  ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: validations.required,
                    path: [
                      "groups",
                      gi,
                      "conditions",
                      ci,
                      side,
                      "params",
                      paramKey,
                    ],
                  })
                  return
                }

                const min = def.minimum ?? 0
                const max = def.maximum ?? 1

                if (num < min || num > max) {
                  ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: `Value must be between ${min} and ${max}`,
                    path: [
                      "groups",
                      gi,
                      "conditions",
                      ci,
                      side,
                      "params",
                      paramKey,
                    ],
                  })
                }

                const decimals = num.toString().split(".")[1]
                if (decimals && decimals.length > 3) {
                  ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: "Maximum 3 decimal places allowed",
                    path: [
                      "groups",
                      gi,
                      "conditions",
                      ci,
                      side,
                      "params",
                      paramKey,
                    ],
                  })
                }
              }
            })
          }

          validateSide("left")
          validateSide("right")
        })
      })
    })

export type StrategySchemaType = z.infer<
  ReturnType<typeof createStrategySchema>
>
