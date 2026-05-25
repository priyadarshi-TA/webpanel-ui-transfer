import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const trades = [
  {
    symbol: "AAPL",
    entry: "2024-10-29",
    exit: "2024-11-29",
    qty: 100,
    pnl: "$325",
    direction: "Long",
    status: "Closed",
  },
];

export default function TradesTable() {
  return (
    <>
        <h3 className="text-card-foreground text-base mb-6">Trades</h3>
        <Table className="mb-6">
          <TableHeader>
            <TableRow>
              <TableHead>Symbol</TableHead>
              <TableHead>Entry</TableHead>
              <TableHead>Exit</TableHead>
              <TableHead>Qty</TableHead>
              <TableHead>P&L</TableHead>
              <TableHead>Direction</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {trades.map((t, i) => (
              <TableRow key={i}>
                <TableCell>{t.symbol}</TableCell>
                <TableCell>{t.entry}</TableCell>
                <TableCell>{t.exit}</TableCell>
                <TableCell>{t.qty}</TableCell>
                <TableCell className="text-green-400">
                  {t.pnl}
                </TableCell>
                <TableCell>{t.direction}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{t.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
    </>
  );
}