import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {environment} from '../../environments/environment';
import {Observable} from 'rxjs';
import {PageDTO} from '../shared/core/dto/page-dto';
import {Assunto} from '../shared/domain/assunto';
import {AssuntoDTO} from '../shared/dto/assunto-dto';

@Injectable({
  providedIn: 'root'
})
export class AssuntoService {
  url: string;

  constructor(protected http: HttpClient) {
    this.url = `${environment.apiUrl}/assuntos`;
  }

  listar(): Observable<Assunto[]> {
    return this.http.get<Assunto[]>(this.url);
  }

  salvar(assunto: Assunto): Observable<Assunto> {
    return this.http.post<Assunto>(this.url, assunto);
  }

  buscarPorId(idAssunto: number): Observable<Assunto> {
    return this.http.get<Assunto>(`${this.url}/${idAssunto}`);
  }

  buscarPorCodigo(codigo: number): Observable<Assunto> {
    return this.http.get<Assunto>(`${this.url}/${codigo}`);
  }

  criar(assunto: Assunto): Observable<Assunto> {
    return this.http.post<Assunto>(this.url, assunto);
  }

  excluir(codigo: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${codigo}`);
  }

  consultarPaginado(filtro: AssuntoDTO): Observable<PageDTO<Assunto>> {
    return this.http.post<PageDTO<Assunto>>(`${this.url}/paginado`, filtro);
  }

  atualizar(codigo: number, assunto: Assunto): Observable<Assunto> {
    return this.http.put<Assunto>(`${this.url}/atualizar/${codigo}`, assunto);
  }

}
