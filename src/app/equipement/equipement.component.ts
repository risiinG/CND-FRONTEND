import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Equipement } from './equipement.model';
import { EquipementService } from './services/equipement.service';
@Component({
  selector: 'app-equipement',
  templateUrl: './equipement.component.html',
  styleUrls: ['./equipement.component.css'],
})
export class EquipementComponent implements OnInit {
  equipementForm: FormGroup;
  equipements: Equipement[] = [];

  constructor(private fb: FormBuilder, private equipementService: EquipementService) {
    this.equipementForm = this.fb.group({
      equipementName: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadEquipements();
  }

  loadEquipements(): void {
    this.equipementService.getAllEquipements().subscribe(
      (data) => (this.equipements = data),
      (error) => console.error('Error fetching equipements', error)
    );
  }

  onSubmit(): void {
    if (this.equipementForm.valid) {
      const newEquipement: Equipement = this.equipementForm.value;
      this.equipementService.addEquipement(newEquipement).subscribe(
        (response) => {
          console.log('Equipement added:', response);
          this.loadEquipements();
        },
        (error) => console.error('Error adding equipement', error)
      );
    }
  }

  confirmAndDeleteEquipement(id: number | undefined): void {
    if (id !== undefined && confirm('Are you sure you want to delete this equipement?')) {
      this.equipementService.deleteEquipement(id).subscribe(
        () => {
          console.log('Equipement deleted:', id);
          this.loadEquipements();
        },
        (error) => console.error('Error deleting equipement', error)
      );
    }
  }
}
