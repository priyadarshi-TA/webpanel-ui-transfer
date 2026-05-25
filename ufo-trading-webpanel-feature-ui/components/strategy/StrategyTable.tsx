import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Button } from "../ui/button";
import {PackageOpen} from "lucide-react"
import { StrategyItem } from "@/rtk/types";
import { useRouter } from "next/navigation";
interface StrategyTableProps {
  data: StrategyItem[];
  pageSize: number
  page: number 
}
const StrategyTable = ({data,  pageSize, page}: StrategyTableProps) => {
  const router = useRouter();
   return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12 text-center">#</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Strategy Type</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((p, index) => {
            const strategyType = p?.strategy_params?.builder?.meta?.strategyType;
            return(
            <TableRow key={p.id}>
                <TableCell className="text-center text-muted-foreground">
                {(page - 1) * pageSize + index + 1}
                </TableCell>
              <TableCell className="font-medium">{p.name}</TableCell>
              <TableCell className="font-medium">{strategyType}</TableCell>
              <TableCell className="text-right">
                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="px-4 py-1 leading-none" 
                  onClick={() => router.push(`/strategy/update-strategy-logic/${p.id}`)}
                >
                  Edit
                </Button>
              </TableCell>
            </TableRow>
          )})}
          {data.length === 0 && (
            <TableRow>
              <TableCell colSpan={4} className="h-20 text-center">
                <div className="flex flex-col items-center justify-center gap-1 text-base opacity-50"> 
                  <PackageOpen className="size-7" />
                  No results.
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </>
  );
}

export default StrategyTable