import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class NavbarComponent implements OnInit {
  role: 'manager' | 'employee' = 'manager';

  constructor(public taskService: TaskService) {}

  ngOnInit() {
    this.taskService.role$.subscribe(r => {
      this.role = r;
    });
  }

  setRole(r: 'manager' | 'employee') {
    this.role = r;
    this.taskService.setRole(r);
  }

  get userName() { return this.role === 'manager' ? 'Alex R.' : 'Priya N.'; }
  get userInitials() { return this.role === 'manager' ? 'AR' : 'PR'; }
}