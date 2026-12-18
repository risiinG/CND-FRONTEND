import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Parametre } from './parametre.model';

@Injectable({
  providedIn: 'root',
})
export class ParametreService {
  private apiUrl = 'http://localhost:8089/parametre';

  constructor(private http: HttpClient) {}

  getAllParametres(): Observable<Parametre[]> {
    return this.http.get<Parametre[]>(`${this.apiUrl}/all`);
  }

  addParametre(parametre: Parametre): Observable<Parametre> {
    return this.http.post<Parametre>(`${this.apiUrl}/add`, parametre);
  }

  deleteParametre(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }
}
