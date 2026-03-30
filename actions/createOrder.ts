"use server";

import { db } from "@/db/client";
import { orders, orderLines } from "@/db/schema";
import { redirect } from "next/navigation";

type OrderLineInput = {
  moduleId: number;
  fabricId: number;
  quantity: number;
  unitPrice: number;
};

type CreateOrderInput = {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  totalPrice: number;
  depositAmount: number;
  lines: OrderLineInput[];
};

export async function createOrder(input: CreateOrderInput) {
  // Insère la commande et récupère son id
  const [order] = await db
    .insert(orders)
    .values({
      clientName: input.clientName,
      clientEmail: input.clientEmail,
      clientPhone: input.clientPhone,
      totalPrice: input.totalPrice.toFixed(2),
      depositAmount: input.depositAmount.toFixed(2),
      status: "confirmed",
    })
    .returning({ id: orders.id });

  // Insère les lignes de commande
  await db.insert(orderLines).values(
    input.lines.map((line) => ({
      orderId: order.id,
      moduleId: line.moduleId,
      fabricId: line.fabricId,
      quantity: line.quantity,
      unitPrice: line.unitPrice.toFixed(2),
    }))
  );

  // Redirige vers la page de confirmation
  redirect(`/commande/confirmation?id=${order.id}`);
}
