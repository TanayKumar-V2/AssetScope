import { pgTable, serial,text,numeric,timestamp } from "drizzle-orm/pg-core";

export const users=pgTable("users",{
    id:serial("id").primaryKey(),
    email:text("email").notNull().unique(),
    name:text("name"),
    created_At:timestamp("created_at").defaultNow()
})

export const portfolio = pgTable("portfolio", {
  id: serial("id").primaryKey(),
  userId: serial("user_id").references(() => users.id),
  symbol: text("symbol").notNull(),
  quantity: numeric("quantity").notNull(),
  averageBuyPrice: numeric("average_buy_price").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const assetCache=pgTable("asset_cache",{
    symbol:text("symbol").primaryKey(),
    price:numeric("price").notNull(),
    lastFetched:timestamp("last_fetched").defaultNow()
})