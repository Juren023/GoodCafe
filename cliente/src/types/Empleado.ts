export interface EmpleadoItem {
  Id: number;
  Nombre: string;
  Apellido: string;
  IdCargo: number;
  Email: string;
  Salario: number;
  Activo: number;
  foto_url: string;
}

export interface RespuestaEmpleados {
  success: boolean;
  data: EmpleadoItem[];
}
