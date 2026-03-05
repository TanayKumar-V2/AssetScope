"use server";

import { db } from "@/lib/db";
import { portfolio } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";


export async function addAsset(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "Unauthorized. Please log in." };
  }
  const symbol = formData.get("symbol") as string;
  const quantity = parseFloat(formData.get("quantity") as string);
  const averageBuyPrice = parseFloat(formData.get("averageBuyPrice") as string);

  if (!symbol || isNaN(quantity) || isNaN(averageBuyPrice)) {
    return { error: "Invalid input data" };
  }

  try {
    await db.insert(portfolio).values({
      userId: session.user.id,
      symbol: symbol.toUpperCase(),
      quantity: quantity.toString(),
      averageBuyPrice: averageBuyPrice.toString(),
    });

    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    console.error("Failed to add asset:", error);
    return { error: "Database error" };
  }
}

export async function deleteAsset(id: number) {
  try {
    await db.delete(portfolio).where(eq(portfolio.id, id));
    revalidatePath("/dashboard");
    return { success: true };
  } catch (error) {
    console.error("Failed to delete asset:", error);
    return { error: "Database error" };
  }
}
