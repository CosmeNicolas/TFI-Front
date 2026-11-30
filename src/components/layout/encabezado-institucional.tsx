  import Link from "next/link";
  import { ShieldCheck } from "lucide-react";

  const ENLACES = [
    { href: "/", texto: "Inicio" },
    { href: "/comisarias", texto: "Comisarías" },
  ] as const;

  export function EncabezadoInstitucional() {
    return (
      <header className="border-b bg-card">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"
            >
              <ShieldCheck className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium tracking-wide text-primary">
                Policía Tucumán
              </p>
              <p className="truncate text-sm text-muted-foreground">
                Departamento de Comunicaciones
              </p>
            </div>
          </Link>
          <nav aria-label="Navegación principal" className="flex gap-1">
            {ENLACES.map((enlace) => (
              <Link
                key={enlace.href}
                href={enlace.href}
                className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
              >
                {enlace.texto}
              </Link>
            ))}
          </nav>
        </div>
      </header>
    );
  }