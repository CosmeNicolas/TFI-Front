"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { listarComisarias } from "@/modules/comisarias/servicio-comisarias";
import {
  actualizarPersonal,
  crearPersonal,
  eliminarPersonal,
  listarPersonal,
} from "@/modules/personal/servicio-personal";
import {
  type FormularioPersonal,
  validarPersonal,
} from "@/modules/personal/validar-personal";
import type { Comisaria } from "@/types/comisaria";
import {
  ESTADOS_PERSONAL,
  type EstadoPersonal,
  type Personal,
} from "@/types/personal";

const FORMULARIO_VACIO: FormularioPersonal = {
  nombre: "",
  apellido: "",
  grado: "",
  legajoPersonal: "",
  estadoPersonal: "",
  detalleEstado: "",
  idComisaria: "",
};

const CLASE_CAMPO =
  "h-9 w-full rounded-md border bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function GestionPersonal() {
  const [personal, setPersonal] = useState<Personal[]>([]);
  const [comisarias, setComisarias] = useState<Comisaria[]>([]);
  const [formulario, setFormulario] =
    useState<FormularioPersonal>(FORMULARIO_VACIO);
  const [idEditando, setIdEditando] = useState<number | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function cargar() {
      try {
        const [listaPersonal, listaComisarias] = await Promise.all([
          listarPersonal(),
          listarComisarias(),
        ]);
        setPersonal(listaPersonal);
        setComisarias(listaComisarias);
      } catch {
        setError("No se pudo cargar el personal");
      } finally {
        setCargando(false);
      }
    }

    void cargar();
  }, []);

  function nombreComisaria(idComisaria: number): string {
    return comisarias.find((c) => c.idComisaria === idComisaria)?.nombre ?? "—";
  }

  function empezarEdicion(persona: Personal) {
    setIdEditando(persona.idPersonal);
    setFormulario({
      nombre: persona.nombre,
      apellido: persona.apellido,
      grado: persona.grado ?? "",
      legajoPersonal: persona.legajoPersonal ?? "",
      estadoPersonal: persona.estadoPersonal,
      detalleEstado: persona.detalleEstado ?? "",
      idComisaria: String(persona.idComisaria),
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

    const resultado = validarPersonal(formulario);
    if (!resultado.ok) {
      setError(resultado.error);
      return;
    }

    try {
      if (idEditando === null) {
        const nuevo = await crearPersonal(resultado.datos);
        setPersonal((actuales) => [...actuales, nuevo]);
      } else {
        const actualizado = await actualizarPersonal(
          idEditando,
          resultado.datos,
        );
        setPersonal((actuales) =>
          actuales.map((p) => (p.idPersonal === idEditando ? actualizado : p)),
        );
      }
      limpiarFormulario();
    } catch {
      setError("No se pudo guardar el personal");
    }
  }

  async function eliminar(persona: Personal) {
    if (
      !window.confirm(`¿Eliminar a ${persona.apellido}, ${persona.nombre}?`)
    ) {
      return;
    }

    try {
      await eliminarPersonal(persona.idPersonal);
      setPersonal((actuales) =>
        actuales.filter((p) => p.idPersonal !== persona.idPersonal),
      );
      if (idEditando === persona.idPersonal) {
        limpiarFormulario();
      }
    } catch {
      setError("No se pudo eliminar el personal");
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
      <Card>
        <CardHeader>
          <CardTitle>
            {idEditando === null ? "Nuevo personal" : "Editar personal"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => void guardar(e)} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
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
                <label htmlFor="apellido" className="text-sm font-medium">
                  Apellido *
                </label>
                <input
                  id="apellido"
                  className={CLASE_CAMPO}
                  value={formulario.apellido}
                  onChange={(e) =>
                    setFormulario({ ...formulario, apellido: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="grado" className="text-sm font-medium">
                  Grado
                </label>
                <input
                  id="grado"
                  className={CLASE_CAMPO}
                  value={formulario.grado}
                  onChange={(e) =>
                    setFormulario({ ...formulario, grado: e.target.value })
                  }
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="legajo" className="text-sm font-medium">
                  Legajo
                </label>
                <input
                  id="legajo"
                  className={CLASE_CAMPO}
                  value={formulario.legajoPersonal}
                  onChange={(e) =>
                    setFormulario({
                      ...formulario,
                      legajoPersonal: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="comisaria" className="text-sm font-medium">
                Comisaría *
              </label>
              <select
                id="comisaria"
                className={CLASE_CAMPO}
                value={formulario.idComisaria}
                onChange={(e) =>
                  setFormulario({ ...formulario, idComisaria: e.target.value })
                }
              >
                <option value="">Seleccioná una comisaría</option>
                {comisarias.map((comisaria) => (
                  <option
                    key={comisaria.idComisaria}
                    value={comisaria.idComisaria}
                  >
                    {comisaria.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="estado" className="text-sm font-medium">
                Estado *
              </label>
              <select
                id="estado"
                className={CLASE_CAMPO}
                value={formulario.estadoPersonal}
                onChange={(e) => {
                  const estado = e.target.value as EstadoPersonal | "";
                  setFormulario({
                    ...formulario,
                    estadoPersonal: estado,
                    detalleEstado:
                      estado === "Otro" ? formulario.detalleEstado : "",
                  });
                }}
              >
                <option value="">Seleccioná un estado</option>
                {ESTADOS_PERSONAL.map((estado) => (
                  <option key={estado} value={estado}>
                    {estado}
                  </option>
                ))}
              </select>
            </div>

            {formulario.estadoPersonal === "Otro" && (
              <div className="space-y-1">
                <label htmlFor="detalle" className="text-sm font-medium">
                  Detalle del estado *
                </label>
                <input
                  id="detalle"
                  className={CLASE_CAMPO}
                  value={formulario.detalleEstado}
                  onChange={(e) =>
                    setFormulario({
                      ...formulario,
                      detalleEstado: e.target.value,
                    })
                  }
                />
              </div>
            )}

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
          <CardTitle>Personal registrado</CardTitle>
        </CardHeader>
        <CardContent>
          {cargando && (
            <p className="text-sm text-muted-foreground">Cargando…</p>
          )}

          {!cargando && personal.length === 0 && (
            <p className="text-sm text-muted-foreground">
              No hay personal cargado.
            </p>
          )}

          {!cargando && personal.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-muted-foreground">
                    <th className="py-2 pr-4 font-medium">Apellido y nombre</th>
                    <th className="py-2 pr-4 font-medium">Grado</th>
                    <th className="py-2 pr-4 font-medium">Legajo</th>
                    <th className="py-2 pr-4 font-medium">Estado</th>
                    <th className="py-2 pr-4 font-medium">Comisaría</th>
                    <th className="py-2 text-right font-medium">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {personal.map((persona) => (
                    <tr
                      key={persona.idPersonal}
                      className="border-b last:border-0"
                    >
                      <td className="py-2 pr-4">
                        {persona.apellido}, {persona.nombre}
                      </td>
                      <td className="py-2 pr-4">{persona.grado ?? "—"}</td>
                      <td className="py-2 pr-4">
                        {persona.legajoPersonal ?? "—"}
                      </td>
                      <td className="py-2 pr-4">
                        {persona.estadoPersonal}
                        {persona.detalleEstado && (
                          <span className="block text-xs text-muted-foreground">
                            {persona.detalleEstado}
                          </span>
                        )}
                      </td>
                      <td className="py-2 pr-4">
                        {nombreComisaria(persona.idComisaria)}
                      </td>
                      <td className="py-2">
                        <div className="flex justify-end gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => empezarEdicion(persona)}
                          >
                            Editar
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => void eliminar(persona)}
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
