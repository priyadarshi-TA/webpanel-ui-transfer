import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { PortfolioItem } from "@/interface/portfolioInterface";
import {PackageOpen} from "lucide-react"

interface PortfolioItemProps {
  data: PortfolioItem[];
  setCurrentData: (data: PortfolioItem | null) => void;
  onOpenChange: (open: boolean) => void;
  pageSize: number
  page: number 
}

export default function PortfolioTable({data, setCurrentData, onOpenChange, pageSize, page}: PortfolioItemProps ) {
  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12 text-center">#</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Symbol</TableHead>
            <TableHead>Sector</TableHead>
            <TableHead>Industry</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {data.map((p, index) => (
            <TableRow key={p.id}>
              <TableCell className="text-center text-muted-foreground">
              {(page - 1) * pageSize + index + 1}
              </TableCell>
              <TableCell className="font-medium">{p.name}</TableCell>
              <TableCell>{p.symbols.map((s) => s.symbol).join(", ")}</TableCell>
              <TableCell>{p.symbols.map((s) => s.sector).join(", ")}</TableCell>
              <TableCell>{p.symbols.map((s) => s.industry).join(", ")}</TableCell>
              <TableCell className="text-right">
                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="px-4 py-1 leading-none" 
                  onClick={() => {setCurrentData(p); onOpenChange(true)}}
                >
                  Edit
                </Button>
              </TableCell>
            </TableRow>
          ))}
          {data.length === 0 && (
            <TableRow>
              <TableCell colSpan={6} className="h-20 text-center">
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
