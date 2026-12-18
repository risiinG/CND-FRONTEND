import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from './task.model';

@Injectable({
  providedIn: 'root',
})
export class ServicesService {
  private apiUrl = 'http://localhost:8089/task/add';
  private getTasksUrl = 'http://localhost:8089/task/tasks';
  private getActiveTasksUrl = 'http://localhost:8089/task/activeTasks';
  private getInactiveTasksUrl = 'http://localhost:8089/task/inactiveTasks';
  private assignPlanUrl = 'http://localhost:8089/task/assignPlan'; 
  constructor(private http: HttpClient) {}

  createTask(task: Task): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, task);
  }

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.getTasksUrl);
  }

  getActiveTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.getActiveTasksUrl);
  }
  updateTaskStatus(id: number, updates: { status: string; modifiedBy: string }): Observable<Task> {
    return this.http.put<Task>(`http://localhost:8089/task/${id}/status`, updates);
  }
  getInactiveTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.getInactiveTasksUrl);
  }
  assignTaskToPlaning(taskId: number, planingId: number): Observable<Task> {
    const payload = { taskId, planingId };
    return this.http.post<Task>(this.assignPlanUrl, payload);
  }
  
  
}
