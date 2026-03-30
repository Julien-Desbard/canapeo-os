"use server";

import { db } from "@/db/client";
import { orders } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function markDepositPaid(orderId: number) {
  await db
    .update(orders)
    .set({ depositPaidAt: new Date() })
    .where(eq(orders.id, orderId));

  revalidatePath(`/commandes/${orderId}`);
  revalidatePath("/commandes");
}

export async function markBalancePaid(orderId: number) {
  await db
    .update(orders)
    .set({ balancePaidAt: new Date() })
    .where(eq(orders.id, orderId));

  revalidatePath(`/commandes/${orderId}`);
  revalidatePath("/commandes");
}
