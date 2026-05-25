"use client"
import { useForm, FormProvider, useFieldArray, FieldError } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import ConditionGroup from "@/components/strategy/ConditionGroup"
import BaseLayout from "@/components/layout/BaseLayout"
import { zodResolver } from "@hookform/resolvers/zod"
import { FormErrorMessage } from "@/components/ui/formErrorMessage"
import { ChevronLeft } from "lucide-react"
import { useRouter } from "next/navigation"
import { useCreateStrategyMutation, useGetIndicatorsQuery } from "@/rtk/endpoints/strategyApis"
import { buildIndicatorSchemaMap } from "@/lib/indicatorSchemaMap"
import { useMemo } from "react"
import { StrategyFormValues } from "@/interface/strategyInterface"
import { createStrategySchema } from "@/components/strategy/StrategySchema"
import { areParamsValid, transformStrategyPayload } from "@/utils/helpers"
import { X } from "lucide-react"
import { Label } from "@/components/ui/label"
import FullScreenLoader from "@/components/shared/loader/FullScreenLoader"
import { toast } from "sonner"

export default function StrategyBuilderForm() {
  const navigate = useRouter();
  const { data: strategyInputData, isLoading } = useGetIndicatorsQuery();
  const [createStrategy, { isLoading: isCreating }] = useCreateStrategyMutation();


  const indicatorSchemaMap = useMemo(() => {
  if (!strategyInputData?.indicators) return {};
  return buildIndicatorSchemaMap(strategyInputData.indicators);
}, [strategyInputData]);

  
  const methods = useForm<StrategyFormValues>({
    resolver: zodResolver(createStrategySchema(indicatorSchemaMap)),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: {
      name: "",
      strategyType: undefined,
      matchType: "ANY",
      groups: [
        {
          logic: "ANY",
          conditions: [
            { left: null, operator: "", right: null },
          ],
        },
      ],
    },
  })


  const { control, watch, formState, trigger  } = methods
  const { fields, append, remove } = useFieldArray({
    control,
    name: "groups",
  })

  
  const indicatorData = strategyInputData?.indicators || [];
  const operatorsData = strategyInputData?.operators || [];
  
  const nameValue = watch("name")
  const strategyType = watch("strategyType")

  const hasNameError = !!formState.errors.name
  const hasGroupErrors = !!formState.errors.groups

  const canSave =
    !!nameValue &&
    !!strategyType &&
    !hasNameError &&
    !hasGroupErrors &&
    fields.length > 0

  const groups = watch("groups")

  const areGroupsFilled = groups.every(group =>
    group.conditions.every(cond => {
      if (!cond.left || !cond.right || !cond.operator) return false

      const leftValid = areParamsValid(
        cond.left.indicatorKey,
        cond.left.params,
        indicatorSchemaMap
      )

      const rightValid = areParamsValid(
        cond.right.indicatorKey,
        cond.right.params,
        indicatorSchemaMap
      )

      return leftValid && rightValid
    })
  )

  const canAddGroup = areGroupsFilled && !hasGroupErrors

  const handleCreateStrategy = async () => {
    const valid = await methods.trigger()
    if (!valid) return

    const payload = transformStrategyPayload(methods.getValues())

    try {
      await createStrategy(payload).unwrap()

      toast.success("Strategy created successfully")
      navigate.push("/strategy")
    }  catch (err) {
        toast.error("Something went wrong");
        
    }
  }

  return (
    <BaseLayout title="Add Strategy Logic">
      {isLoading && <FullScreenLoader />}
      <div className="flex items-center gap-4 mb-6">
        <Button size="sm" variant="circle" className="btn btn-primary" onClick={() => navigate.push("/strategy")}>
            <ChevronLeft className="size-6" />
        </Button>
        <h2 className="text-lg">Backtest Strategy Logic Builder</h2>
      </div>
      <FormProvider {...methods}>
        <div className="space-y-6">

          <div className="flex gap-4 items-start">
            <div>
              <div className="relative">
                <div className="flex items-center border-ring ring-ring/50">
                  <Label className="bg-transparent" innerLabel>Strategy Name</Label>
                </div>
                <Input className="max-w-100" placeholder="Enter strategy name" {...methods.register("name", { required: true })} />
              </div>
              <FormErrorMessage className="mt-2" fieldError={methods.formState.errors.name as FieldError} />
            </div>
            <div>
            <div className="relative max-w-64 w-full">
              <Label className="bg-transparent" innerLabel>Strategy Type</Label>

              <Select
                value={methods.watch("strategyType")}
                onValueChange={(v) =>
                  methods.setValue("strategyType", v as "ENTRY" | "EXIT", {
                    shouldValidate: true,
                    shouldTouch: true,
                  })
                }
              >
                <SelectTrigger className="w-full min-w-64">
                  <SelectValue placeholder="Select strategy type" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="ENTRY">Entry</SelectItem>
                  <SelectItem value="EXIT">Exit</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <FormErrorMessage
              className="mt-2"
              fieldError={methods.formState.errors.strategyType as FieldError}
            />
          </div>
            <div className="max-w-64 w-full">
            {fields.length > 1 && (
              <div className="relative">
                <Label  className="bg-transparent" innerLabel>Grouped condition should matched</Label>
                <Select
                  value={watch("matchType")}
                  onValueChange={v => methods.setValue("matchType", v as "ANY" | "ALL")}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select match type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ANY">Any</SelectItem>
                    <SelectItem value="ALL">All</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
            <FormErrorMessage fieldError={methods.formState.errors.matchType as FieldError} />
          </div>
          </div>

          {fields.map((g, i) => (
            <div key={g.id} className="relative">
              {fields.length > 1 && i !== 0 && (
                <Button
                  type="button"
                  variant="default"
                  className="absolute -top-2 -right-2 !p-0 !h-7 w-7"
                  size="sm"
                  onClick={() => remove(i)}
                >
                  <X className="size-4"/>
                </Button>
              )}
            <ConditionGroup
              key={g.id}
              index={i}
              indicators={indicatorData}
              operators={operatorsData}
              indicatorSchemaMap={indicatorSchemaMap}
            />
            </div>
          ))}
            
          <div className="flex gap-3 justify-end mt-4">
          {fields.length <= 2 && (
            <Button
              type="button"
              variant="secondary"
              disabled={!canAddGroup}
              onClick={() =>
                append({
                  logic: "ANY",
                  conditions: [{ left: null, operator: "", right: null }],
                })
              }
            >
              Add Group
            </Button>
          )}

            <Button
              disabled={!canSave || isCreating}
              onClick={handleCreateStrategy}
            >
              {isCreating ? "Saving..." : "Save Strategy Logic"}
            </Button>
          </div>
        </div>
      </FormProvider>
    </BaseLayout>
  )
}