import { Suspense } from "react";
import { CommandeClient } from "./CommandeClient";

// Suspense requis car CommandeClient utilise useSearchParams()
export default function CommandePage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-neutral-400">Chargement…</div>}>
      <CommandeClient />
    </Suspense>
  );
}
