import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Task } from './task.model';
import { ServicesService } from './services.service';
import { Avion } from '../avion/avion.model';
import { Equipement } from '../equipement/equipement.model';
import { Demandeur } from '../demandeur/demandeur.model';
import { AvionService } from '../avion/services/avion.service';
import { EquipementService } from '../equipement/services/equipement.service';
import { DemandeurService } from '../demandeur/services/demandeur.service';
import { KeycloakService } from 'keycloak-angular';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

export interface Execution {
  idWorkOrder: number;
  task: Task; // nested task
  // add other properties if needed
}

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css'],
})
export class TaskComponent implements OnInit {
  taskForm!: FormGroup;
  tasks: Task[] = [];
  avions: Avion[] = [];
  equipements: Equipement[] = [];
  demandeurs: Demandeur[] = [];
  userName: string = '';

  constructor(
    private fb: FormBuilder,
    private servicesService: ServicesService,
    private avionService: AvionService,
    private equipementService: EquipementService,
    private demandeurService: DemandeurService,
    private keycloakService: KeycloakService,
    private router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    this.initializeForm();
    // Fetch connected Keycloak user
    if (await this.keycloakService.isLoggedIn()) {
      const profile = await this.keycloakService.loadUserProfile();
      this.userName = profile.username || '';
    }

    // Load dropdown options and tasks
    this.loadAvions();
    this.loadEquipements();
    this.loadDemandeurs();
    this.loadTasks();
    // If you want to load only active tasks, you can call loadActiveTasks() instead:
    // this.loadActiveTasks();
  }

  initializeForm(): void {
    this.taskForm = this.fb.group({
      demandeurT: ['', Validators.required],
      bonComande: ['', Validators.required],
      docRef: ['', Validators.required],
      objet: ['', Validators.required],
      avionId: ['', Validators.required],
      ata: ['', Validators.required],
      equipementT: ['', Validators.required],
      pn: ['', Validators.required],
      sn: ['', Validators.required],
      dateCreation: ['', Validators.required],
      user: [''],
    });
  }

  onSubmit(): void {
    if (this.taskForm.valid) {
      const newTask: Task = {
        ...this.taskForm.value,
        avion: { idAvion: this.taskForm.value.avionId },
        status: 'Inactive',
        user: this.userName,
      };

      this.servicesService.createTask(newTask).subscribe({
        next: (response) => {
          console.log('Task created successfully:', response);
          Swal.fire({
            title: 'Task Created!',
            text: `Task "${response.objet}" has been created successfully.`,
            icon: 'success',
            confirmButtonText: 'OK',
          });
          this.taskForm.reset();
          this.loadTasks();
        },
        error: (error) => {
          console.error('Error creating task:', error);
          if (error.status >= 400) {
            Swal.fire({
              title: 'Error!',
              text: 'Unable to create the task. Please try again.',
              icon: 'error',
              confirmButtonText: 'OK',
            });
          }
        }
      });
    }
  }

  loadAvions(): void {
    this.avionService.getAllAvions().subscribe(
      (avions) => (this.avions = avions),
      (error) => console.error('Error loading avions:', error)
    );
  }

  loadEquipements(): void {
    this.equipementService.getAllEquipements().subscribe(
      (equipements) => (this.equipements = equipements),
      (error) => console.error('Error loading equipements:', error)
    );
  }

  loadDemandeurs(): void {
    this.demandeurService.getAllDemandeurs().subscribe(
      (demandeurs) => (this.demandeurs = demandeurs),
      (error) => console.error('Error loading demandeurs:', error)
    );
  }

  loadTasks(): void {
    this.servicesService.getTasks().subscribe(
      (tasks) => (this.tasks = tasks),
      (error) => console.error('Error loading tasks:', error)
    );
  }

  // NEW: Load only active tasks
  loadActiveTasks(): void {
    this.servicesService.getActiveTasks().subscribe(
      (tasks) => {
        this.tasks = tasks;
        console.log('Active tasks loaded:', tasks);
      },
      (error) => console.error('Error loading active tasks:', error)
    );
  }
}
