import { Component, OnInit } from '@angular/core';
import { AppareilService } from '../appareil/appareil.service';
import { MethodeService } from '../methode/methode.service';
import { Appareil } from '../appareil/appareil.model';
import { Methode } from '../methode/methode.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-manage-appareil',
  templateUrl: './manage-appareil.component.html',
  styleUrls: ['./manage-appareil.component.css']
})
export class ManageAppareilComponent implements OnInit {

  // Lists from the backend
  appareils: Appareil[] = [];
  methodes: Methode[] = [];

  // Selected IDs from dropdowns
  selectedAppareilId?: number;
  selectedMethodeId?: number;

  constructor(
    private appareilService: AppareilService,
    private methodeService: MethodeService
  ) {}

  ngOnInit(): void {
    // Fetch the appareil & methode lists when component loads
    this.loadAllAppareils();
    this.loadAllMethodes();
  }

  /**
   * Loads all appareils from the backend.
   */
  loadAllAppareils(): void {
    this.appareilService.getAllAppareils().subscribe({
      next: (data) => {
        this.appareils = data;
      },
      error: (err) => {
        console.error('Error loading appareils:', err);
        Swal.fire('Error', 'Failed to load appareils', 'error');
      }
    });
  }

  /**
   * Loads all methodes from the backend.
   */
  loadAllMethodes(): void {
    this.methodeService.getAllMethodes().subscribe({
      next: (data) => {
        this.methodes = data;
      },
      error: (err) => {
        console.error('Error loading methodes:', err);
        Swal.fire('Error', 'Failed to load methodes', 'error');
      }
    });
  }

  /**
   * Links the selected Appareil to the selected Methode.
   */
  linkAppareilToMethode(): void {
    if (!this.selectedAppareilId || !this.selectedMethodeId) {
      Swal.fire('Warning', 'Please select both an Appareil and a Methode', 'warning');
      return;
    }

    this.appareilService.linkAppareilToMethode(this.selectedAppareilId, this.selectedMethodeId).subscribe({
      next: () => {
        Swal.fire('Success', 'Appareil successfully linked to the Methode!', 'success');
      },
      error: (err) => {
        console.error('Error linking Appareil to Methode:', err);
        Swal.fire('Error', 'Could not link Appareil to Methode', 'error');
      }
    });
  }
}
