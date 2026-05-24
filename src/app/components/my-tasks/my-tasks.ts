import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService, Task } from '../../services/task';

@Component({
  selector: 'app-my-tasks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-tasks.html',
  styleUrl: './my-tasks.scss'
})
export class MyTasksComponent implements OnInit {
  tasks: Task[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks.filter(t => t.assigneeInitials === 'AR');
    });
  }

  getStatusLabel(status: string) {
    if (status === 'inprogress') return 'In Progress';
    if (status === 'done') return 'Completed';
    return 'Pending';
  }

  getStatusClass(status: string) {
    return {
      'badge-pending': status === 'pending',
      'badge-inprogress': status === 'inprogress',
      'badge-done': status === 'done'
    };
  }
}