import { Card, CardContent } from "@/components/ui/card";
import {
  TrendingUp,
  TrendingDown,
  Percent,
  Repeat,
  Activity,
  LineChart,
} from "lucide-react";

const stats = [
  {
    label: "Net Profit",
    value: "$12,560",
    icon: TrendingUp,
    iconBg: "bg-emerald-500/15 text-emerald-400",
  },
  {
    label: "Win Rate",
    value: "57%",
    icon: Percent,
    iconBg: "bg-blue-500/15 text-blue-400",
  },
  {
    label: "Total Trades",
    value: "87",
    icon: Repeat,
    iconBg: "bg-purple-500/15 text-purple-400",
  },
  {
    label: "Max Drawdown",
    value: "-12%",
    icon: TrendingDown,
    iconBg: "bg-red-500/15 text-red-400",
  },
  {
    label: "Sharpe",
    value: "1.43",
    icon: Activity,
    iconBg: "bg-yellow-500/15 text-yellow-400",
  },
  {
    label: "CAGR",
    value: "18%",
    icon: LineChart,
    iconBg: "bg-orange-500/15 text-orange-400",
  },
];

export default function StatsCards() {
  return (
	<div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-4">
		{stats.map((item) => {
			const Icon = item.icon;

			return (
				<Card
					key={item.label}
					className="rounded-2xl bg-gradient-to-b from-[#14103a] to-[#0b0824] 
             border border-white/5 h-full"
				>
					<CardContent className="">
						<div
							className={`w-9 h-9 mb-6 rounded-lg flex items-center justify-center ${item.iconBg}`}
						>
							<Icon className="w-5 h-5" />
						</div>

						<p className="text-xs text-muted-foreground mb-2">
							{item.label}
						</p>
						<p className="text-2xl font-semibold text-white">
							{item.value}
						</p>
					</CardContent>
				</Card>

			);
		})}
	</div>
  );
}