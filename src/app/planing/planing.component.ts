import { Component, OnInit } from '@angular/core';
import { ServicesService } from '../task/services.service';
import { Task } from '../task/task.model';
import Swal from 'sweetalert2';

/**
 * Represents the creation of a plan, which includes:
 * - planName, dateDebut, dateFin
 * - selection of tasks with status "Inactive"
 *
 * On "Create Plan" click, you send the plan data + selected tasks to the backend.
 */
@Component({
  selector: 'app-planing',
  templateUrl: './planing.component.html',
  styleUrls: ['./planing.component.css']
})
export class PlaningComponent implements OnInit {

  // Plan info
  planName: string = '';
  dateDebut: string = '';
  dateFin: string = '';

  // List of tasks loaded (status = "Inactive")
  tasks: Task[] = [];

  // Array of selected task IDs (via checkboxes)
  selectedTaskIds: number[] = [];

  constructor(
    private servicesService: ServicesService
  ) { }

  ngOnInit(): void {
    // Load only tasks that are "Inactive"
    this.loadInactiveTasks();
  }

  /**
   * Calls a method in ServicesService that loads tasks with status "Inactive".
   */
  loadInactiveTasks(): void {
    this.servicesService.getInactiveTasks().subscribe({
      next: (data) => {
        this.tasks = data;
        console.log('Loaded Inactive Tasks:', this.tasks);
      },
      error: (error) => {
        console.error('Error loading inactive tasks:', error);
        Swal.fire('Error', 'Unable to load inactive tasks.', 'error');
      }
    });
  }

  /**
   * Tracks the selection/deselection of a task (checkbox).
   * If the ID is already in selectedTaskIds, remove it; otherwise add it.
   */
  toggleTaskSelection(taskId: number): void {
    const index = this.selectedTaskIds.indexOf(taskId);
    if (index >= 0) {
      this.selectedTaskIds.splice(index, 1);
    } else {
      this.selectedTaskIds.push(taskId);
    }
  }

  /**
   * Gathers plan data + selected tasks, and sends to backend to create the plan.
   * Example: you might call planingService.createPlan(...) or a dedicated endpoint.
   */
  createPlan(): void {
    // Basic validation
    if (!this.planName || !this.dateDebut || !this.dateFin) {
      Swal.fire('Error', 'Please fill all fields: planName, dateDebut, dateFin', 'error');
      return;
    }
    if (this.selectedTaskIds.length === 0) {
      Swal.fire('Warning', 'No tasks selected!', 'warning');
      return;
    }

    // Build the payload
    const payload = {
      planName: this.planName,
      dateDebut: this.dateDebut,
      dateFin: this.dateFin,
      taskIds: this.selectedTaskIds
    };

    // For demonstration, we just log it
    console.log('Creating plan with:', payload);

    // TODO: Actually call the backend endpoint here, e.g.:
    /*
    this.planingService.createPlaning(payload).subscribe({
      next: (plan) => {
        Swal.fire('Success', `Plan "${plan.planName}" created with ID ${plan.idPlaning}`, 'success');
        // Optionally reset fields
        this.planName = '';
        this.dateDebut = '';
        this.dateFin = '';
        this.selectedTaskIds = [];
      },
      error: (err) => {
        console.error('Error creating plan:', err);
        Swal.fire('Error', 'Failed to create plan', 'error');
      }
    });
    */
  }
}

