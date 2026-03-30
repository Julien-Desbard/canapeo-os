"use client";

import { useState } from "react";
import { ModuleCard } from "@/components/ModuleCard";
import { FabricSwatch } from "@/components/FabricSwatch";
import { OrderRecap } from "@/components/OrderRecap";

type Module = {
  id: number;
  name: string;
  description: string | null;
  basePrice: string;
  costPrice: string | null; // prix de revient interne — boîte noire
};

type Fabric = {
  id: number;
  name: string;
  material: string | null;
  colorHex: string | null;
  priceModifier: string;
};

type Props = {
  modules: Module[];
  fabrics: Fabric[];
};

export function ConfigurateurClient({ modules, fabrics }: Props) {
  // Map moduleId → quantity (0 ou absent = non sélectionné)
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [selectedFabricId, setSelectedFabricId] = useState<number | null>(null);

  const selectedFabric = fabrics.find((f) => f.id === selectedFabricId) ?? null;
  const fabricModifier = selectedFabric ? parseFloat(selectedFabric.priceModifier) : 0;

  // Modules avec quantity > 0
  const selectedModules = modules
    .filter((m) => (quantities[m.id] ?? 0) > 0)
    .map((m) => ({ module: m, quantity: quantities[m.id] }));

  // Total vente = somme de (basePrice + fabricModifier) * quantity
  const total = selectedModules.reduce((acc, { module, quantity }) => {
    return acc + (parseFloat(module.basePrice) + fabricModifier) * quantity;
  }, 0);

  // Total coût = somme de costPrice * quantity (pour le calcul de marge)
  const totalCost = selectedModules.reduce((acc, { module, quantity }) => {
    return acc + (module.costPrice ? parseFloat(module.costPrice) : 0) * quantity;
  }, 0);

  function handleQuantityChange(moduleId: number, qty: number) {
    setQuantities((prev) => {
      if (qty <= 0) {
        // Retire le module si qty tombe à 0
        const next = { ...prev };
        delete next[moduleId];
        return next;
      }
      return { ...prev, [moduleId]: qty };
    });
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Colonne gauche — Modules */}
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-400 mb-3">
            Modules
          </h2>
          <div className="flex flex-col gap-3">
            {modules.map((m) => (
              <ModuleCard
                key={m.id}
                module={m}
                quantity={quantities[m.id] ?? 0}
                onChange={handleQuantityChange}
              />
            ))}
          </div>
        </section>

        {/* Colonne droite — Tissus */}
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-400 mb-3">
            Tissu
          </h2>
          <div className="flex flex-col gap-2">
            {fabrics.map((f) => (
              <FabricSwatch
                key={f.id}
                fabric={f}
                isSelected={f.id === selectedFabricId}
                onSelect={setSelectedFabricId}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Barre récap sticky */}
      <OrderRecap
        selectedModules={selectedModules}
        selectedFabric={selectedFabric}
        total={total}
        totalCost={totalCost}
      />
    </>
  );
}
