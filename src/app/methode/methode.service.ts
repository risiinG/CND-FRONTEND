import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Methode } from './methode.model';
export interface Appareil {
  idMethode?: number;
  methodeName: string;
  methodeDescription: string;

}

@Injectable({
  providedIn: 'root',
})
export class MethodeService {
  private baseUrl = 'http://localhost:8089/methode';

  constructor(private http: HttpClient) {}

  getAllMethodes(): Observable<Methode[]> {
    return this.http.get<Methode[]>(`${this.baseUrl}/all`);
  }

  addMethode(methode: Methode): Observable<Methode> {
    return this.http.post<Methode>(`${this.baseUrl}/add`, methode);
  }

  deleteMethode(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
