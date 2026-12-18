import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DemandeurService } from './services/demandeur.service';
import { Demandeur } from './demandeur.model';

@Component({
  selector: 'app-demandeur',
  templateUrl: './demandeur.component.html',
  styleUrls: ['./demandeur.component.css'],
})
export class DemandeurComponent implements OnInit {
  demandeurForm: FormGroup;
  demandeurs: Demandeur[] = [];

  constructor(private fb: FormBuilder, private demandeurService: DemandeurService) {
    this.demandeurForm = this.fb.group({
      code: ['', Validators.required],
      label: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadDemandeurs();
  }

  loadDemandeurs(): void {
    this.demandeurService.getAllDemandeurs().subscribe(
      (data) => (this.demandeurs = data),
      (error) => console.error('Error fetching demandeurs', error)
    );
  }

  onSubmit(): void {
    if (this.demandeurForm.valid) {
      const newDemandeur: Demandeur = this.demandeurForm.value;
      this.demandeurService.addDemandeur(newDemandeur).subscribe(
        (response) => {
          console.log('Demandeur added:', response);
          this.loadDemandeurs();
        },
        (error) => console.error('Error adding demandeur', error)
      );
    }
  }

  confirmAndDeleteDemandeur(id: number | undefined): void {
    if (id !== undefined && confirm('Are you sure you want to delete this demandeur?')) {
      this.demandeurService.deleteDemandeur(id).subscribe(
        () => {
          console.log('Demandeur deleted:', id);
          this.loadDemandeurs();
        },
        (error) => console.error('Error deleting demandeur', error)
      );
    }
  }
}