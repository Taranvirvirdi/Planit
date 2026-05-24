import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService, Task } from '../../services/task';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit {
  
  public stats = { total: 0, inProgress: 0, done: 0, overdue: 0, pending: 0 };

  recentTasks: Task[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.taskService.getTasks().subscribe(tasks => {
      this.stats = this.taskService.getStats();
      this.recentTasks = tasks.slice(0, 5);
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