"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

// ---- Data (realistic drawdown %) ----
const startDate = new Date("2025-10-01");

const data = Array.from({ length: 240 }).map((_, i) => {
  const d = new Date(startDate);
  d.setDate(d.getDate() + i);

  return {
    date: d.toISOString().slice(0, 10),
    drawdown: -Math.random() * 8, // 0 to -8 %
  };
});

const buildXTicks = (data: { date: string }[], count = 6) => {
  if (data.length === 0) return [];

  const first = data[0].date;
  const last = data[data.length - 1].date;

  const step = (data.length - 1) / (count - 1);

  const ticks = Array.from({ length: count }, (_, i) => {
    const index = Math.round(i * step);
    return data[index]?.date;
  });

  // Force first & last (important)
  ticks[0] = first;
  ticks[ticks.length - 1] = last;

  return ticks;
};

const xTicks = buildXTicks(data, 6);


export default function DrawdownChart() {
  return (
    <Card className="rounded-2xl bg-gradient-to-b from-[#0b0824] to-[#07051a] border border-white/5 mb-6">
      <div className="text-sm font-medium text-white">
        Drawdown
      </div>

      <CardContent className="h-[360px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 8,
              right: 0,
              left: 56,   
              bottom: 24, 
            }}
          >
            {/* Gradient fill */}
            <defs>
              <linearGradient id="drawdownGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f87171" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#f87171" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="rgba(255,255,255,0.06)"
              vertical={false}
            />

            {/* X Axis — MONTHS ONLY */}
            <XAxis
              dataKey="date"
              ticks={xTicks}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9ca3af", fontSize: 12 }}
              tickFormatter={(value) =>
                new Date(value).toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                })
              }
            />

            {/* Y Axis — EXACTLY LIKE FIGMA */}
            <YAxis
              domain={[0, -8]}        
              tickCount={6}         
              width={50}            
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
              tick={{ fill: "#9ca3af", fontSize: 12 }}
              tickFormatter={(v) => `${v}`}
              label={{
                value: "Drawdown (%)",
                angle: -90,
                position: "insideLeft",
                fill: "#9ca3af",
                fontSize: 12,
                offset: -10,
              }}
            />

            <Area
              type="linear"
              dataKey="drawdown"
              stroke="#f87171"
              strokeWidth={1.2}
              fill="url(#drawdownGradient)"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
