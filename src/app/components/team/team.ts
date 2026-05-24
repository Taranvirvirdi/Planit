import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService, Task } from '../../services/task';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './team.html',
  styleUrl: './team.scss'
})
export class TeamComponent implements OnInit {
  tasks: Task[] = [];

  members = [
    { name: 'Alex R.', initials: 'AR', role: 'Project Lead' },
    { name: 'Sara R.', initials: 'SR', role: 'Frontend Dev' },
    { name: 'Jake M.', initials: 'JM', role: 'Backend Dev' },
    { name: 'Priya N.', initials: 'PR', role: 'UI/UX Dev' },
    { name: 'Tom K.', initials: 'TK', role: 'DevOps' },
  ];

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  getActiveTasks(initials: string) {
    return this.tasks.filter(t => t.assigneeInitials === initials && t.status !== 'done').length;
  }

  getCompletedTasks(initials: string) {
    return this.tasks.filter(t => t.assigneeInitials === initials && t.status === 'done').length;
  }

  getWorkload(initials: string) {
    const total = this.tasks.filter(t => t.assigneeInitials === initials).length;
    const active = this.getActiveTasks(initials);
    return total ? Math.round((active / total) * 100) : 0;
  }
}