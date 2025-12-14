import {Autor} from './autor';
import {Assunto} from './assunto';

export class Livro {
  idLivro: number;
  titulo: string;
  edicao: number;
  anoPublicacao: string;
  autoresIds: number[] = [];
  assuntosIds: number[] = [];
  autores: Autor[] = [];
  assuntos: Assunto[] = [];
}

