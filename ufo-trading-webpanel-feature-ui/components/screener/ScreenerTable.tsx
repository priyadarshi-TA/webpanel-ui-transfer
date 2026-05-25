"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScreenerAsset } from "@/interface/screenerInterface";
import { PackageOpen } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Checkbox } from "../ui/checkbox";

interface ScreenerTableItem {
  data: ScreenerAsset[];
  onSelectionChange?: (selected: ScreenerAsset[]) => void;
  pageSize: number;
  page: number;
}

export default function ScreenerTable({
  data,
  onSelectionChange,
  pageSize,
  page,
}: ScreenerTableItem) {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  // 🔒 store last emitted selection
  const lastEmittedRef = useRef<string>("");

  useEffect(() => {
    if (!onSelectionChange) return;

    const selectedRows = data.filter(row =>
      selected.has(row.symbol)
    );

    // 🔑 compare by stable signature
    const signature = selectedRows
      .map(r => r.symbol)
      .sort()
      .join(",");

    if (lastEmittedRef.current === signature) return;

    lastEmittedRef.current = signature;
    onSelectionChange(selectedRows);
  }, [selected, data, onSelectionChange]);

  const toggleAll = (checked: boolean) => {
    setSelected(
      checked ? new Set(data.map(r => r.symbol)) : new Set()
    );
  };

  const toggleRow = (symbol: string, checked: boolean) => {
    setSelected(prev => {
      const next = new Set(prev);
      checked ? next.add(symbol) : next.delete(symbol);
      return next;
    });
  };

  const allSelected = data.length > 0 && selected.size === data.length;
  const someSelected = selected.size > 0 && selected.size < data.length;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12 text-center">#</TableHead>
          <TableHead className="w-12">
            <Checkbox
              checked={
                allSelected
                  ? true
                  : someSelected
                  ? "indeterminate"
                  : false
              }
              onCheckedChange={v => toggleAll(v === true)}
            />
          </TableHead>
          <TableHead>Symbol</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Market Cap</TableHead>
          <TableHead>Beta</TableHead>
          <TableHead>Volume</TableHead>
          <TableHead>Sector</TableHead>
          <TableHead>Industry</TableHead>
          <TableHead>Exchange</TableHead>
          <TableHead>Country</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {data.map((row, index) => (
          <TableRow key={row.symbol}>
            <TableCell className="text-center text-muted-foreground">
              {(page - 1) * pageSize + index + 1}
            </TableCell>
            <TableCell>
              <Checkbox
                checked={selected.has(row.symbol)}
                onCheckedChange={v =>
                  toggleRow(row.symbol, Boolean(v))
                }
              />
            </TableCell>
            <TableCell className="font-medium">{row.symbol}</TableCell>
            <TableCell>{row.price}</TableCell>
            <TableCell>{row.market_cap}</TableCell>
            <TableCell>{row.beta}</TableCell>
            <TableCell>{row.volume}</TableCell>
            <TableCell>{row.sector}</TableCell>
            <TableCell>{row.industry}</TableCell>
            <TableCell>{row.exchange}</TableCell>
            <TableCell>{row.country}</TableCell>
          </TableRow>
        ))}

        {data.length === 0 && (
          <TableRow>
            <TableCell colSpan={11} className="h-20 text-center">
              <div className="flex flex-col items-center gap-1 opacity-50">
                <PackageOpen className="size-7" />
                No results.
              </div>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}