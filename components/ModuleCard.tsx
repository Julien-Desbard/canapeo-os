"use client";

// Carte cliquable représentant un module de canapé (assise, angle, méridienne…)
// Le vendeur ajuste la quantité avec + / −

type Module = {
  id: number;
  name: string;
  description: string | null;
  basePrice: string; // Drizzle retourne numeric en string
};

type Props = {
  module: Module;
  quantity: number; // 0 = non sélectionné
  onChange: (id: number, quantity: number) => void;
};

export function ModuleCard({ module, quantity, onChange }: Props) {
  const isSelected = quantity > 0;
  const price = parseFloat(module.basePrice);

  return (
    <div
      className={`rounded-lg border p-4 transition-colors cursor-pointer select-none ${
        isSelected
          ? "border-neutral-900 bg-neutral-50"
          : "border-neutral-200 hover:border-neutral-400"
      }`}
      onClick={() => {
        // Premier clic → sélectionne avec qty 1
        if (!isSelected) onChange(module.id, 1);
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm">{module.name}</p>
          {module.description && (
            <p className="text-xs text-neutral-500 mt-0.5 leading-snug">
              {module.description}
            </p>
          )}
          <p className="text-sm font-semibold mt-2">{price.toLocaleString("fr-FR")} €</p>
        </div>

        {/* Contrôle quantité — visible seulement si sélectionné */}
        {isSelected && (
          <div
            className="flex items-center gap-2 shrink-0"
            onClick={(e) => e.stopPropagation()} // évite de déclencher le onClick parent
          >
            <button
              className="w-7 h-7 rounded border border-neutral-300 text-sm flex items-center justify-center hover:bg-neutral-100"
              onClick={() => onChange(module.id, quantity - 1)}
            >
              −
            </button>
            <span className="text-sm w-4 text-center font-medium">{quantity}</span>
            <button
              className="w-7 h-7 rounded border border-neutral-300 text-sm flex items-center justify-center hover:bg-neutral-100"
              onClick={() => onChange(module.id, quantity + 1)}
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
