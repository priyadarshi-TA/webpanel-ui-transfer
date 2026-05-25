import { FieldError, useFormContext } from "react-hook-form"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import IndicatorSelect from "./IndicatorSelect"
import IndicatorParamFields from "./IndicatorParamFields"
import { IndicatorMeta } from "@/interface/strategyInterface"
import { StrategySchemaType } from "./StrategySchema"
import { FormErrorMessage } from "../ui/formErrorMessage"
import { Button } from "../ui/button"
import { X } from "lucide-react"
import { Label } from "../ui/label"

export interface ConditionRowProps {
  groupIndex: number
  conditionIndex: number
  indicators: IndicatorMeta[]
  operators: string[]
  showRemove: boolean
  onRemove: () => void 
}

export default function ConditionRow({
  groupIndex,
  conditionIndex,
  indicators,
  operators,
  showRemove,
  onRemove,
}: ConditionRowProps) {
  const { watch, setValue } = useFormContext()

  const base = `groups.${groupIndex}.conditions.${conditionIndex}`
  const leftKey = watch(`${base}.left.indicatorKey`)
  const rightKey = watch(`${base}.right.indicatorKey`)

  const leftMeta = indicators?.find(i => i.key === leftKey)
  const rightMeta = indicators?.find(i => i.key === rightKey)

  const {
  formState: { errors },
} = useFormContext<StrategySchemaType>()

const conditionError =
  errors.groups?.[groupIndex]?.conditions?.[conditionIndex]?.operator

  const leftIndicatorError =
  errors.groups?.[groupIndex]
    ?.conditions?.[conditionIndex]
    ?.left?.indicatorKey

const rightIndicatorError =
  errors.groups?.[groupIndex]
    ?.conditions?.[conditionIndex]
    ?.right?.indicatorKey

  return (
    <div className="grid grid-cols-[1fr_1fr_1fr_auto] gap-3 items-start border border-ring border-2 p-4 rounded-xl">

      <div>
        <IndicatorSelect path={`${base}.left`} indicators={indicators} error={leftIndicatorError as FieldError} />
        <IndicatorParamFields 
          path={`${base}.left`} 
          schema={leftMeta?.params_schema} 
          groupIndex={groupIndex}
          conditionIndex={conditionIndex}
          side="left"
        />
      </div>
      <div className="relative">
        <Label innerLabel>Operator</Label>
        <Select
          value={watch(`${base}.operator`)}
          onValueChange={v =>
            setValue(`${base}.operator`, v, {
              shouldValidate: true,
              shouldTouch: true,
            })
          }
        >
          <SelectTrigger>
            <SelectValue placeholder="Select operator" />
          </SelectTrigger>
          <SelectContent>
            {operators?.map(op => (
              <SelectItem key={op} value={op}>
                {op.replaceAll("_", " ")}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <FormErrorMessage className="mt-2" fieldError={conditionError as FieldError} />
      </div>
      <div>
        <IndicatorSelect path={`${base}.right`} indicators={indicators} error={rightIndicatorError as FieldError} />
        <IndicatorParamFields 
          path={`${base}.right`} 
          schema={rightMeta?.params_schema} 
          groupIndex={groupIndex}
          conditionIndex={conditionIndex}
          side="right"
        />
      </div>
      {showRemove && (
        <Button
          type="button"
          variant="default"
          className="mt-2 !p-0 !h-7 w-7"
          onClick={onRemove}
          size="sm"
        >
          <X className="size-4"/>
        </Button>
      )}
    </div>
  )
}
