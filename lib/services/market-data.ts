import { db } from "../db";
import { assetCache } from "../db/schema";
import { eq } from "drizzle-orm";

const CACHE_LIFETIME_MS = 10 * 60 * 1000;

export async function getAssetPrice(symbol: string): Promise<string | null> {
  const normalizedSymbol = symbol.toUpperCase();
  try {
    const [cachedAsset] = await db
      .select()
      .from(assetCache)
      .where(eq(assetCache.symbol, normalizedSymbol));

    const now = new Date();

    if (cachedAsset && cachedAsset.lastFetched) {
      const timeSinceLastFetch =
        now.getTime() - cachedAsset.lastFetched.getTime();

      if (timeSinceLastFetch < CACHE_LIFETIME_MS) {
        console.log(`[CACHE HIT] ${normalizedSymbol}: $${cachedAsset.price}`);
        return cachedAsset.price;
      }
    }
    console.log(`[CACHE MISS] Fetching ${normalizedSymbol} from API...`);
    const apiKey = process.env.ALPHA_VANTAGE_KEY;

    const response = await fetch(
      `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${normalizedSymbol}&apikey=${apiKey}`,
    );
    const data = await response.json();
    const currentPrice = data["Global Quote"]?.["05. price"];

    if (!currentPrice) {
      console.warn(`API Limit hit or invalid symbol for ${normalizedSymbol}`);
      return cachedAsset ? cachedAsset.price : null;
    }
      await db
        .insert(assetCache)
        .values({
          symbol: normalizedSymbol,
          price: currentPrice,
          lastFetched: now,
        })
        .onConflictDoUpdate({
          target: assetCache.symbol,
          set: {
            price: currentPrice,
            lastFetched: now,
          },
        });

      return currentPrice;
  } catch (error) {
    console.error("Error fetching market data:", error);
    return null;
  }
}
