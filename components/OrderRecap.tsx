"use client";

import { useRouter } from "next/navigation";
import { MarginBadge } from "./MarginBadge";

// Barre récap sticky en bas de page
// Affiche les modules sélectionnés, le tissu, le total, et la marge estimée (vendeur uniquement)

type Module = { id: number; name: string; basePrice: string };
type Fabric = { id: number; name: string; priceModifier: string };
type SelectedModule = { module: Module; quantity: number };

type Props = {
  selectedModules: SelectedModule[];
  selectedFabric: Fabric | null;
  total: number;
  totalCost: number; // coût de revient total pour le calcul de marge
};

export function OrderRecap({ selectedModules, selectedFabric, total, totalCost }: Props) {
  const router = useRouter();

  const hasModules = selectedModules.length > 0;
  const canOrder = hasModules && selectedFabric !== null;

  function handleOrder() {
    // costPrice n'est PAS inclus dans le config transmis — reste côté vendeur uniquement
    const config = {
      modules: selectedModules.map((s) => ({
        id: s.module.id,
        name: s.module.name,
        qty: s.quantity,
        unitPrice: parseFloat(s.module.basePrice) + parseFloat(selectedFabric!.priceModifier),
      })),
      fabricId: selectedFabric!.id,
      fabricName: selectedFabric!.name,
      total,
    };
    router.push(`/commande?config=${encodeURIComponent(JSON.stringify(config))}`);
  }

  if (!hasModules && !selectedFabric) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 px-6 py-4">
      <div className="max-w-4xl mx-auto flex items-center gap-6">
        {/* Résumé modules + tissu + marge */}
        <div className="flex-1 min-w-0">
          {hasModules ? (
            <p className="text-sm text-neutral-700 truncate">
              {selectedModules.map((s) => `${s.quantity}× ${s.module.name}`).join(", ")}
            </p>
          ) : (
            <p className="text-sm text-neutral-400">Aucun module sélectionné</p>
          )}

          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
            {selectedFabric ? (
              <p className="text-xs text-neutral-500">Tissu : {selectedFabric.name}</p>
            ) : (
              <p className="text-xs text-neutral-400">Tissu non choisi</p>
            )}

            {/* Marge estimée — visible vendeur uniquement, jamais transmise au client */}
            {hasModules && totalCost > 0 && (
              <MarginBadge totalSellPrice={total} totalCostPrice={totalCost} />
            )}
          </div>
        </div>

        {/* Total + bouton */}
        <div className="flex items-center gap-4 shrink-0">
          <p className="text-lg font-semibold">{total.toLocaleString("fr-FR")} €</p>
          <button
            onClick={handleOrder}
            disabled={!canOrder}
            className="rounded-lg bg-neutral-900 text-white text-sm px-5 py-2.5 font-medium disabled:opacity-40 hover:bg-neutral-700 transition-colors"
          >
            Passer la commande
          </button>
        </div>
      </div>
    </div>
  );
}
