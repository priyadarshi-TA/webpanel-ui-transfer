"use client";
import { Card } from "@/components/ui/card";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Checkbox } from "../ui/checkbox";
import { Controller, useForm } from "react-hook-form";
import Link from "next/link";
import { CustomDatePicker, safeParseDate } from "../shared/customDatePicker/CustomDatePicker";
import { zodResolver } from "@hookform/resolvers/zod";
import { BacktestFormInput, BacktestSchema } from "@/app/backtest/backtestSchema";
import { parse } from "date-fns";
import { constraintsOptions, optimizationOptions, rebalancingOptions, timeframeOptions } from "@/lib/constants/backtestData";
import { BacktestFormProps, BacktestFormValues } from "@/app/backtest/types";
import { useEffect } from "react";

const DATE_FORMAT = "dd-MM-yyyy";

export default function BacktestForm({portfolioItems, entryStrategies, exitStrategies}: BacktestFormProps) {

  const {
    control,
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<BacktestFormInput>({
    resolver: zodResolver(BacktestSchema),
    defaultValues: {
      portfolio_id: "",
      entry_strategy_id: "",
      exit_strategy_id: "",

      stop_loss: "",
      take_profit: "",

      initial_balance: "",

      start_date: "",
      end_date: "",

      timeframes: [],
      optimization_techniques: [],
      rebalancing: [],
      constraints: [],
    }
  });
  
  const toggleArrayValue = (fieldName: ArrayFieldKeys<BacktestFormValues>, value: string) => {
    const current = watch(fieldName) ?? [];
    const updated = current.includes(value)
      ? current.filter((x) => x !== value)
      : [...current, value];

    setValue(fieldName, updated, { shouldValidate: true });
  };

  const startDate = watch("start_date");

  useEffect(() => {
    if (startDate) {
      trigger("end_date");
    }
  }, [startDate, trigger]);

  useEffect(() => {
  const end = watch("end_date");
  if (!startDate || !end) return;

  const startParsed = safeParseDate(startDate);
  const endParsed = safeParseDate(end);

  if (startParsed && endParsed && endParsed < startParsed) {
    setValue("end_date", "", { shouldValidate: true });
  }
}, [startDate]);

  const onSubmit = (values: BacktestFormInput) => {
    const parsed = BacktestSchema.parse(values);
    const body = {
      // strategy_id: Number(values.strategy_id),
      entry_strategy_id: parsed.entry_strategy_id,
      exit_strategy_id: parsed.exit_strategy_id,

      entry_strategy_identifier: "entry",
      exit_strategy_identifier: "exit",

      portfolio_id: parsed.portfolio_id,
      initial_balance: parsed.initial_balance,

      stop_loss: parsed.stop_loss,
      take_profit: parsed.take_profit,

      start_date: parse(values.start_date, DATE_FORMAT, new Date()).toISOString(),
      end_date: parse(values.end_date, DATE_FORMAT, new Date()).toISOString(),

      parameters: {},

      name: "Default Backtest",
      test_mode: true,

      symbols: ["string"],
      timeframes: values.timeframes,

      trading_calendar: "string",
      session_filter: "string",
      warm_up_bars: 0,
      data_adjustment: "string",
      missing_data_policy: "string",

      optimizer_params: {},
      allocation_method:
        values.optimization_techniques?.[0] || "Equal-Weighted Portfolio",

      capital_allocation_mode: "string",

      symbol_weights: {
        additionalProp1: 0,
      },

      portfolio_constraints: {
        techniques: values.optimization_techniques,
        constraints: values.constraints,
      },

      max_open_positions: 0,
      risk_per_trade_pct: 0,
      position_sizer_max_position_pct: 0,
      position_sizer_min_trade_value_pct: 0,

      commission_fixed_per_trade: 0,
      commission_pct_per_trade: 0,
      slippage_pct: 0,

      enable_timeframe_conflict_resolution: true,
      enable_reentry_on_stop: true,
      enable_reentry_on_target: true,

      reentry_cooldown_bars: 0,
      max_reentries_per_signal: 0,
      reentry_price_basis: "string",

      confidence_scaling: true,
      drawdown_scaling: true,

      base_currency: "string",

      rebalance_config: {
        frequency: values.rebalancing?.[0] || "Monthly",
      },
    };

    console.log("✅ FORM VALUES:", values);
    console.log("✅ API BODY:", body);

    // ✅ example API call
    // await runBacktestMutation(body)
  };

  type ArrayFieldKeys<T> = {
  [K in keyof T]: T[K] extends string[] ? K : never;
}[keyof T];


  return (
    <Card className="">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-5">
            <div>
              <div className="relative">
                <Label innerLabel>Select Portfolio</Label>
                <Controller
                  control={control}
                  name="portfolio_id"
                  render={({ field }) => (
                    <Select
                      value={field.value ? String(field.value) : ""}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger innerLabel>
                        <SelectValue placeholder="Select portfolio" />
                      </SelectTrigger>

                      <SelectContent>
                        {portfolioItems.map((item) => (
                          <SelectItem key={item.id} value={String(item.id)}>
                            {item.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />

                {errors.portfolio_id && (
                  <p className="text-red-500 text-xs mt-1">{errors.portfolio_id.message}</p>
                )}
              </div>
              <Link href="/portfolio" className="inline-block text-sm text-primary mt-3 hover:underline">Create new portfolio</Link>
            </div>
            <div>
              <Label className="mb-4">Select Entry and Exit</Label>
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Label innerLabel>Entry</Label>
                  <Controller
                    control={control}
                    name="entry_strategy_id"
                    render={({ field }) => (
                      <Select
                        value={field.value ? String(field.value) : ""}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger innerLabel>
                          <SelectValue placeholder="Entry" />
                        </SelectTrigger>
                        <SelectContent>
                        {entryStrategies.map((item) => (
                          <SelectItem key={item.id} value={String(item.id)}>
                            {item.name}
                          </SelectItem>
                        ))}
                        </SelectContent>
                      </Select>
                    )}
                  />

                  {errors.entry_strategy_id && (
                    <p className="text-red-500 text-xs mt-1">{errors.entry_strategy_id.message}</p>
                  )}
                </div>
                <div className="flex-1 relative">
                  <Label innerLabel>Exit</Label>
                  <Controller
                    control={control}
                    name="exit_strategy_id"
                    render={({ field }) => (
                      <Select
                        value={field.value ? String(field.value) : ""}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger innerLabel>
                          <SelectValue placeholder="Exit" />
                        </SelectTrigger>
                        <SelectContent>
                        {exitStrategies.map((item) => (
                          <SelectItem key={item.id} value={String(item.id)}>
                            {item.name}
                          </SelectItem>
                        ))}
                        </SelectContent>
                      </Select>
                    )}
                  />

                  {errors.exit_strategy_id && (
                    <p className="text-red-500 text-xs mt-1">{errors.exit_strategy_id.message}</p>
                  )}
                </div>
              </div>
              <Link href="/strategy/add-strategy-logic" className="inline-block text-sm text-primary mt-3 hover:underline">Create new strategy</Link>
            </div>
          
            <div>
              <Label className="mb-4">Stop Loss and Take Profit</Label>
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Label htmlFor="stopLoss" innerLabel>Stop Loss</Label>
                  <Input
                    id="stopLoss"
                    type="number"
                    placeholder="Stop Loss"
                    innerLabel
                    {...register("stop_loss")}
                  />
                  {errors.stop_loss && (
                    <p className="text-red-500 text-xs mt-1">{errors.stop_loss.message}</p>
                  )}
                </div>
                <div className="flex-1 relative">
                  <Label htmlFor="takeProfit" innerLabel>Take profit</Label>
                  <Input
                    id="takeProfit"
                    type="number"
                    placeholder="Take profit %"
                    innerLabel
                    {...register("take_profit")}
                  />
                  {errors.take_profit && (
                    <p className="text-red-500 text-xs mt-1">{errors.take_profit.message}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex-1 relative mt-6">
              <Label innerLabel>Capital</Label>
              <Input
                type="number"
                placeholder="Enter capital"
                innerLabel
                {...register("initial_balance")}
              />

              {errors.initial_balance && (
                <p className="text-red-500 text-xs mt-1">{errors.initial_balance.message}</p>
              )}
            </div>
            <div>
              <Label>Select Strategy</Label>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {timeframeOptions.map((t) => {
                  const selected = watch("timeframes")?.includes(t);

                  return (
                    <div key={t} className="flex items-center gap-2">
                      <Checkbox
                        checked={selected}
                        onCheckedChange={() => toggleArrayValue("timeframes", t)}
                      />
                      <label className="text-sm">{t}</label>
                    </div>
                  );
                })}
              </div>
              {errors.timeframes && (
                <p className="text-red-500 text-xs mt-1">At least 1 timeframe required</p>
              )}
            </div>
          </div>

          <div className="space-y-5">

            <div>
              <Label className="mb-4">Select Date Range</Label>
              <div className="flex gap-2 mt-2">
                <div className="flex-1 relative">
                  <Controller
                    control={control}
                    name="start_date"
                    render={({ field }) => (
                      <CustomDatePicker
                        label="Start date"
                        placeholder="dd-mm-yyyy"
                        value={field.value}
                        onChange={field.onChange}
                        error={errors.start_date?.message}
                      />
                    )}
                  />
                </div>
                <div className="flex-1 relative">
                  <Controller
                    control={control}
                    name="end_date"
                    render={({ field }) => (
                      <CustomDatePicker
                        label="End date"
                        placeholder="dd-mm-yyyy"
                        value={field.value}
                        onChange={field.onChange}
                        error={errors.end_date?.message}
                      />
                    )}
                  />
                </div>
              </div>
            </div>

            <div>
              <Label className="mb-3">Portfolio Optimization Techniques</Label>
              <span>Asset Allocation</span>
              <div className="space-y-2 mt-2">
                {optimizationOptions.map((item) => {
                  const selected = watch("optimization_techniques")?.includes(item);
                  return (
                    <div key={item} className="flex items-center gap-2">
                      <Checkbox
                        id={item}
                        checked={selected}
                        onCheckedChange={() => toggleArrayValue("optimization_techniques", item)}
                      />
                      <label className="text-sm">{item}</label>
                    </div>
                  );
                })}
              </div>
              {errors.optimization_techniques && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.optimization_techniques.message}
                </p>
              )}
            </div>

            <div>
              <span>Rebalancing</span>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {rebalancingOptions.map((r) => {
                  const selected = watch("rebalancing")?.includes(r);

                  return (
                    <div key={r} className="flex items-center gap-2">
                      <Checkbox
                        checked={selected}
                        onCheckedChange={() => toggleArrayValue("rebalancing", r)}
                      />
                      <label className="text-sm">{r}</label>
                    </div>
                  );
                })}
              </div>
              {errors.rebalancing && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.rebalancing.message}
                </p>
              )}
            </div>

            <div>
              <span>Constraints</span>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {constraintsOptions.map((c) => {
                  const selected = watch("constraints")?.includes(c);

                  return (
                    <div key={c} className="flex items-center gap-2">
                      <Checkbox
                        checked={selected}
                        onCheckedChange={() => toggleArrayValue("constraints", c)}
                      />
                      <label className="text-sm">{c}</label>
                    </div>
                  );
                })}
              </div>
              {errors.constraints && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.constraints.message}
                </p>
              )}
            </div>
            <div className="pt-4 text-right">
              <Button type="submit" className="w-full md:w-auto">
                Run Backtest
              </Button>
            </div>
          </div>
        </div>
      </form>
    </Card>
  );
}