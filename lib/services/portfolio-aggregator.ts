import { db } from "../db";
import { portfolio } from "../db/schema";
import { eq } from "drizzle-orm";
import { getAssetPrice } from "./market-data";


export type EnrichedAsset = {
  id: number;
  symbol: string;
  quantity: number;
  averageBuyPrice: number;
  currentPrice: number;
  totalValue: number;
  profitOrLoss: number;
  percentageChange: number;
};

export async function getEnrichedPortfolio(userId:string) {
  const holdings = await db
    .select()
    .from(portfolio)
    .where(eq(portfolio.userId, userId));

  let totalPortfolioValue = 0;
  let totalInvested = 0;

  const enrichedHoldings: EnrichedAsset[] = await Promise.all(
    holdings.map(async (asset) => {
      const livePriceStr = await getAssetPrice(asset.symbol);
      const currentPrice = livePriceStr ? parseFloat(livePriceStr) : parseFloat(asset.averageBuyPrice);
      
      const qty = parseFloat(asset.quantity);
      const buyPrice = parseFloat(asset.averageBuyPrice);
      
      const totalValue = qty * currentPrice;
      const investedAmount = qty * buyPrice;
      
      const profitOrLoss = totalValue - investedAmount;
      const percentageChange = (profitOrLoss / investedAmount) * 100;

      totalPortfolioValue += totalValue;
      totalInvested += investedAmount;

      return {
        id: asset.id,
        symbol: asset.symbol,
        quantity: qty,
        averageBuyPrice: buyPrice,
        currentPrice,
        totalValue,
        profitOrLoss,
        percentageChange,
      };
    })
  );

  const totalProfitOrLoss = totalPortfolioValue - totalInvested;
  const totalPercentageChange = totalInvested > 0 ? (totalProfitOrLoss / totalInvested) * 100 : 0;

  return {
    assets: enrichedHoldings,
    summary: {
      totalValue: totalPortfolioValue,
      totalProfitOrLoss,
      totalPercentageChange,
    }
  };
}