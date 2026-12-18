import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ParametreService } from './parametre.service';
import { Parametre } from '../parametre/parametre.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-parametre',
  templateUrl: './parametre.component.html',
  styleUrls: ['./parametre.component.css'],
})
export class ParametreComponent implements OnInit {
  parametreForm: FormGroup;
  parametres: Parametre[] = [];
  loading = false;

  constructor(private fb: FormBuilder, private parametreService: ParametreService) {
    this.parametreForm = this.fb.group({
      parametreName: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadParametres();
  }

  loadParametres(): void {
    this.parametreService.getAllParametres().subscribe((data) => {
      this.parametres = data;
    });
  }

  onSubmit(): void {
    if (this.parametreForm.valid) {
      const newParametre: Parametre = this.parametreForm.value;
      this.parametreService.addParametre(newParametre).subscribe(() => {
        Swal.fire('Success', 'Parametre added successfully!', 'success');
        this.loadParametres();
        this.parametreForm.reset();
      });
    }
  }

  deleteParametre(id: number | undefined): void {
    if (id === undefined) {
      console.error('Error: Parametre ID is undefined');
      return;
    }
    this.parametreService.deleteParametre(id).subscribe(() => {
      console.log(`Parametre with ID ${id} deleted successfully.`);
      this.loadParametres();
    });
  }
   
  }
