import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Task {
  id: number;
  title: string;
  description: string;
  assignee: string;
  assigneeInitials: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'inprogress' | 'done';
  due: string;
  progress: number;
}

@Injectable({ providedIn: 'root' })
export class TaskService {

  private roleSubject = new BehaviorSubject<'manager' | 'employee'>('manager');
  role$ = this.roleSubject.asObservable();

  setRole(role: 'manager' | 'employee') {
    this.roleSubject.next(role);
  }

  getRole() {
    return this.roleSubject.value;
  }

  private tasks: Task[] = [
    { id:1, title:'Set up Angular project structure', description:'Initialize with modules and routing', assignee:'Alex R.', assigneeInitials:'AR', priority:'high', status:'done', due:'2025-05-10', progress:100 },
    { id:2, title:'Design task dashboard UI', description:'Wireframe and implement layout', assignee:'Priya N.', assigneeInitials:'PR', priority:'high', status:'done', due:'2025-05-14', progress:100 },
    { id:3, title:'Implement HTTP Client service', description:'Angular services to consume REST APIs', assignee:'Alex R.', assigneeInitials:'AR', priority:'medium', status:'done', due:'2025-05-16', progress:100 },
    { id:4, title:'Build task assignment form', description:'Reactive form with validation', assignee:'Sara R.', assigneeInitials:'SR', priority:'high', status:'inprogress', due:'2025-05-22', progress:65 },
    { id:5, title:'Integrate Spring Boot APIs', description:'Connect frontend to backend endpoints', assignee:'Jake M.', assigneeInitials:'JM', priority:'high', status:'inprogress', due:'2025-05-24', progress:40 },
    { id:6, title:'Add real-time status updates', description:'Polling for live updates', assignee:'Tom K.', assigneeInitials:'TK', priority:'medium', status:'inprogress', due:'2025-05-26', progress:20 },
    { id:7, title:'Implement task filtering', description:'Filter by status, priority, assignee', assignee:'Sara R.', assigneeInitials:'SR', priority:'medium', status:'inprogress', due:'2025-05-27', progress:50 },
    { id:8, title:'Write unit tests', description:'Jasmine/Karma test suite', assignee:'Alex R.', assigneeInitials:'AR', priority:'medium', status:'inprogress', due:'2025-05-30', progress:15 },
    { id:9, title:'Create employee dashboard view', description:'Separate view for employee role', assignee:'Priya N.', assigneeInitials:'PR', priority:'low', status:'pending', due:'2025-06-01', progress:0 },
    { id:10, title:'Add authentication guard', description:'Angular route guards for roles', assignee:'Jake M.', assigneeInitials:'JM', priority:'high', status:'pending', due:'2025-06-03', progress:0 },
    { id:11, title:'Deploy to production', description:'CI/CD pipeline setup', assignee:'Tom K.', assigneeInitials:'TK', priority:'medium', status:'pending', due:'2025-06-10', progress:0 },
    { id:12, title:'Documentation & README', description:'Write project documentation', assignee:'Sara R.', assigneeInitials:'SR', priority:'low', status:'pending', due:'2025-06-12', progress:0 },
  ];

  private tasksSubject = new BehaviorSubject<Task[]>(this.tasks);
  tasks$ = this.tasksSubject.asObservable();

  getTasks() { return this.tasksSubject.asObservable(); }

  addTask(task: Omit<Task, 'id'>) {
    const newTask = { ...task, id: Date.now() };
    this.tasks = [...this.tasks, newTask];
    this.tasksSubject.next(this.tasks);
  }

  updateStatus(id: number, status: Task['status']) {
    this.tasks = this.tasks.map(t =>
      t.id === id ? { ...t, status, progress: status === 'done' ? 100 : status === 'pending' ? 0 : t.progress } : t
    );
    this.tasksSubject.next(this.tasks);
  }

  getStats() {
    const today = new Date().toISOString().split('T')[0];
    return {
      total: this.tasks.length,
      inProgress: this.tasks.filter(t => t.status === 'inprogress').length,
      done: this.tasks.filter(t => t.status === 'done').length,
      overdue: this.tasks.filter(t => t.status !== 'done' && t.due < today).length,
      pending: this.tasks.filter(t => t.status === 'pending').length,
    };
  }
}