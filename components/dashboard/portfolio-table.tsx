import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { EnrichedAsset } from "@/lib/services/portfolio-aggregator";

export function PortfolioTable({ assets }: { assets: EnrichedAsset[] }) {
  const formatCurrency = (val: number) => 
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(val);

  if (assets.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-zinc-500">
        No assets found. Start building your portfolio.
      </div>
    );
  }

  return (
    <div className="rounded-md border border-zinc-800 bg-zinc-950">
      <Table>
        <TableHeader className="bg-zinc-900/50">
          <TableRow className="border-zinc-800 hover:bg-transparent">
            <TableHead className="text-zinc-400">Asset</TableHead>
            <TableHead className="text-right text-zinc-400">Holdings</TableHead>
            <TableHead className="text-right text-zinc-400">Avg Buy Price</TableHead>
            <TableHead className="text-right text-zinc-400">Live Price</TableHead>
            <TableHead className="text-right text-zinc-400">Total Value</TableHead>
            <TableHead className="text-right text-zinc-400">Profit / Loss</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {assets.map((asset) => {
            const isProfit = asset.profitOrLoss >= 0;

            return (
              <TableRow key={asset.id} className="border-zinc-800 hover:bg-zinc-900/50 transition-colors">
                <TableCell className="font-medium text-zinc-50">{asset.symbol}</TableCell>
                <TableCell className="text-right text-zinc-300">{asset.quantity}</TableCell>
                <TableCell className="text-right text-zinc-300">{formatCurrency(asset.averageBuyPrice)}</TableCell>
                <TableCell className="text-right text-zinc-300">{formatCurrency(asset.currentPrice)}</TableCell>
                <TableCell className="text-right font-medium text-zinc-50">{formatCurrency(asset.totalValue)}</TableCell>
                <TableCell className="text-right">
                  <Badge 
                    variant="outline" 
                    className={isProfit 
                      ? "border-emerald-500/30 text-emerald-400 bg-emerald-500/10" 
                      : "border-red-500/30 text-red-400 bg-red-500/10"
                    }
                  >
                    {isProfit ? "+" : ""}{formatCurrency(asset.profitOrLoss)} ({Math.abs(asset.percentageChange).toFixed(2)}%)
                  </Badge>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}