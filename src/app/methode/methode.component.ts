import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {  MethodeService } from './methode.service';
import { Methode } from './methode.model';

@Component({
  selector: 'app-methode',
  templateUrl: './methode.component.html',
  styleUrls: ['./methode.component.css'],
})
export class MethodeComponent implements OnInit {
  methodeForm: FormGroup;
  methodes: Methode[] = [];

  constructor(private fb: FormBuilder, private methodeService: MethodeService) {
    this.methodeForm = this.fb.group({
      methodeName: ['', Validators.required],
      methodeDescription: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadMethodes();
  }

  loadMethodes(): void {
    this.methodeService.getAllMethodes().subscribe(
      (data) => (this.methodes = data),
      (error) => console.error('Error fetching methodes', error)
    );
  }

  onSubmit(): void {
    if (this.methodeForm.valid) {
      const newMethode: Methode = this.methodeForm.value;
      this.methodeService.addMethode(newMethode).subscribe(
        (response) => {
          console.log('Methode added:', response);
          this.loadMethodes();
        },
        (error) => console.error('Error adding methode', error)
      );
    }
  }

  confirmAndDeleteMethode(id: number | undefined): void {
    if (id !== undefined && confirm('Are you sure you want to delete this methode?')) {
      this.methodeService.deleteMethode(id).subscribe(
        () => {
          console.log('Methode deleted:', id);
          this.loadMethodes();
        },
        (error) => console.error('Error deleting methode', error)
      );
    }
  }
}
