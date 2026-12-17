export interface CategoriaItem {
  Id: number;
  Nombre: string;
  Descripcion?: string;
}

export interface RespuestaCategorias {
  success: boolean;
  data: CategoriaItem[];
}
