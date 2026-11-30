  export interface Central {
    idCentral: number;
    nombre: string;
  }

  export interface Comisaria {
    idComisaria: number;
    nombre: string;
    direccion: string | null;
    idCentral: number;
  }

  export interface DatosComisaria {
    nombre: string;
    direccion: string | null;
    idCentral: number;
  }
