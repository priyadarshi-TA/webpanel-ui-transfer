"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import CustomSheet from "../shared/customSheet/CustomSheet";
import { useEffect, useRef } from "react";
import { useCreatePortfolioMutation, useUpdatePortfolioMutation } from "@/rtk/endpoints/portfolioApis";
import { CreatePortfolioPayload } from "@/rtk/types";
import { Controller, FieldError, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreatePortfolioSchema } from "@/app/portfolio/portfolioSchema";
import { Textarea } from "../ui/textarea";
import { CreatePortfolioFormValues, CreatePortfolioSheetProps, PortfolioItem, PortfolioOption } from "@/interface/portfolioInterface";
import { FormErrorMessage } from "../ui/formErrorMessage";
import MultiSelect from "../ui/multiselect";
import { toast } from "sonner";
import { getErrorMessage } from "@/utils/helpers";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useGetScreenerPopularQuery } from "@/rtk/endpoints/screenerApis";
import FullScreenLoader from "../shared/loader/FullScreenLoader";

export default function CreatePortfolioSheet({
  open,
  onOpenChange,
  updateData,
  data,
  setCurrentData
}: CreatePortfolioSheetProps) {
  const isEditMode = Boolean(data?.id);
  const formRef = useRef<HTMLFormElement>(null);
  const [createPortfolio, resPortfolio] = useCreatePortfolioMutation();
  const [updatePortfolio, resUpdatePortfolio] = useUpdatePortfolioMutation();
  const { data: assetsData, isError, isLoading } = useGetScreenerPopularQuery();

  const assetOptions: PortfolioOption[] = (assetsData?.details ?? []).map(
  (item) => ({
    label: `${item.symbol} - ${item.name}`,
    value: item.symbol,
    sector: item.sector,
    industry: item.industry,
  })
);
  const { register, handleSubmit, formState: { errors }, control, reset } = useForm<CreatePortfolioFormValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(CreatePortfolioSchema),
    defaultValues: {
      symbols: [],
    },
  });

  useEffect(() => {
  if (data) {
    reset({
      name: data.name,
      description: data.description,
      symbols: data.symbols.map((s) => {
        const asset = assetOptions.find(a => a.value === s.symbol);

        return {
        label: asset?.label ?? s.symbol,
        value: s.symbol,
        sector: s.sector,
        industry: s.industry,
      }}),
    });
  } else {
    reset({
      name: "",
      description: "",
      symbols: [],
    });
  }
}, [data, reset]);


  const onSubmit = async (formData: CreatePortfolioFormValues) => {
    try {
    const payload: CreatePortfolioPayload = {
      name: formData.name,
      description: formData.description,
      symbols: formData.symbols.map((s) => ({
        symbol: s.value,
        sector: s.sector,
        industry: s.industry,
      })),
    };
    if (isEditMode && data?.id) {
      await updatePortfolio({ id: data.id, ...payload }).unwrap();
      toast.success("Portfolio updated successfully");
    } else if (!isEditMode) {
      await createPortfolio(payload).unwrap();
      toast.success("Portfolio created successfully");
    }
    onOpenChange(false);
    reset();
    updateData();
    setCurrentData(null);
    } catch (err) {
      const message =
        getErrorMessage(err as FetchBaseQueryError) ||
        "Something went wrong";
      toast.error(message);
    }
  }

  useEffect(() => {
  if (isError) {
    toast.error("Something went wrong");
  }
}, [isError]);

  return (
    <CustomSheet
      open={open}
      setOpen={(v) => {
        onOpenChange(v);
        if (!v) {
          reset();
          setCurrentData(null);
        }
      }}
      title={isEditMode ? "Edit Portfolio" : "Create Portfolio"}
      description=""
      primaryLabel={isEditMode ? "Update" : "Create"}
      onPrimaryAction={() => {
        formRef.current?.requestSubmit()
      }}
      secondaryLabel="Cancel"
      onSecondaryAction={() => {
        onOpenChange(false);
      }}
    >
      {(isLoading || resPortfolio.isLoading) && <FullScreenLoader/>}
      <form ref={formRef} onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name">Portfolio Name</Label>
            <Input 
              id="name"
              placeholder="e.g. Large Cap Strategy" 
                aria-invalid={!!errors.name}
                {...register('name')}
            />
            <FormErrorMessage fieldError={errors.name as FieldError} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea rows={5} placeholder="Enter description" id="description" aria-invalid={!!errors.description} {...register('description')} />
            <FormErrorMessage fieldError={errors.description as FieldError} />
          </div>
          <div className="space-y-2">
            <Label>Assets</Label>
            <Controller
              name="symbols"
              control={control}
              render={({ field }) => (
                <MultiSelect
                  options={assetOptions}
                  value={field.value}
                  onChange={field.onChange}
                  isMulti={true}
                />
              )}
            />
            {errors.symbols && (
              <p className="text-sm text-destructive">
                {errors.symbols.message}
              </p>
            )}
          </div>
        </div>
      </form>
    </CustomSheet>
  );
}
