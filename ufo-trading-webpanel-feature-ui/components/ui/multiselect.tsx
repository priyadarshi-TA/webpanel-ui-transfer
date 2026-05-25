"use client";

import Select, { MultiValue, SingleValue, StylesConfig } from "react-select";
import { X } from "lucide-react";

export interface Option {
  label: string;
  value: string;
}

interface Props {
  value: Option[];
  onChange: (value: Option[]) => void;
  options: Option[];
  placeholder?: string;
  isMulti?: boolean;
  showSelectedOptions?: boolean;
  menuPortalTarget?: HTMLElement | null;
  isDisabled?: boolean;
}

export default function MultiSelect({
  value,
  onChange,
  options,
  placeholder = "Select",
  isMulti = false,
  showSelectedOptions = false,
  menuPortalTarget,
  isDisabled = false,
}: Props) {
  const customStyles: StylesConfig<Option, boolean> = {
    menuPortal: (base) => ({
      ...base,
      zIndex: 999999,
      pointerEvents: "auto",
    }),
    control: (base, state) => ({
      ...base,
      minHeight: "52px",
      borderRadius: "9999px",
      backgroundColor: "hsl(var(--background))",
      borderColor: state.isFocused
        ? "hsl(var(--primary))"
        : "hsl(var(--border))",
      boxShadow: "none",
      paddingLeft: ".4rem",
      paddingRight: ".4rem",
      cursor: "text",
    }),
    valueContainer: (base) => ({
      ...base,
      maxHeight: "240px", 
      overflowY: "auto",
      gap: "4px",
    }),
    multiValue: (base) => ({
      ...base,
      backgroundColor: "hsl(var(--primary))",
      borderRadius: "9999px",
      padding: "2px 4px",
    }),
    multiValueLabel: (base) => ({
      ...base,
      color: "hsl(var(--primary-foreground))",
      fontSize: "12px",
    }),
    multiValueRemove: (base) => ({
      ...base,
      color: "hsl(var(--primary-foreground))",
      ":hover": { backgroundColor: "transparent" },
    }),
    menu: (base) => ({
      ...base,
      zIndex: 999999,
      pointerEvents: "auto",
      backgroundColor: "hsl(var(--popover))",
      borderRadius: "12px",
      marginTop: "6px",
      border: "1px solid hsl(var(--border))",
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isSelected
        ? "hsl(var(--primary) / 0.15)"
        : state.isFocused
        ? "hsl(var(--surface3))"
        : "transparent",
      color: "hsl(var(--foreground))",
      cursor: "pointer",
    }),
    menuList: (base) => ({
      ...base,
      maxHeight: 240,
      overflowY: "auto",
    }),
    indicatorSeparator: () => ({ display: "none" }),
  };

  const handleChange = (
    val: MultiValue<Option> | SingleValue<Option>
  ) => {
    if (!val) {
      onChange([]);
      return;
    }

    // ✅ normalize to Option[]
    onChange(Array.isArray(val) ? val : [val]);
  };

  const removeItem = (item: Option) => {
    onChange(value.filter((v) => v.value !== item.value));
  };

  return (
    <div className="space-y-3">
      <Select
        isMulti={isMulti}
        options={options}
        value={isMulti ? value : value[0] ?? null}
        onChange={handleChange}
        placeholder={placeholder}
        isDisabled={isDisabled}
        // menuPortalTarget={typeof window !== "undefined" ? document.body : null}
        menuPortalTarget={menuPortalTarget ?? undefined}
        menuPosition="fixed"
        styles={customStyles}
        closeMenuOnSelect={!isMulti} // ✅ important
        hideSelectedOptions={false}
        className="rs-wrapper-w-full"
        classNamePrefix="rs"
      />

      {/* ✅ chips work for both single & multi */}
      {showSelectedOptions && value.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {value.map((item) => (
            <span
              key={item.value}
              className="flex items-center gap-2 rounded-full bg-primary-06 px-2 py-1 text-xs text-shade-08"
            >
              {item.label}
              <button
                type="button"
                onClick={() => removeItem(item)}
                className="opacity-80 hover:opacity-100"
              >
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
