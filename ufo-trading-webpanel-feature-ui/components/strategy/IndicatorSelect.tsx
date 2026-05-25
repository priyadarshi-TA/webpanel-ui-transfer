import { FieldError, useFormContext } from "react-hook-form"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { IndicatorMeta } from "@/interface/strategyInterface"
import { FormErrorMessage } from "../ui/formErrorMessage"
import { Label } from "../ui/label"

export default function IndicatorSelect({
  path,             
  indicators,
  error,
}: {
  path: string
  indicators: IndicatorMeta[]
  error?: FieldError
}) {
  const { watch, setValue } = useFormContext()

  const indicatorKey = watch(`${path}.indicatorKey`) ?? ""

  return (
    <>
      <div className="relative">
      <Label innerLabel>Indicator</Label>
        <Select
          value={indicatorKey}
          onValueChange={key => {
            const indicator = indicators.find(i => i.key === key)
            if (!indicator) return

            setValue(`${path}.indicatorKey`, key, {
              shouldDirty: true,
              shouldTouch: true,
              shouldValidate: true,
            })

            const params: Record<string, unknown> = {}

            Object.entries(indicator.params_schema ?? {}).forEach(
              ([paramKey, def]) => {
                if (def.type === "array") params[paramKey] = [] 
                if (def.type === "int") params[paramKey] = null
                if (def.type === "enum") params[paramKey] = ""
              }
            )

            setValue(`${path}.params`, params, {
              shouldDirty: true,
              shouldValidate: true,
            })
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select indicator" />
          </SelectTrigger>

          <SelectContent>
            {indicators.map(i => (
              <SelectItem key={i.key} value={i.key}>
                {i.type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <FormErrorMessage className="mt-2" fieldError={error} />
    </>
  )
}
