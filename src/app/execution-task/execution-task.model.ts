import { Task } from "../task/task.model";
export interface ExecutionTask {
  idWorkOrder?: number;
  taskId: number;
  appareilId: number;
  methodeId: number;
  parametreId: number;
  constatation: string;
  executionTime: string;
  user?: string;
  bonCommande: string; // add this field
  docRef: string;      // add this field
  task?: Task;
}

