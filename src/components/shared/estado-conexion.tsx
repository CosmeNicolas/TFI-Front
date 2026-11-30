"use client";

  import { useEffect, useState } from "react";
  import { ErrorApi, solicitarJson } from "@/lib/api/cliente-http";
  import type { RespuestaSalud } from "@/types/salud";

  export function EstadoConexion() {
    const [datos, setDatos] = useState<RespuestaSalud | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
      const controlador = new AbortController();

      async function comprobar() {
        try {
          const respuesta = await solicitarJson<RespuestaSalud>("/health", {
            senal: controlador.signal,
          });
          setDatos(respuesta);
        } catch (e) {
          if (controlador.signal.aborted) return;
          setError(e instanceof ErrorApi ? e.message : "Error inesperado");
        } finally {
          if (!controlador.signal.aborted) setCargando(false);
        }
      }

      void comprobar();

      return () => controlador.abort();
    }, []);

    if (cargando) {
      return (
        <p className="text-sm text-muted-foreground">
          Comprobando conexión con el backend…
        </p>
      );
    }

    if (error) {
      return (
        <p role="alert" className="text-sm text-destructive">
          ❌  {error}
        </p>
      );
    }

    if (!datos) {
      return null;
    }

    return (
      <p className="text-sm">
        ✅  Backend conectado. Respondió a las{" "}
        {new Date(datos.marcaDeTiempo).toLocaleTimeString("es-AR")}
      </p>
    );
  }