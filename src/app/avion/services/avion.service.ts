import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Avion } from '../avion.model';

@Injectable({
  providedIn: 'root',
})
export class AvionService {
  private baseUrl = 'http://localhost:8089/avion';

  constructor(private http: HttpClient) {}

  getAllAvions(): Observable<Avion[]> {
    return this.http.get<Avion[]>(`${this.baseUrl}/all`);
  }

  addAvion(avion: Avion): Observable<Avion> {
    return this.http.post<Avion>(`${this.baseUrl}/add`, avion);
  }

  deleteAvion(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}