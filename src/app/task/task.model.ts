export interface Task {
  idTask: number;
  demandeurT: string;
  bonComande: string;
  docRef: string;
  objet: string;
  avionId: number;  // 🔥 Ensure Avion ID is included
  ata: string;
  equipementT: string;
  pn: string;
  sn: string;
  dateCreation: Date;
  status: string;
  user: string;
}
export interface DisplayExecution {
  idWorkOrder: number;
  executionData: any;  // or define an ExecutionData interface if needed
  task: Task;
}