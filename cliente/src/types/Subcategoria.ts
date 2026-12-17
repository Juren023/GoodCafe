export interface SubcategoriaItem {
  Id: number;
  Nombre: string;
  IdCategoria: number;
}

export interface RespuestaSubcategorias {
  success: boolean;
  data: SubcategoriaItem[];
}
