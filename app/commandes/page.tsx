import { db } from "@/db/client";
import { orders } from "@/db/schema";
import { desc } from "drizzle-orm";
import Link from "next/link";

export default async function CommandesPage() {
  const allOrders = await db
    .select()
    .from(orders)
    .orderBy(desc(orders.createdAt));

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold">Commandes</h1>
          <p className="text-sm text-neutral-500 mt-0.5">{allOrders.length} commande(s)</p>
        </div>
        <Link
          href="/configurateur"
          className="rounded-lg bg-neutral-900 text-white text-sm px-4 py-2 font-medium hover:bg-neutral-700 transition-colors"
        >
          Nouvelle commande
        </Link>
      </div>

      {allOrders.length === 0 ? (
        <p className="text-sm text-neutral-400 py-12 text-center">Aucune commande pour l'instant.</p>
      ) : (
        <div className="rounded-lg border border-neutral-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-neutral-50 border-b border-neutral-200">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-neutral-500">N°</th>
                <th className="text-left px-4 py-3 font-medium text-neutral-500">Client</th>
                <th className="text-left px-4 py-3 font-medium text-neutral-500">Date</th>
                <th className="text-right px-4 py-3 font-medium text-neutral-500">Total</th>
                <th className="text-right px-4 py-3 font-medium text-neutral-500">Acompte</th>
                <th className="text-right px-4 py-3 font-medium text-neutral-500">Reste</th>
                <th className="text-center px-4 py-3 font-medium text-neutral-500">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {allOrders.map((order) => {
                const total = parseFloat(order.totalPrice);
                const deposit = parseFloat(order.depositAmount);
                const remaining = total - deposit;
                const isSolde = order.balancePaidAt !== null;

                return (
                  <tr key={order.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-4 py-3">
                      <Link href={`/commandes/${order.id}`} className="font-medium hover:underline">
                        #{String(order.id).padStart(4, "0")}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-neutral-700">{order.clientName}</td>
                    <td className="px-4 py-3 text-neutral-500">
                      {new Date(order.createdAt).toLocaleDateString("fr-FR")}
                    </td>
                    <td className="px-4 py-3 text-right font-medium">
                      {total.toLocaleString("fr-FR")} €
                    </td>
                    <td className="px-4 py-3 text-right text-neutral-500">
                      {deposit.toLocaleString("fr-FR")} €
                    </td>
                    <td className="px-4 py-3 text-right text-neutral-500">
                      {remaining.toLocaleString("fr-FR")} €
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`inline-block text-xs font-medium px-2 py-0.5 rounded-full ${
                          isSolde
                            ? "bg-green-50 text-green-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {isSolde ? "Soldée" : "En attente"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
