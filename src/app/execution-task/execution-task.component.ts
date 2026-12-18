import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { ExecutionTaskService } from './services/execution.service';
import { Task } from 'src/app/task/task.model';
import { ServicesService } from '../task/services.service';
import { Appareil } from '../appareil/appareil.model';
import { Parametre } from 'src/app/parametre/parametre.model';
import { Methode } from 'src/app/methode/methode.model';
import { MethodeService } from '../methode/methode.service';
import { ParametreService } from '../parametre/parametre.service';
import { AppareilService } from '../appareil/appareil.service';
import { KeycloakService } from 'keycloak-angular';
import { Router } from '@angular/router';


@Component({
  selector: 'app-execution-task',
  templateUrl: './execution-task.component.html',
  styleUrls: ['./execution-task.component.css'],
})
export class ExecutionTaskComponent implements OnInit {
  
  executionTaskForm!: FormGroup;
  tasks: Task[] = [];
  appareils: Appareil[] = [];
  methodes: Methode[] = [];
  parametres: Parametre[] = [];
  executionTimes: string[] = ['1h', '2h', '3h', '4h', '5h'];
  userName: string = '';

  // List of Executions


  constructor(
    private fb: FormBuilder,
    private executionTaskService: ExecutionTaskService,
    private taskService: ServicesService,
    private methodeService: MethodeService,
    private appareilService: AppareilService,
    private parametreService: ParametreService,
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

    

  
     // Subscribe to changes on the methodeId control to filter appareils
     this.executionTaskForm.get('methodeId')?.valueChanges.subscribe((methodeId) => {
      if (methodeId) {
        this.appareilService.getAppareilsByMethode(methodeId).subscribe({
          next: (data) => {
            this.appareils = data;
            // Optionally clear the appareilId control if needed
            this.executionTaskForm.get('appareilId')?.setValue('');
          },
          error: (error) => {
            console.error('Error filtering appareils by methode:', error);
            Swal.fire('Error', 'Failed to load appareils for the selected méthode', 'error');
          },
        });
      } else {
        // If no méthode is selected, reload all appareils
        this.loadAppareils();
      }
    });
    this.loadMethodes();
    this.loadParametres();
   
    this.loadTasks();
  }

  initializeForm(): void {
    this.executionTaskForm = this.fb.group({
      taskId: ['', Validators.required],
      methodeId: ['', Validators.required],
      parametreId: ['', Validators.required],
      appareilId: ['', Validators.required],
      constatation: ['', Validators.required],
      executionTime: ['', Validators.required],
      user: [''],
    });
  }

  onSubmit(): void {
    if (this.executionTaskForm.valid) {
      this.executionTaskForm.patchValue({ user: this.userName });
      this.executionTaskService.createExecution(this.executionTaskForm.value).subscribe({
        next: (response) => {
          console.log('Execution Created:', response);
          Swal.fire('Success', 'Execution successfully created!', 'success');
          this.router.navigate(['/pv', response.idWorkOrder]); // Redirect to PVComponent
        },
        error: (error) => {
          console.error('Execution Error:', error);
          // Check if error status is 400 and error message contains "expired"
          if (error.status === 400 && error.error && error.error.toLowerCase().includes('expired')) {
            Swal.fire('Error', 'The validity date of this appareil is expired', 'error');
          } else {
            Swal.fire('Error', 'Failed to create execution', 'error');
          }
        }
      });
    }
  }

  // Load all executions to display in the table
 
 

  loadTasks(): void {
    this.taskService.getActiveTasks().subscribe(
      (tasks) => (this.tasks = tasks),
      (error) => console.error('Error loading tasks:', error)
    );
  }

  loadMethodes(): void {
    this.methodeService.getAllMethodes().subscribe(
      (methodes) => (this.methodes = methodes),
      (error) => console.error('Error loading methodes:', error)
    );
  }

  loadParametres(): void {
    this.parametreService.getAllParametres().subscribe(
      (parametres) => (this.parametres = parametres),
      (error) => console.error('Error loading parametres:', error)
    );
  }

  loadAppareils(): void {
    this.appareilService.getAllAppareils().subscribe(
      (appareils) => (this.appareils = appareils),
      (error) => console.error('Error loading appareils:', error)
    );
  }
}
