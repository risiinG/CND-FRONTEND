import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Equipement } from '../equipement.model';

@Injectable({
  providedIn: 'root',
})
export class EquipementService {
  private baseUrl = 'http://localhost:8089/equipement';

  constructor(private http: HttpClient) {}

  getAllEquipements(): Observable<Equipement[]> {
    return this.http.get<Equipement[]>(`${this.baseUrl}/all`);
  }

  addEquipement(equipement: Equipement): Observable<Equipement> {
    return this.http.post<Equipement>(`${this.baseUrl}/add`, equipement);
  }

  deleteEquipement(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
