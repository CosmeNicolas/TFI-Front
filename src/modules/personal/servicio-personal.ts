import type { DatosPersonal, Personal } from "@/types/personal";

// DATOS DE PRUEBA: mientras el backend no tenga los endpoints, los datos se
// guardan en el navegador (localStorage). Para conectar el backend, reemplazar
// el cuerpo de cada función por la línea "Backend:" de su comentario e importar
// solicitarJson desde "@/lib/api/cliente-http". Las pantallas no cambian.

const CLAVE_ALMACENAMIENTO = "personal-prueba";

const PERSONAL_INICIAL: Personal[] = [
  {
    idPersonal: 1,
    nombre: "Juan",
    apellido: "Pérez",
    grado: "Cabo",
    legajoPersonal: "10234",
    estadoPersonal: "Activo",
    detalleEstado: null,
    idComisaria: 1,
  },
  {
    idPersonal: 2,
    nombre: "María",
    apellido: "Gómez",
    grado: "Sargento",
    legajoPersonal: null,
    estadoPersonal: "Otro",
    detalleEstado: "Comisión de servicio",
    idComisaria: 2,
  },
];

function leer(): Personal[] {
  const guardado = localStorage.getItem(CLAVE_ALMACENAMIENTO);
  return guardado ? (JSON.parse(guardado) as Personal[]) : PERSONAL_INICIAL;
}

function guardar(personal: Personal[]): void {
  localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(personal));
}

// Backend: return solicitarJson<Personal[]>("/personal");
export async function listarPersonal(): Promise<Personal[]> {
  return leer();
}

// Backend: return solicitarJson<Personal>("/personal", { metodo: "POST", cuerpo: datos });
export async function crearPersonal(datos: DatosPersonal): Promise<Personal> {
  const personal = leer();
  const nuevo: Personal = {
    idPersonal: Math.max(0, ...personal.map((p) => p.idPersonal)) + 1,
    ...datos,
  };
  guardar([...personal, nuevo]);
  return nuevo;
}

// Backend: return solicitarJson<Personal>(`/personal/${id}`, { metodo: "PATCH", cuerpo: datos });
export async function actualizarPersonal(
  id: number,
  datos: DatosPersonal,
): Promise<Personal> {
  const actualizado: Personal = { idPersonal: id, ...datos };
  guardar(leer().map((p) => (p.idPersonal === id ? actualizado : p)));
  return actualizado;
}

// Backend: await solicitarJson<void>(`/personal/${id}`, { metodo: "DELETE" });
export async function eliminarPersonal(id: number): Promise<void> {
  guardar(leer().filter((p) => p.idPersonal !== id));
}
