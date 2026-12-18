import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PvService } from './pv.service';
import Swal from 'sweetalert2';
import { ExecutionTaskService } from '../execution-task/services/execution.service';


@Component({
  selector: 'app-pv',
  templateUrl: './pv.component.html',
  styleUrls: ['./pv.component.css'],
})
export class PvComponent implements OnInit {
  executionId!: number;
  selectedFiles: File[] = [];
  pvFiles: any[] = [];
  

  constructor(private route: ActivatedRoute, private pvService: PvService) {}

  ngOnInit(): void {
    this.executionId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadPvs();
  }

  onFileSelected(event: any): void {
    this.selectedFiles = Array.from(event.target.files);
  }

  uploadFiles(): void {
    this.selectedFiles.forEach(file => {
      const formData = new FormData();
      formData.append('file', file);

      this.pvService.uploadPv(this.executionId, formData).subscribe(() => {
        Swal.fire('Success', 'File uploaded successfully', 'success');
        this.loadPvs();
      });
    });
  }

  loadPvs(): void {
    this.pvService.getPvsByExecutionId(this.executionId).subscribe((files) => {
      this.pvFiles = files;
    });
  }
  downloadPdf(): void {
    if (!this.executionId) {
      Swal.fire('Error', 'No Execution ID found', 'error');
      return;
    }

    
  }
  exportPDF(): void {
    if (this.executionId) {
      this.pvService.exportReportAsPDF(this.executionId).subscribe(
        (pdfBlob) => {
          const url = window.URL.createObjectURL(pdfBlob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `Execution_Report_${this.executionId}.pdf`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          Swal.fire('Success', 'PDF Report Exported', 'success');
        },
        (error) => {
          console.error('Error exporting PDF:', error);
          Swal.fire('Error', 'Failed to export PDF', 'error');
        }
      );
    } else {
      Swal.fire('Error', 'Please enter an Execution ID', 'error');
    }
  }
}