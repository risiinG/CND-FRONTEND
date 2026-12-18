import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Appareil } from './appareil.model';


@Injectable({
  providedIn: 'root',
})
export class AppareilService {
  private baseUrl = 'http://localhost:8089/appareil';

  constructor(private http: HttpClient) {}

  addAppareil(appareil: Appareil): Observable<Appareil> {
    return this.http.post<Appareil>(`${this.baseUrl}/add`, appareil);
  }

  getAllAppareils(): Observable<Appareil[]> {
    return this.http.get<Appareil[]>(`${this.baseUrl}/all`);
  }

  deleteAppareil(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  updateValidityDate(id: number, newDate: string): Observable<Appareil> {
    return this.http.put<Appareil>(`${this.baseUrl}/${id}/update-validity`, { dateValidity: newDate });
  }
  getAppareilsByMethode(methodeId: number): Observable<Appareil[]> {
    return this.http.get<Appareil[]>(`${this.baseUrl}/byMethode/${methodeId}`);
  }
  linkAppareilToMethode(appareilId: number, methodeId: number): Observable<void> {
    // Example backend endpoint: POST /appareil/{appareilId}/link/{methodeId}
    return this.http.post<void>(`${this.baseUrl}/${appareilId}/link/${methodeId}`, {});
  
}}