import { useFormContext, useFieldArray } from "react-hook-form"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import ConditionRow from "./ConditionRow"
import type {
  IndicatorMeta,
  ParamsSchema,
  StrategyFormValues,
} from "@/interface/strategyInterface"
import { Plus } from "lucide-react"
import { areParamsValid } from "@/utils/helpers"
import { Label } from "../ui/label"

interface ConditionGroupProps {
  index: number
  indicators: IndicatorMeta[]
  operators: string[]
  indicatorSchemaMap: Record<string, ParamsSchema>
}

export default function ConditionGroup({
  index,
  indicators,
  operators,
  indicatorSchemaMap
}: ConditionGroupProps) {
  const { formState: { errors }, control, watch, setValue } =
    useFormContext<StrategyFormValues>()

  const { fields, append, remove } = useFieldArray({
    control,
    name: `groups.${index}.conditions`,
  })
  const conditions = watch(`groups.${index}.conditions`)
  const lastCondition = conditions[conditions.length - 1]

  const isConditionFilled = (() => {
  if (!lastCondition) return false

  const { left, right, operator } = lastCondition

  if (!left?.indicatorKey) return false
  if (!right?.indicatorKey) return false
  if (!operator) return false

  return (
    areParamsValid(left.indicatorKey, left.params, indicatorSchemaMap) &&
    areParamsValid(right.indicatorKey, right.params, indicatorSchemaMap)
  )
})()


  const lastConditionError =
    errors.groups?.[index]?.conditions?.[conditions.length - 1]

  return (
    <div className="border rounded-2xl p-4 space-y-4 bg-b-surface2">

      {fields.length > 1 && (
        <div className="relative">
          <Label innerLabel>Logic</Label>
          <Select
            value={watch(`groups.${index}.logic`)}
            onValueChange={(v) =>
              setValue(`groups.${index}.logic`, v as "ANY" | "ALL", {
                shouldValidate: true,
                shouldTouch: true,
              })
            }
          >
            <SelectTrigger className="max-w-50">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ANY">Any</SelectItem>
              <SelectItem value="ALL">All</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {fields.map((c, i) => (
        <ConditionRow
          key={c.id}
          groupIndex={index}
          conditionIndex={i}
          indicators={indicators}
          operators={operators}
          showRemove={fields.length > 1 && i !== 0}
          onRemove={() => remove(i)}
        />
      ))}

      { fields.length <= 2 &&
      <Button
        type="button"
        variant="outline"
        disabled={!isConditionFilled || !!lastConditionError}
        onClick={() =>
          append({ left: null, operator: "" , right: null })
        }
      >
        <Plus className="size-4" /> Add Condition
      </Button>
      }
    </div>
  )
}
