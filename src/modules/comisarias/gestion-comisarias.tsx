
  "use client";

  import { useEffect, useState } from "react";
  import type { FormEvent } from "react";
  import { Button } from "@/components/ui/button";
  import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
  import {
    actualizarComisaria,
    crearComisaria,
    eliminarComisaria,
    listarCentrales,
    listarComisarias,
  } from "@/modules/comisarias/servicio-comisarias";
  import type { Central, Comisaria, DatosComisaria } from "@/types/comisaria";

  const FORMULARIO_VACIO = { nombre: "", direccion: "", idCentral: "" };

  const CLASE_CAMPO =
    "h-9 w-full rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

  export function GestionComisarias() {
    const [comisarias, setComisarias] = useState<Comisaria[]>([]);
    const [centrales, setCentrales] = useState<Central[]>([]);
    const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
    const [idEditando, setIdEditando] = useState<number | null>(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      async function cargar() {
        try {
          const [listaComisarias, listaCentrales] = await Promise.all([
            listarComisarias(),
            listarCentrales(),
          ]);
          setComisarias(listaComisarias);
          setCentrales(listaCentrales);
        } catch {
          setError("No se pudieron cargar las comisarías");
        } finally {
          setCargando(false);
        }
      }

      void cargar();
    }, []);

    function nombreCentral(idCentral: number): string {
      return centrales.find((c) => c.idCentral === idCentral)?.nombre ?? "—";
    }

    function empezarEdicion(comisaria: Comisaria) {
      setIdEditando(comisaria.idComisaria);
      setFormulario({
        nombre: comisaria.nombre,
        direccion: comisaria.direccion ?? "",
        idCentral: String(comisaria.idCentral),
      });
      setError(null);
    }

    function limpiarFormulario() {
      setIdEditando(null);
      setFormulario(FORMULARIO_VACIO);
      setError(null);
    }

    async function guardar(evento: FormEvent<HTMLFormElement>) {
      evento.preventDefault();

      const nombre = formulario.nombre.trim();
      if (nombre === "" || formulario.idCentral === "") {
        setError("Completá el nombre y la central");
        return;
      }

      const datos: DatosComisaria = {
        nombre,
        direccion: formulario.direccion.trim() || null,
        idCentral: Number(formulario.idCentral),
      };

      try {
        if (idEditando === null) {
          const nueva = await crearComisaria(datos);
          setComisarias((actuales) => [...actuales, nueva]);
        } else {
          const actualizada = await actualizarComisaria(idEditando, datos);
          setComisarias((actuales) =>
            actuales.map((c) => (c.idComisaria === idEditando ? actualizada : c)),
          );
        }
        limpiarFormulario();
      } catch {
        setError("No se pudo guardar la comisaría");
      }
    }

    async function eliminar(comisaria: Comisaria) {
      if (!window.confirm(`¿Eliminar "${comisaria.nombre}"?`)) {
        return;
      }

      try {
        await eliminarComisaria(comisaria.idComisaria);
        setComisarias((actuales) =>
          actuales.filter((c) => c.idComisaria !== comisaria.idComisaria),
        );
        if (idEditando === comisaria.idComisaria) {
          limpiarFormulario();
        }
      } catch {
        setError("No se pudo eliminar la comisaría");
      }
    }

    return (
      <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        <Card>
          <CardHeader>
            <CardTitle>
              {idEditando === null ? "Nueva comisaría" : "Editar comisaría"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={(e) => void guardar(e)} className="space-y-4">
              <div className="space-y-1">
                <label htmlFor="nombre" className="text-sm font-medium">
                  Nombre *
                </label>
                <input
                  id="nombre"
                  className={CLASE_CAMPO}
                  value={formulario.nombre}
                  onChange={(e) =>
                    setFormulario({ ...formulario, nombre: e.target.value })
                  }
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="direccion" className="text-sm font-medium">
                  Dirección
                </label>
                <input
                  id="direccion"
                  className={CLASE_CAMPO}
                  value={formulario.direccion}
                  onChange={(e) =>
                    setFormulario({ ...formulario, direccion: e.target.value })
                  }
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="central" className="text-sm font-medium">
                  Central *
                </label>
                <select
                  id="central"
                  className={CLASE_CAMPO}
                  value={formulario.idCentral}
                  onChange={(e) =>
                    setFormulario({ ...formulario, idCentral: e.target.value })
                  }
                >
                  <option value="">Seleccioná una central</option>
                  {centrales.map((central) => (
                    <option key={central.idCentral} value={central.idCentral}>
                      {central.nombre}
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}

              <div className="flex gap-2">
                <Button type="submit">
                  {idEditando === null ? "Agregar" : "Guardar cambios"}
                </Button>
                {idEditando !== null && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={limpiarFormulario}
                  >
                    Cancelar
                  </Button>
                )}
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Comisarías registradas</CardTitle>
          </CardHeader>
          <CardContent>
            {cargando && (
              <p className="text-sm text-muted-foreground">Cargando…</p>
            )}

            {!cargando && comisarias.length === 0 && (
              <p className="text-sm text-muted-foreground">
                No hay comisarías cargadas.
              </p>
            )}

            {!cargando && comisarias.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-muted-foreground">
                      <th className="py-2 pr-4 font-medium">Nombre</th>
                      <th className="py-2 pr-4 font-medium">Dirección</th>
                      <th className="py-2 pr-4 font-medium">Central</th>
                      <th className="py-2 text-right font-medium">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comisarias.map((comisaria) => (
                      <tr
                        key={comisaria.idComisaria}
                        className="border-b last:border-0"
                      >
                        <td className="py-2 pr-4">{comisaria.nombre}</td>
                        <td className="py-2 pr-4">
                          {comisaria.direccion ?? "—"}
                        </td>
                        <td className="py-2 pr-4">
                          {nombreCentral(comisaria.idCentral)}
                        </td>
                        <td className="py-2">
                          <div className="flex justify-end gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => empezarEdicion(comisaria)}
                            >
                              Editar
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => void eliminar(comisaria)}
                            >
                              Eliminar
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }