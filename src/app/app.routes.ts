import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { TaskBoardComponent } from './components/task-board/task-board';
import { MyTasksComponent } from './components/my-tasks/my-tasks';
import { TeamComponent } from './components/team/team';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'tasks', component: TaskBoardComponent },
  { path: 'my-tasks', component: MyTasksComponent },
  { path: 'team', component: TeamComponent },
];