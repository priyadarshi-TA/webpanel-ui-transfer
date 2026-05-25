import { FieldPath, useFormContext } from "react-hook-form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import ArrayIntField from "./ArrayIntField"
import {
  ParamsSchema,
  StrategyFormValues,
} from "@/interface/strategyInterface"
import type { FieldError, FieldErrors } from "react-hook-form"
import { FormErrorMessage } from "../ui/formErrorMessage"
import { Label } from "../ui/label"

type ParamsErrors = Record<string, FieldErrors | undefined>

interface IndicatorParamFieldsProps {
  path: string
  schema?: ParamsSchema
  groupIndex: number
  conditionIndex: number
  side: "left" | "right"
}

export default function IndicatorParamFields({
  path,
  schema,
  groupIndex,
  conditionIndex,
  side,
}: IndicatorParamFieldsProps) {
  const {
    formState: { errors },
    setValue,
    watch,
    trigger,
  } = useFormContext<StrategyFormValues>()

  if (!schema || Object.keys(schema).length === 0) return null

  const paramsErrors =
  errors.groups?.[groupIndex]
    ?.conditions?.[conditionIndex]
    ?.[side]?.params as ParamsErrors | undefined

  return (
    <div className="mt-3 grid grid-cols-2 gap-3">
      {Object.entries(schema).map(([key, def]) => {
        const fieldPath =
          `${path}.params.${key}` as FieldPath<StrategyFormValues>

        const paramError = (
          errors.groups?.[groupIndex]
            ?.conditions?.[conditionIndex]
            ?.[side]?.params as Record<string, FieldError | undefined> | undefined
        )?.[key]

        if (def.type === "enum") {
          const rawValue = watch(fieldPath)
          const label = key.replace(/_/g, " ")

          return (
            <div className="relative" key={key}>
              <Label innerLabel>{label}</Label>
              <Select
                value={typeof rawValue === "string" ? rawValue : ""}
                onValueChange={v =>
                  setValue(fieldPath, v, {
                    shouldValidate: true,
                    shouldTouch: true,
                  })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder={`Select ${label}`} />
                </SelectTrigger>
                <SelectContent>
                  {def.values.map(v => (
                    <SelectItem key={v} value={v}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <FormErrorMessage className="mt-2" fieldError={paramError as FieldError} />
            </div>
          )
        }

        if (def.type === "int") {
          const fieldPath =
            `${path}.params.${key}` as FieldPath<StrategyFormValues>

          const rawValue = watch(fieldPath)
          const label = key.replace(/_/g, " ")

          return (
            <div key={key} className="relative">
              <div className="flex items-center border-ring ring-ring/50">
                <Label innerLabel>{label}</Label>
              </div>
              <Input
                type="text"
                inputMode="numeric"
                placeholder={`Enter ${label}`}
                value={typeof rawValue === "number" ? rawValue : ""}
                onChange={e => {
                  const raw = e.target.value.replace(/[^0-9]/g, "")
                  if (raw === "") {
                    setValue(fieldPath, "", { shouldValidate: true })
                    return
                  }
                  setValue(fieldPath, Number(raw), {
                    shouldValidate: true,
                    shouldDirty: true,
                  })
                  trigger()
                }}
                onBlur={() =>
                  setValue(fieldPath, watch(fieldPath), {
                    shouldValidate: true,
                    shouldTouch: true,
                  })
                }
              />
              <FormErrorMessage className="mt-2" fieldError={paramError as FieldError} />
            </div>
          )
        }

        if (def.type === "array") {
          return (
              <div key={key} className="col-span-2">
                <ArrayIntField
                  name={`${path}.params.${key}`}
                  min={def.items.minimum ?? 2}
                  errors={paramsErrors?.[key]}
                  paramKey={key}
                />
                </div>
          )
        }

        if (def.type === "float") {
          const rawValue = watch(fieldPath)
          const inputValue = typeof rawValue === "string" || typeof rawValue === "number"
              ? rawValue
              : ""
          const label = key.replace(/_/g, " ")

          return (
            <div key={key} className="relative">
              <Label innerLabel>{label}</Label>

              <Input
                type="text"
                inputMode="decimal"
                placeholder={`Enter ${label}`}
                value={inputValue ?? ""}
                onChange={e => {
                  const value = e.target.value

                  if (!/^\d*\.?\d*$/.test(value)) return

                  const [, decimals] = value.split(".")
                  if (decimals && decimals.length > 3) return

                  setValue(fieldPath, value, {
                    shouldDirty: true,
                    shouldValidate: false,
                  })
                }}
                onBlur={() => {
                  const value = watch(fieldPath)

                  if (value === "" || value === ".") {
                    setValue(fieldPath, "", { shouldValidate: true })
                    return
                  }

                  const num = Number(value)
                  if (!Number.isFinite(num)) return

                  setValue(fieldPath, Number(num.toFixed(3)), {
                    shouldValidate: true,
                    shouldTouch: true,
                  })

                  trigger([
                    `groups.${groupIndex}.conditions.${conditionIndex}.left`,
                    `groups.${groupIndex}.conditions.${conditionIndex}.right`,
                    `groups.${groupIndex}.conditions.${conditionIndex}.operator`,
                  ])
                }}
              />

              <FormErrorMessage
                className="mt-2"
                fieldError={paramError as FieldError}
              />
            </div>
          )
        }
        return null
      })}
    </div>
  )
}