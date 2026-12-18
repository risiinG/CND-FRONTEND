import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AppareilService } from './appareil.service';
import { Appareil } from './appareil.model';
@Component({
  selector: 'app-appareil',
  templateUrl: './appareil.component.html',
  styleUrls: ['./appareil.component.css'],
})
export class AppareilComponent implements OnInit {
  appareilForm: FormGroup;
  appareils: Appareil[] = [];

  constructor(private fb: FormBuilder, private appareilService: AppareilService) {
    this.appareilForm = this.fb.group({
      appareilName: ['', Validators.required],
      appareilPN: ['', Validators.required],
      appareilSN: ['', Validators.required],
      dateValidity: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadAppareils();
  }

  loadAppareils(): void {
    this.appareilService.getAllAppareils().subscribe(
      (data) => (this.appareils = data),
      (error) => console.error('Error fetching appareils', error)
    );
  }

  onSubmit(): void {
    if (this.appareilForm.valid) {
      const newAppareil: Appareil = this.appareilForm.value;
      this.appareilService.addAppareil(newAppareil).subscribe(
        (response) => {
          console.log('Appareil added:', response);
          this.loadAppareils(); // Refresh list after adding
        },
        (error) => console.error('Error adding appareil', error)
      );
    }
  }

  confirmAndDeleteAppareil(id: number | undefined): void {
    if (id !== undefined && confirm('Are you sure you want to delete this appareil?')) {
      this.appareilService.deleteAppareil(id).subscribe(
        () => {
          console.log('Appareil deleted:', id);
          this.loadAppareils();
        },
        (error) => console.error('Error deleting appareil', error)
      );
    }
  }

  confirmAndUpdateValidityDate(id: number | undefined): void {
    if (id !== undefined) {
      const newDate = prompt('Enter the new validity date (YYYY-MM-DD):');
      if (newDate && confirm(`Are you sure you want to update the validity date to ${newDate}?`)) {
        this.appareilService.updateValidityDate(id, newDate).subscribe(
          (updatedAppareil) => {
            console.log('Validity date updated:', updatedAppareil);
            this.loadAppareils();
          },
          (error) => console.error('Error updating validity date:', error)
        );
      }
    }
  }
}