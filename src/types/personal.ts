export const ESTADOS_PERSONAL = [
  "Activo",
  "De licencia",
  "Pasado a retiro",
  "Baja",
  "Otro",
] as const;

export type EstadoPersonal = (typeof ESTADOS_PERSONAL)[number];

export interface Personal {
  idPersonal: number;
  nombre: string;
  apellido: string;
  grado: string | null;
  legajoPersonal: string | null;
  estadoPersonal: EstadoPersonal;
  detalleEstado: string | null;
  idComisaria: number;
}

export type DatosPersonal = Omit<Personal, "idPersonal">;
