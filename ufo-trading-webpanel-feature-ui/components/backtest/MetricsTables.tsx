import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableRow,
  TableCell,
	TableHead,
	TableHeader,
} from "@/components/ui/table";

const portfolioMetrics = [
  [0, "Initial Capital", "$100,000"],
  [1, "Final Capital", "$101,255"],
  [2, "Total P&L", "$1,255"],
  [3, "Total Return", "1.26%"],
  [4, "Sharpe Ratio", "1.80"],
  [5, "Max Drawdown", "5.20%"],
];

const tradeStats = [
  [0, "Total Trades", "3"],
  [1, "Winning Trades", "2"],
  [2, "Losing Trades", "1"],
  [3, "Win Rate", "66.7%"],
  [4, "Profit Factor", "8.00"],
  [5, "Avg Holding", "4.2 days"],
];

export default function MetricsTable({
  variant = "portfolio",
}: {
  variant?: "portfolio" | "trades";
}) {
  const title =
    variant === "portfolio" ? "Portfolio Metrics" : "Trade Statistics";

  const data =
    variant === "portfolio" ? portfolioMetrics : tradeStats;

  return (
    <Card className="md:p-0 rounded-2xl h-full flex flex-col bg-b-surface2">
      <CardHeader>
        <CardTitle className="text-base px-8 pt-8">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <Table className="border">
          <TableHeader>
            <TableRow>
              <TableHead className="bg-t-purple text-white"></TableHead>
              <TableHead className="bg-t-purple text-white">Metric</TableHead>
              <TableHead className="!text-end bg-t-purple text-white">Value</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map(([index, label, value]) => (
              <TableRow key={label} className="border-border">
                <TableCell className="py-3">
                  {index}
                </TableCell>
                <TableCell className="py-3">
                  {label}
                </TableCell>
                <TableCell className="text-right font-medium text-white py-3">
                  {value}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
				</Table>
      </CardContent>
    </Card>
  );
}