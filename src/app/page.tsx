
  import Link from "next/link";
  import { Building2 } from "lucide-react";
  import { buttonVariants } from "@/components/ui/button";
  import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card";
  import { EstadoConexion } from "@/components/shared/estado-conexion";

  export default function PaginaInicial() {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <section className="max-w-3xl space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Policía Tucumán
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg">
            Sistema de gestión del Departamento de Comunicaciones: comisarías,
            personal, recursos y actas.
          </p>
          <EstadoConexion />
        </section>

        <section className="mt-10 grid gap-4 md:grid-cols-3" aria-label="Módulos">
          <Card>
            <CardHeader>
              <span
                aria-hidden="true"
                className="mb-2 flex size-9 items-center justify-center rounded-md bg-secondary text-primary"
              >
                <Building2 className="size-4" />
              </span>
              <CardTitle>Comisarías</CardTitle>
              <CardDescription>Alta, edición y baja de comisarías.</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/comisarias" className={buttonVariants()}>
                Ir a comisarías
              </Link>
            </CardContent>
          </Card>
        </section>
      </div>
    );
  }