import { Component, OnInit } from '@angular/core';
import { CalendarOptions } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { Task } from '../task/task.model';
import { ServicesService } from '../task/services.service';
import { KeycloakService } from 'keycloak-angular';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {
  tasks: Task[] = [];
  calendarEvents: any[] = [];
  selectedTask: Task | null = null;
  userName: string = '';

  calendarOptions: CalendarOptions = {
    initialView: 'dayGridMonth',
    plugins: [dayGridPlugin, interactionPlugin],
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,dayGridWeek,dayGridDay',
    },
    events: [],
    eventClick: (info) => this.handleEventClick(info),
  };

  constructor(
    private taskService: ServicesService,
    private keycloakService: KeycloakService
  ) {}

  async ngOnInit(): Promise<void> {
    if (await this.keycloakService.isLoggedIn()) {
      const profile = await this.keycloakService.loadUserProfile();
      this.userName = profile.username || 'Unknown User';
    }
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe(
      (tasks: Task[]) => {
        this.tasks = tasks;
        this.refreshCalendar();
      },
      (error) => console.error('Error loading tasks:', error)
    );
  }

  /**
   * Build calendar events from the tasks array and update the calendar options.
   */
  refreshCalendar(): void {
    this.calendarEvents = this.tasks.map((task: Task) => ({
      id: task.idTask.toString(),
      title: `${task.docRef} - ${task.bonComande}`,
      start: new Date(task.dateCreation).toISOString(),
      color: task.status === 'Active' ? '#28a745' : '#dc3545',
      extendedProps: { task },
    }));
    this.calendarOptions.events = this.calendarEvents;
  }

  handleEventClick(info: any): void {
    const clickedTask: Task = info.event.extendedProps.task;

    if (clickedTask.status === 'Active') {
      Swal.fire('Info', 'This task is already active.', 'info');
      return;
    }

    Swal.fire({
      title: `Activate Task: ${clickedTask.objet}`,
      text: 'Do you want to mark this task as active?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Yes, Activate',
    }).then((result) => {
      if (result.isConfirmed) {
        this.activateTask(clickedTask);
      }
    });
  }

  /**
   * Calls the service to update the task status. On success, updates the local tasks
   * array and refreshes the calendar.
   */
  activateTask(task: Task): void {
    this.taskService.updateTaskStatus(task.idTask, { status: 'Active', modifiedBy: this.userName }).subscribe(
      (updatedTask: Task) => {
        Swal.fire('Success', 'Task has been activated!', 'success');
        // Update the local tasks array: replace the old task with the updated task.
        this.tasks = this.tasks.map(t => t.idTask === updatedTask.idTask ? updatedTask : t);
        // Refresh the calendar events based on the updated tasks array.
        this.refreshCalendar();
      },
      (error) => {
        console.error('Error activating task:', error);
        Swal.fire('Error', 'Failed to activate task. Task might already be active.', 'error');
      }
    );
  }
}
