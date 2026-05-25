"use client";
import { Label } from "../ui/label";
import { ScreenerFilterProps } from "@/interface/screenerInterface";
import CustomSheet from "../shared/customSheet/CustomSheet";
import { MinMaxInput } from "../shared/minMaxInput/MinMaxInput";
import { Controller, useForm, useWatch } from "react-hook-form";
import { ScreenerFormValues, ScreenerSchema } from "@/app/screener/screenerSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import MultiSelect, { Option } from "../ui/multiselect";
import { buildScreenerPayload } from "@/utils/buildScreenerFilterPayload";
import { useEffect, useMemo, useRef } from "react";
import { toast } from "sonner";
import FullScreenLoader from "../shared/loader/FullScreenLoader";
import { useGetScreenerMetadataQuery } from "@/rtk/endpoints/screenerApis";
import { singleOptions } from "@/utils/helpers";
import { SECTOR_INDUSTRY_MAP } from "@/utils/sectorIndustryMap";

export default function ScreenerFilters({open, onOpenChange, onApply, filters}:ScreenerFilterProps) {
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const { data: filterData, isError, isLoading } = useGetScreenerMetadataQuery();

  const countries = filterData?.countries ?? [];
  const sectors = filterData?.sectors ?? [];
  const industries = filterData?.industries ?? [];

  // const countryOptions = singleOptions(countries);
  const sectorOptions = singleOptions(sectors);
  // const industryOptions = singleOptions(industries);

  const regionNames = new Intl.DisplayNames(["en"], { type: "region" });
  const countryOptions = (countries ?? []).map(code => ({
    value: code,
    label: regionNames.of(code) ?? code,
  }));


  const {
    register,
    handleSubmit,
    formState: { errors }, control, reset, setValue
  } = useForm<ScreenerFormValues>({
    mode: "onTouched",
    reValidateMode: "onChange",
    resolver: zodResolver(ScreenerSchema),
    defaultValues: {
      ticker_universe: "sp500",
    },
  });

  const selectedSectors = useWatch({
    control,
    name: "sectors",
    defaultValue: [],
  });

  useEffect(() => {
    if (open) {
      reset({
        ticker_universe: filters.ticker_universe,
        min_volume: filters.min_volume?.toString(),
        max_volume: filters.max_volume?.toString(),
        min_price: filters.min_price?.toString(),
        max_price: filters.max_price?.toString(),
        min_market_cap: filters.min_market_cap?.toString(),
        max_market_cap: filters.max_market_cap?.toString(),
        min_pe_ratio: filters.min_pe_ratio?.toString(),
        max_pe_ratio: filters.max_pe_ratio?.toString(),
        min_dividend_yield: filters.min_dividend_yield?.toString(),
        max_dividend_yield: filters.max_dividend_yield?.toString(),
        sectors: filters.sectors ?? [],
        industries: filters.industries ?? [],
        country: filters.country ?? [],
      });
    }
  }, [open, filters, reset]);

  const industryOptions = useMemo(() => {
    if (!selectedSectors?.length) return [];

    const industries = selectedSectors.flatMap(
      (sector) => SECTOR_INDUSTRY_MAP[sector] || []
    );

    return [...new Set(industries)].map((i) => ({
      label: i,
      value: i,
    }));
  }, [selectedSectors]);

  useEffect(() => {
    if (!selectedSectors?.length) {
      setValue("industries", [], {
        shouldDirty: true,
        shouldValidate: true,
      });
    }
  }, [selectedSectors, setValue]);

  const onSubmit = (data: ScreenerFormValues) => {
    const payload = buildScreenerPayload(data);
    onOpenChange(false);
    onApply(payload)
  };

  const handleCancel = () => {
    reset();               
    onOpenChange(false); 
    onApply({
      ticker_universe: "sp500",
    });
  };
  
  useEffect(() => {
  if (isError) {
    toast.error("Something went wrong");
  }
}, [isError]);
  
  return (
    <CustomSheet
      open={open}
      setOpen={onOpenChange}
      title={"Filters"}
      description=""
      primaryLabel={"Apply"}
      onPrimaryAction={handleSubmit(onSubmit)}
      secondaryLabel="Reset"
      onSecondaryAction={handleCancel}
    >
      {isLoading && <FullScreenLoader/>}
		<div ref={bodyRef} className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
			<div className="relative mb-4">
        <Label htmlFor="sector" innerLabel>Sector</Label>
          <Controller
            name="sectors"
            control={control}
            defaultValue={[]}
            render={({ field }) => {
              const selectedOptions = sectorOptions.filter(option =>
                field.value?.includes(option.value)
              );
              return (
                <MultiSelect
                  options={sectorOptions}
                  value={selectedOptions}
                  onChange={(opts: Option[]) =>
                    field.onChange(opts.map(o => o.value))
                  }
                  isMulti={true}
                  menuPortalTarget={bodyRef.current}
                />
              );
            }}
          />
          {errors.sectors && (
            <p className="text-sm text-destructive">
              {errors.sectors.message}
            </p>
          )}
			</div>
			<div className="relative mb-4">
        <Label htmlFor="industry" innerLabel>Industry</Label>
          <Controller
            name="industries"
            control={control}
            defaultValue={[]}
            render={({ field }) => {
              const selectedOptions = industryOptions.filter(option =>
                field.value?.includes(option.value)
              );
              return (
                <MultiSelect
                  options={industryOptions}
                  value={selectedOptions}
                  onChange={(opts: Option[]) =>
                    field.onChange(opts.map(o => o.value))
                  }
                  isMulti={true}
                  isDisabled={!selectedSectors?.length}
                />
              );
            }}
          />
          {errors.industries && (
            <p className="text-sm text-destructive">
              {errors.industries.message}
            </p>
          )}
			</div>
					
			<div className="relative mb-4">
        <Label htmlFor="volume" innerLabel>Country</Label>
          <Controller
            name="country"
            control={control}
            defaultValue={[]}
            render={({ field }) => {
              const selectedOptions = countryOptions.filter(option =>
                field.value?.includes(option.value)
              );
              return (
                <MultiSelect
                  options={countryOptions}
                  value={selectedOptions}
                  onChange={(opts: Option[]) =>
                    field.onChange(opts.map(o => o.value))
                  }
                  isMulti={true}
                />
              );
            }}
          />
          {errors.country && (
            <p className="text-sm text-destructive">
              {errors.country.message}
            </p>
          )}
			</div>

			<div className="mb-4">
				<MinMaxInput 
          label="Market Cap"
          minProps={register("min_market_cap")}
          maxProps={register("max_market_cap")}
          error={
            errors.min_market_cap?.message ||
            errors.max_market_cap?.message
          }
        />
			</div>
			<div className="mb-4">
				<MinMaxInput 
          label="Price"
          minProps={register("min_price")}
          maxProps={register("max_price")}
          error={
            errors.min_price?.message ||
            errors.max_price?.message
          }
        />
			</div>
			<div className="mb-4">
				<MinMaxInput 
          label="Volume"
          minProps={register("min_volume")}
          maxProps={register("max_volume")}
          error={
            errors.min_volume?.message ||
            errors.max_volume?.message
          }
        />
			</div>
		</div>
	</CustomSheet>
  );
}