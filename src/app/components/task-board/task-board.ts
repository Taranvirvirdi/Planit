import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService, Task } from '../../services/task';

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-board.html',
  styleUrl: './task-board.scss'
})
export class TaskBoardComponent implements OnInit {
  tasks: Task[] = [];
  filter: 'all' | 'high' | 'medium' | 'low' = 'all';
  draggedTaskId: number | null = null;

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  getFilteredTasks(status: string) {
    return this.tasks
      .filter(t => t.status === status)
      .filter(t => this.filter === 'all' || t.priority === this.filter);
  }

  setFilter(f: 'all' | 'high' | 'medium' | 'low') {
    this.filter = f;
  }

  onDragStart(taskId: number) {
    this.draggedTaskId = taskId;
  }

  onDrop(status: 'pending' | 'inprogress' | 'done') {
    if (this.draggedTaskId !== null) {
      this.taskService.updateStatus(this.draggedTaskId, status);
      this.draggedTaskId = null;
    }
  }

  allowDrop(event: DragEvent) {
    event.preventDefault();
  }
}