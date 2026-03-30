"use client";

import { useState } from "react";
import { markDepositPaid, markBalancePaid } from "@/actions/markPayments";

type Props = {
  orderId: number;
  type: "deposit" | "balance";
};

export function PaymentActions({ orderId, type }: Props) {
  const [pending, setPending] = useState(false);

  const label = type === "deposit" ? "Marquer l'acompte reçu" : "Marquer le solde reçu";
  const action = type === "deposit" ? markDepositPaid : markBalancePaid;

  async function handleClick() {
    setPending(true);
    await action(orderId);
    // revalidatePath côté server rafraîchit la page automatiquement
  }

  return (
    <button
      onClick={handleClick}
      disabled={pending}
      className="text-xs border border-neutral-300 rounded-lg px-3 py-1.5 hover:bg-neutral-50 transition-colors disabled:opacity-40"
    >
      {pending ? "…" : label}
    </button>
  );
}
