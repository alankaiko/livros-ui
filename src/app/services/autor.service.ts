import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {environment} from '../../environments/environment';
import {Observable} from 'rxjs';
import {PageDTO} from '../shared/core/dto/page-dto';
import {Autor} from '../shared/domain/autor';
import {AutorDTO} from '../shared/dto/autor-dto';

@Injectable({
  providedIn: 'root'
})
export class AutorService {
  url: string;

  constructor(protected http: HttpClient) {
    this.url = `${environment.apiUrl}/autores`;
  }

  listar(): Observable<Autor[]> {
    return this.http.get<Autor[]>(this.url);
  }

  salvar(autor: Autor): Observable<Autor> {
    return this.http.post<Autor>(this.url, autor);
  }

  buscarPorId(idLivro: number): Observable<Autor> {
    return this.http.get<Autor>(`${this.url}/${idLivro}`);
  }

  buscarPorCodigo(codigo: number): Observable<Autor> {
    return this.http.get<Autor>(`${this.url}/${codigo}`);
  }

  criar(autor: Autor): Observable<Autor> {
    return this.http.post<Autor>(this.url, autor);
  }

  excluir(codigo: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${codigo}`);
  }

  consultarPaginado(filtro: AutorDTO): Observable<PageDTO<Autor>> {
    return this.http.post<PageDTO<Autor>>(`${this.url}/paginado`, filtro);
  }

  atualizar(codigo: number, autor: Autor): Observable<Autor> {
    return this.http.put<Autor>(`${this.url}/atualizar/${codigo}`, autor);
  }

}
