import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {environment} from '../../environments/environment';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RelatoriosService {
  url: string;

  constructor(protected http: HttpClient) {
    this.url = `${environment.apiUrl}/relatorios`;
  }

  emitirPdf(): Observable<Blob> {
    return this.http.get(`${this.url}/livros-por-autor`, {
      responseType: 'blob'
    });
  }

}
