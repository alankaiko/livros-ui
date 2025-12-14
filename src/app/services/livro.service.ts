import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {environment} from '../../environments/environment';
import {Livro} from '../shared/domain/livro';
import {Observable} from 'rxjs';
import {LivroDTO} from '../shared/dto/livro-dto';
import {PageDTO} from '../shared/core/dto/page-dto';

@Injectable({
  providedIn: 'root'
})
export class LivroService {
  url: string;

  constructor(protected http: HttpClient) {
    this.url = `${environment.apiUrl}/livros`;
  }

  listar(): Observable<Livro[]> {
    return this.http.get<Livro[]>(this.url);
  }

  salvar(livro: Livro): Observable<Livro> {
    return this.http.post<Livro>(this.url, livro);
  }

  buscarPorId(idAutor: number): Observable<Livro> {
    return this.http.get<Livro>(`${this.url}/${idAutor}`);
  }

  buscarPorCodigo(codigo: number): Observable<Livro> {
    return this.http.get<Livro>(`${this.url}/${codigo}`);
  }

  criar(livro: Livro): Observable<Livro> {
    return this.http.post<Livro>(this.url, livro);
  }

  excluir(codigo: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${codigo}`);
  }

  consultarPaginado(filtro: LivroDTO): Observable<PageDTO<Livro>> {
    return this.http.post<PageDTO<Livro>>(`${this.url}/paginado`, filtro);
  }

  atualizar(codigo: number, livro: Livro): Observable<Livro> {
    return this.http.put<Livro>(`${this.url}/atualizar/${codigo}`, livro);
  }

}
