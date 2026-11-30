import type { DatosPersonal, EstadoPersonal } from "@/types/personal";

export interface FormularioPersonal {
  nombre: string;
  apellido: string;
  grado: string;
  legajoPersonal: string;
  estadoPersonal: EstadoPersonal | "";
  detalleEstado: string;
  idComisaria: string;
}

export type ResultadoValidacion =
  { ok: true; datos: DatosPersonal } | { ok: false; error: string };

export function validarPersonal(
  formulario: FormularioPersonal,
): ResultadoValidacion {
  const nombre = formulario.nombre.trim();
  const apellido = formulario.apellido.trim();
  const estado = formulario.estadoPersonal;
  const detalle = formulario.detalleEstado.trim();

  if (nombre === "" || apellido === "") {
    return { ok: false, error: "Completá el nombre y el apellido" };
  }
  if (estado === "") {
    return { ok: false, error: "Seleccioná el estado" };
  }
  if (formulario.idComisaria === "") {
    return { ok: false, error: "Seleccioná la comisaría" };
  }
  if (estado === "Otro" && detalle === "") {
    return { ok: false, error: 'Si el estado es "Otro", completá el detalle' };
  }

  return {
    ok: true,
    datos: {
      nombre,
      apellido,
      grado: formulario.grado.trim() || null,
      legajoPersonal: formulario.legajoPersonal.trim() || null,
      estadoPersonal: estado,
      detalleEstado: estado === "Otro" ? detalle : null,
      idComisaria: Number(formulario.idComisaria),
    },
  };
}
