"use client"

import * as React from "react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { UseFormRegisterReturn } from "react-hook-form"

interface MinMaxInputProps {
  label: string
  className?: string
  minProps: UseFormRegisterReturn;
  maxProps: UseFormRegisterReturn;
  error?: string;
}

export function MinMaxInput({
  label,
  className,
  minProps,
  maxProps,
  error,
  
}: MinMaxInputProps) {

  const onlyNumbers = (value: string) =>
    value.replace(/[^0-9]/g, "")

  return (
    <div className={cn("relative", className)}>
      <span className="absolute -top-2.5 left-6 z-10 bg-card px-1 text-xs font-medium text-t-primary">
        {label}
      </span>

      <div className="flex h-12 items-center rounded-full border border-shade-05 px-4.5 hover:border-shade-08 focus-within:border-shade-08">
        <Input
          hasWrapper
          type="text"
          inputMode="numeric"
          placeholder="Min"
          {...minProps}
          onChange={(e) => {
            e.target.value = onlyNumbers(e.target.value);
            minProps.onChange(e);
          }}
          className="border-0 rounded-none px-0 focus-visible:ring-0"
        />

        <span className="mx-3 h-6 w-px bg-s-stroke2" />

        <Input
          hasWrapper
          type="text"
          inputMode="numeric"
          placeholder="Max"
          {...maxProps}
          onChange={(e) => {
            e.target.value = onlyNumbers(e.target.value);
            maxProps.onChange(e);
          }}
          className="border-0 rounded-none px-0 focus-visible:ring-0"
        />
      </div>
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  )
}
