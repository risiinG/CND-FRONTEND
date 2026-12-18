import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ExecutionTask, } from '../execution-task.model';

@Injectable({
  providedIn: 'root',
})
export class ExecutionTaskService {
  private apiUrl = 'http://localhost:8089/execution';

  constructor(private http: HttpClient) {}

  // Add a new execution task
  createExecution(executionTask: ExecutionTask): Observable<ExecutionTask> {
    return this.http.post<ExecutionTask>(`${this.apiUrl}/create`, executionTask);
  }

  getExecutionById(executionId: number): Observable<ExecutionTask> {
    return this.http.get<ExecutionTask>(`${this.apiUrl}/${executionId}`);
  }

  getAllExecutions(): Observable<ExecutionTask[]> {
    return this.http.get<ExecutionTask[]>(`${this.apiUrl}/all`);
  }

  // Export Execution Report as PDF
  exportReportAsPDF(executionId: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/report/export/${executionId}`, {
      responseType: 'blob'
    });
}
searchExecutions(searchTerm: string): Observable<ExecutionTask[]> {
  return this.http.get<ExecutionTask[]>(`${this.apiUrl}/search?q=${encodeURIComponent(searchTerm)}`);
}
}



