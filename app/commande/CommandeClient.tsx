"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { createOrder } from "@/actions/createOrder";

// Structure de la config passée depuis le configurateur
type ConfigLine = {
  id: number;
  name: string;
  qty: number;
  unitPrice: number;
};

type Config = {
  modules: ConfigLine[];
  fabricId: number;
  fabricName: string;
  total: number;
};

export function CommandeClient() {
  const params = useSearchParams();
  const rawConfig = params.get("config");

  // Si pas de config dans l'URL, affiche un message d'erreur
  if (!rawConfig) {
    return (
      <div className="max-w-xl mx-auto px-6 py-16 text-center">
        <p className="text-neutral-500 text-sm">
          Aucune configuration trouvée.{" "}
          <a href="/configurateur" className="underline">
            Retour au configurateur
          </a>
        </p>
      </div>
    );
  }

  const config: Config = JSON.parse(decodeURIComponent(rawConfig));

  return <CommandeForm config={config} />;
}

// Composant séparé pour pouvoir utiliser useState sans pb de hooks conditionnels
function CommandeForm({ config }: { config: Config }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  // Acompte suggéré à 30% du total
  const [deposit, setDeposit] = useState(
    Math.round(config.total * 0.3).toString()
  );
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setPending(true);

    await createOrder({
      clientName: name.trim(),
      clientEmail: email.trim(),
      clientPhone: phone.trim(),
      totalPrice: config.total,
      depositAmount: parseFloat(deposit) || 0,
      lines: config.modules.map((m) => ({
        moduleId: m.id,
        fabricId: config.fabricId,
        quantity: m.qty,
        unitPrice: m.unitPrice,
      })),
    });
    // createOrder redirige, pas besoin de gérer le retour
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <a
        href="/configurateur"
        className="text-xs text-neutral-400 hover:text-neutral-700 mb-6 inline-block"
      >
        ← Modifier la configuration
      </a>

      <h1 className="text-xl font-semibold mb-6">Finaliser la commande</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Récap commande (lecture seule) */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-400 mb-3">
            Récapitulatif
          </h2>
          <div className="rounded-lg border border-neutral-200 p-4 space-y-2">
            {config.modules.map((m) => (
              <div key={m.id} className="flex justify-between text-sm">
                <span className="text-neutral-700">
                  {m.qty}× {m.name}
                </span>
                <span className="font-medium">
                  {(m.unitPrice * m.qty).toLocaleString("fr-FR")} €
                </span>
              </div>
            ))}

            <div className="border-t border-neutral-100 pt-2 text-xs text-neutral-500">
              Tissu : {config.fabricName}
            </div>

            <div className="border-t border-neutral-200 pt-2 flex justify-between font-semibold">
              <span>Total TTC</span>
              <span>{config.total.toLocaleString("fr-FR")} €</span>
            </div>
          </div>
        </div>

        {/* Formulaire client */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-400 mb-3">
            Client
          </h2>

          <div className="space-y-1">
            <label className="text-xs text-neutral-500">Nom complet *</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:outline-none focus:border-neutral-500"
              placeholder="Jean Dupont"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-neutral-500">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:outline-none focus:border-neutral-500"
              placeholder="jean@exemple.fr"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-neutral-500">Téléphone</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:outline-none focus:border-neutral-500"
              placeholder="06 00 00 00 00"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-neutral-500">
              Acompte (€){" "}
              <span className="text-neutral-400">
                — suggestion : 30% = {Math.round(config.total * 0.3).toLocaleString("fr-FR")} €
              </span>
            </label>
            <input
              type="number"
              min={0}
              max={config.total}
              value={deposit}
              onChange={(e) => setDeposit(e.target.value)}
              className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:outline-none focus:border-neutral-500"
            />
          </div>

          <button
            type="submit"
            disabled={pending}
            className="w-full mt-2 rounded-lg bg-neutral-900 text-white text-sm px-5 py-2.5 font-medium disabled:opacity-40 hover:bg-neutral-700 transition-colors"
          >
            {pending ? "Enregistrement…" : "Confirmer la commande"}
          </button>
        </form>
      </div>
    </div>
  );
}
