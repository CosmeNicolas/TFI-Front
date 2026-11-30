import type { Metadata } from "next";
import { GestionPersonal } from "@/modules/personal/gestion-personal";

export const metadata: Metadata = {
  title: "Personal | Policía Tucumán",
};

export default function PaginaPersonal() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight">Personal</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Alta, edición y baja del personal de cada comisaría.
      </p>
      <div className="mt-6">
        <GestionPersonal />
      </div>
    </div>
  );
}
