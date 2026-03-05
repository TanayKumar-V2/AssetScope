"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { EnrichedAsset } from "@/lib/services/portfolio-aggregator";

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number }> }) => {
  if (active && payload && payload.length) {
    const formattedValue = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(payload[0].value);

    return (
      <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-3 shadow-md">
        <p className="font-medium text-zinc-50 mb-1">{payload[0].name}</p>
        <p className="text-sm text-zinc-400">Total Value: <span className="text-zinc-50">{formattedValue}</span></p>
      </div>
    );
  }
  return null;
};

const COLORS = [
  "#10b981", 
  "#3b82f6",
  "#8b5cf6", 
  "#f59e0b",
  "#ec4899",
  "#06b6d4", 
];

export function AllocationChart({ assets }: { assets: EnrichedAsset[] }) {
  const data = assets.map((asset) => ({
    name: asset.symbol,
    value: asset.totalValue,
  }));

  if (assets.length === 0) {
    return (
      <div className="flex h-full w-full items-center justify-center text-zinc-500 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        Add assets to see allocation
      </div>
    );
  }

  return (
    <div className="h-full min-h-[400px] w-full rounded-xl border border-zinc-800 bg-zinc-950 p-6 flex flex-col">
      <h3 className="text-lg font-medium text-zinc-100 mb-6">Portfolio Allocation</h3>
      <div className="flex-1 w-full h-full min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={120}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "transparent" }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}