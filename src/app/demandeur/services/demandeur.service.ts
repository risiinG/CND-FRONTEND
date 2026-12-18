import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Demandeur } from '../demandeur.model';

@Injectable({
  providedIn: 'root',
})
export class DemandeurService {
  private baseUrl = 'http://localhost:8089/demandeur';

  constructor(private http: HttpClient) {}

  getAllDemandeurs(): Observable<Demandeur[]> {
    return this.http.get<Demandeur[]>(`${this.baseUrl}/all`);
  }

  addDemandeur(demandeur: Demandeur): Observable<Demandeur> {
    return this.http.post<Demandeur>(`${this.baseUrl}/add`, demandeur);
  }

  deleteDemandeur(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}