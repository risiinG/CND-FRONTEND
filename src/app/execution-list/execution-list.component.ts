// src/app/execution-list/execution-list.component.ts
import { Component, OnInit } from '@angular/core';
import { ExecutionTaskService } from '../execution-task/services/execution.service';
import { ExecutionTask } from '../execution-task/execution-task.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-execution-list',
  templateUrl: './execution-list.component.html',
  styleUrls: ['./execution-list.component.css']
})
export class ExecutionListComponent implements OnInit {
  executions: ExecutionTask[] = [];
  selectedExecutionId: number | null = null; 
  searchTerm: string = '';
  constructor(private executionService: ExecutionTaskService) { }

  ngOnInit(): void {
    this.loadExecutions();
  }

  loadExecutions(): void {
    this.executionService.getAllExecutions().subscribe({
      next: (data: ExecutionTask[]) => {
        this.executions = data;
      },
      error: (error: any) => {
        console.error('Error loading executions:', error);
        Swal.fire('Error', 'Failed to load executions', 'error');
      }
    });
  }
  searchExecutions(): void {
    this.executionService.searchExecutions(this.searchTerm).subscribe({
      next: data => this.executions = data,
      error: error => {
        console.error('Error searching executions:', error);
        Swal.fire('Error', 'Failed to search executions', 'error');
      }
    });
  }

  selectExecution(executionId: number): void {
    this.selectedExecutionId = executionId;
    Swal.fire('Execution Selected', `Execution ID ${executionId} is selected.`, 'success');
  }

  exportPDF(): void {
    if (!this.selectedExecutionId) {
      Swal.fire('Warning', 'Please select an execution first!', 'warning');
      return;
    }
    this.executionService.exportReportAsPDF(this.selectedExecutionId).subscribe({
      next: (pdfBlob: Blob) => {
        const url = window.URL.createObjectURL(pdfBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Execution_Report_${this.selectedExecutionId}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        Swal.fire('Success', 'PDF Exported Successfully!', 'success');
      },
      error: (error: any) => {
        console.error('Error exporting PDF:', error);
        Swal.fire('Error', 'Failed to export PDF', 'error');
      }
    });
  }

  // New helper methods to safely get task properties
  getBonCommande(execution: ExecutionTask): string {
    return execution.task ? execution.task.bonComande : 'N/A';
  }

  getDocRef(execution: ExecutionTask): string {
    return execution.task ? execution.task.docRef : 'N/A';
  }
}
