import { db } from "@/db/client";
import { modules, fabrics } from "@/db/schema";
import { ConfigurateurClient } from "./ConfigurateurClient";

// Server component : récupère les données et les passe au client
export default async function ConfigurateurPage() {
  const [allModules, allFabrics] = await Promise.all([
    db.select().from(modules),
    db.select().from(fabrics),
  ]);

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 pb-32">
      <h1 className="text-xl font-semibold mb-1">Configurateur</h1>
      <p className="text-sm text-neutral-500 mb-8">
        Composez le canapé avec le client, puis passez commande.
      </p>

      <ConfigurateurClient modules={allModules} fabrics={allFabrics} />
    </div>
  );
}
