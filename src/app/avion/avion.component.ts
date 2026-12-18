import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AvionService } from './services/avion.service';
import { Avion } from './avion.model';
@Component({
  selector: 'app-avion',
  templateUrl: './avion.component.html',
  styleUrls: ['./avion.component.css'],
})
export class AvionComponent implements OnInit {
  avionForm: FormGroup;
  avions: Avion[] = [];

  constructor(private fb: FormBuilder, private avionService: AvionService) {
    this.avionForm = this.fb.group({
      immatriculation: ['', Validators.required],
      type: ['', Validators.required],
      msn: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadAvions();
  }

  loadAvions(): void {
    this.avionService.getAllAvions().subscribe(
      (data) => (this.avions = data),
      (error) => console.error('Error fetching avions', error)
    );
  }

  onSubmit(): void {
    if (this.avionForm.valid) {
      const newAvion: Avion = this.avionForm.value;
      this.avionService.addAvion(newAvion).subscribe(
        (response) => {
          console.log('Avion added:', response);
          this.loadAvions();
        },
        (error) => console.error('Error adding avion', error)
      );
    }
  }

  confirmAndDeleteAvion(id: number | undefined): void {
    if (id !== undefined && confirm('Are you sure you want to delete this avion?')) {
      this.avionService.deleteAvion(id).subscribe(
        () => {
          console.log('Avion deleted:', id);
          this.loadAvions();
        },
        (error) => console.error('Error deleting avion', error)
      );
    }
  }
}