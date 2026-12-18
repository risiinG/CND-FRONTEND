import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Planing } from './planing.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PlaningService {

  constructor(private http: HttpClient) { }
  // planing.service.ts
createPlaning(payload: any): Observable<Planing> {
  return this.http.post<Planing>('http://localhost:8089/planings/createPlaning', payload);
}

}
