// Affichage discret de la marge estimée — visible vendeur uniquement
// Jamais rendu dans le tunnel /commande ni la confirmation

type Props = {
  totalSellPrice: number;  // prix de vente total (toutes lignes)
  totalCostPrice: number;  // coût de revient total estimé
};

export function MarginBadge({ totalSellPrice, totalCostPrice }: Props) {
  if (totalSellPrice <= 0 || totalCostPrice <= 0) return null;

  const marginAmount = totalSellPrice - totalCostPrice;
  const marginPct = Math.round((marginAmount / totalSellPrice) * 100);

  return (
    <span className="text-xs text-neutral-400 bg-neutral-100 px-2.5 py-1 rounded-full">
      Marge estimée : {marginPct}% — {marginAmount.toLocaleString("fr-FR")} €
    </span>
  );
}
