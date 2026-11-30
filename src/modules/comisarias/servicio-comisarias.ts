import type { Central, Comisaria, DatosComisaria } from "@/types/comisaria";

  // DATOS DE PRUEBA: mientras el backend no tenga los endpoints, los datos se
  // guardan en el navegador (localStorage). Para conectar el backend, reemplazar
  // el cuerpo de cada función por la línea "Backend:" de su comentario e importar
  // solicitarJson desde "@/lib/api/cliente-http". Las pantallas no cambian.

  const CLAVE_ALMACENAMIENTO = "comisarias-prueba";

  const CENTRALES: Central[] = [
    { idCentral: 1, nombre: "Central de Comunicaciones" },
  ];

  const COMISARIAS_INICIALES: Comisaria[] = [
    {
      idComisaria: 1,
      nombre: "Comisaría 1ra",
      direccion: "San Martín 100",
      idCentral: 1,
    },
    { idComisaria: 2, nombre: "Comisaría 2da", direccion: null, idCentral: 1 },
  ];

  function leer(): Comisaria[] {
    const guardado = localStorage.getItem(CLAVE_ALMACENAMIENTO);
    return guardado ? (JSON.parse(guardado) as Comisaria[]) : COMISARIAS_INICIALES;
  }

  function guardar(comisarias: Comisaria[]): void {
    localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(comisarias));
  }

  // Backend: return solicitarJson<Central[]>("/centrales");
  export async function listarCentrales(): Promise<Central[]> {
    return CENTRALES;
  }

  // Backend: return solicitarJson<Comisaria[]>("/comisarias");
  export async function listarComisarias(): Promise<Comisaria[]> {
    return leer();
  }

  // Backend: return solicitarJson<Comisaria>("/comisarias", { metodo: "POST", cuerpo: datos });
  export async function crearComisaria(
    datos: DatosComisaria,
  ): Promise<Comisaria> {
    const comisarias = leer();
    const nueva: Comisaria = {
      idComisaria: Math.max(0, ...comisarias.map((c) => c.idComisaria)) + 1,
      ...datos,
    };
    guardar([...comisarias, nueva]);
    return nueva;
  }

  // Backend: return solicitarJson<Comisaria>(`/comisarias/${id}`, { metodo: "PATCH", cuerpo: datos });
  export async function actualizarComisaria(
    id: number,
    datos: DatosComisaria,
  ): Promise<Comisaria> {
    const actualizada: Comisaria = { idComisaria: id, ...datos };
    guardar(leer().map((c) => (c.idComisaria === id ? actualizada : c)));
    return actualizada;
  }

  // Backend: await solicitarJson<void>(`/comisarias/${id}`, { metodo: "DELETE" });
  export async function eliminarComisaria(id: number): Promise<void> {
    guardar(leer().filter((c) => c.idComisaria !== id));
  }