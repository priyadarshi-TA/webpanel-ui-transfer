import {  FieldErrors, useFieldArray, useFormContext } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { FormErrorMessage } from "./formErrorMessage"
import { X, Plus } from "lucide-react"
import { Label } from "../ui/label"

export default function ArrayIntField({
  name,
  errors,
  paramKey
}: {
  name: string
  min: number
  errors?: FieldErrors | undefined
  paramKey: string
}) {
  const { control, setValue, watch } = useFormContext()

  const { fields, append, remove } = useFieldArray({
    control,
    name,
  })

  return (
    <>
      <div className="grid grid-cols-2 gap-3 mb-3">
        {fields.map((f, i) => {
          const fieldPath = `${name}.${i}`
          const value = watch(fieldPath)
          const itemError = errors?.[i] 

          return (
            <div key={f.id} className="space-y-1 ">
              <div className="flex gap-2 relative">
                <div className="flex items-center border-ring ring-ring/50">
                  <Label innerLabel>{paramKey}</Label>
                </div>
                <Input
                  type="text"
                  inputMode="numeric"
                  value={value ?? ""}
                  placeholder={`Enter ${paramKey}`}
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
                  }}
                />

                <Button
                  type="button"
                  variant="default"
                  onClick={() => remove(i)}
                  size="sm"
                  className="!p-0 !h-7 w-7 mt-2"
                >
                  <X className="size-3"/>
                </Button>
              </div>
              <FormErrorMessage
                className="mt-2"
                fieldError={itemError}
              />
            </div>
          )
        })}
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={() => append("")}
      >
        <Plus/> Add value
      </Button>
    </>
  )
}

