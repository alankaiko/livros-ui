export interface ColunasTabela {
  titulo: string;

  sortingField?: string;

  field?: string;

  width?: string;

  transformer?: (valorCampo: any, entidade: any) => any;
}
