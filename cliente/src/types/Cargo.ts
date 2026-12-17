export interface CargoItem {
  Id: number;
  NombreCargo: string;
  IdArea: number;
}

export interface RespuestaCargos {
  success: boolean;
  data: CargoItem[];
}
