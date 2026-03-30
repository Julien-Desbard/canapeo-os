"use client";

// Swatch de tissu : rond coloré + nom + surcoût
// Cliquable, un seul tissu sélectionnable à la fois

type Fabric = {
  id: number;
  name: string;
  material: string | null;
  colorHex: string | null;
  priceModifier: string;
};

type Props = {
  fabric: Fabric;
  isSelected: boolean;
  onSelect: (id: number) => void;
};

export function FabricSwatch({ fabric, isSelected, onSelect }: Props) {
  const modifier = parseFloat(fabric.priceModifier);

  return (
    <button
      onClick={() => onSelect(fabric.id)}
      className={`flex items-center gap-3 w-full rounded-lg border px-3 py-2.5 text-left transition-colors ${
        isSelected
          ? "border-neutral-900 bg-neutral-50"
          : "border-neutral-200 hover:border-neutral-400"
      }`}
    >
      {/* Rond coloré */}
      <span
        className="w-6 h-6 rounded-full shrink-0 border border-neutral-200"
        style={{ backgroundColor: fabric.colorHex ?? "#ccc" }}
      />

      <span className="flex-1 min-w-0">
        <span className="block text-sm font-medium">{fabric.name}</span>
        {fabric.material && (
          <span className="block text-xs text-neutral-500">{fabric.material}</span>
        )}
      </span>

      {/* Surcoût */}
      <span className="text-xs text-neutral-500 shrink-0">
        {modifier > 0 ? `+${modifier.toLocaleString("fr-FR")} €` : "Inclus"}
      </span>
    </button>
  );
}
