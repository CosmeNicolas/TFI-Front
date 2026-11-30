  import type { Metadata } from "next";
  import { GestionComisarias } from "@/modules/comisarias/gestion-comisarias";

  export const metadata: Metadata = {
    title: "Comisarías | Policía Tucumán",
  };

  export default function PaginaComisarias() {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-semibold tracking-tight">Comisarías</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Alta, edición y baja de comisarías.
        </p>
        <div className="mt-6">
          <GestionComisarias />
        </div>
      </div>
    );
  }