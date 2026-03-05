import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDownRight, ArrowUpRight, DollarSign } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number;
  percentageChange?: number;
  isCurrency?: boolean;
}

export function StatsCard({ title, value, percentageChange, isCurrency = true }: StatsCardProps) {
  // Format the number safely
  const formattedValue = new Intl.NumberFormat("en-US", {
    style: isCurrency ? "currency" : "decimal",
    currency: "USD",
  }).format(value || 0);

  const isPositive = percentageChange !== undefined && percentageChange >= 0;

  return (
    <Card className="bg-zinc-950 border-zinc-800">
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-sm font-medium text-zinc-400">
          {title}
        </CardTitle>
        {/* The Dollar icon sits on the right, not a duplicate title! */}
        <DollarSign className="w-4 h-4 text-zinc-500" />
      </CardHeader>
      
      <CardContent>
        {/* This is the big number that was missing! */}
        <div className="text-2xl font-bold text-zinc-50">{formattedValue}</div>
        
        {/* The percentage indicator */}
        {percentageChange !== undefined && (
          <p className={`flex items-center text-xs mt-1 ${isPositive ? "text-emerald-500" : "text-red-500"}`}>
            {isPositive ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
            {Math.abs(percentageChange).toFixed(2)}%
          </p>
        )}
      </CardContent>
    </Card>
  );
}