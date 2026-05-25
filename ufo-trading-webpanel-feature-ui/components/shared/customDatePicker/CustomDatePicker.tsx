"use client";

import React from "react";
import { format, parse } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type CustomDatePickerProps = {
  label?: string;
  placeholder?: string;
  value?: string; // dd-MM-yyyy
  onChange?: (value: string) => void;
  error?: string;
};

const DISPLAY_FORMAT = "dd-MM-yyyy";

export function safeParseDate(value: string) {
  const parsed = parse(value, DISPLAY_FORMAT, new Date());
  return isNaN(parsed.getTime()) ? undefined : parsed;
}

export const CustomDatePicker = ({
  label,
  placeholder = "dd-mm-yyyy",
  value = "",
  onChange,
  error,
}: CustomDatePickerProps) => {
  const [open, setOpen] = React.useState(false);

  const selectedDate = value ? safeParseDate(value) : undefined;

  return (
    <div className="flex flex-col gap-2 ">
      {label ? <Label className="px-1">{label}</Label> : null}

      <div className="relative flex items-center gap-2 rounded-full border bg-transparent 
        focus-within:border-primary hover:border-primary">
        <Input
          hasWrapper
          value={value}
          placeholder={placeholder}
          className="border-none pr-10"
          readOnly
          onClick={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
            }
        }}
        />

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              className="absolute top-1/2 right-2 size-6 -translate-y-1/2"
            >
              <CalendarIcon className="size-3.5" />
              <span className="sr-only">Select date</span>
            </Button>
          </PopoverTrigger>

          <PopoverContent
            className="w-auto overflow-hidden p-0"
            align="end"
            alignOffset={-8}
            sideOffset={10}
          >
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => {
                if (!date) return;
                const formatted = format(date, DISPLAY_FORMAT);
                onChange?.(formatted);
                setOpen(false);
              }}
            />
          </PopoverContent>
        </Popover>
      </div>

      {error ? <p className="text-red-500 text-xs">{error}</p> : null}
    </div>
  );
};
