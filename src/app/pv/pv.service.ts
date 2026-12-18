import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';


@Injectable({
  providedIn: 'root',
})
export class PvService {
  private readonly apiUrl = 'http://localhost:8089/pv';  // PV operations
  private readonly reportUrl = 'http://localhost:8089/report'; // Report operations

  constructor(private http: HttpClient) {}

  /** 📌 PV File Operations */

  /** Upload PV file for a specific execution */
  uploadPv(executionId: number, fileData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/${executionId}/upload`, fileData).pipe(
      catchError(this.handleError)
    );
  }

  /** Retrieve all PVs linked to an execution */
  getPvsByExecutionId(executionId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${executionId}`).pipe(
      catchError(this.handleError)
    );
  }
   exportReportAsPDF(executionId: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/export/${executionId}`, { responseType: 'blob' });
  }
  /** 📌 Report Operations */

  /** Download report as PDF */
  

  /** Download report as HTML */
 
  /** 📌 Centralized Error Handling */
  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('❌ API Request Error:', error);
    let errorMessage = 'An unexpected error occurred.';
    if (error.error instanceof ErrorEvent) {
      // Client-side or network error
      errorMessage = `Client error: ${error.error.message}`;
    } else {
      // Backend returned an error response
      errorMessage = `Server error ${error.status}: ${error.message}`;
    }
    return throwError(() => new Error(errorMessage));
  }
}
