import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth-guard';
import { AdminGuard } from './guards/admin-guard';

export const routes: Routes = [
  { 
    path: '', 
    loadComponent: () => import('./components/home/home').then(m => m.Home)
  },
  { 
    path: 'login', 
    loadComponent: () => import('./components/login/login').then(m => m.Login)
  },
  { 
    path: 'register', 
    loadComponent: () => import('./components/register/register').then(m => m.Register)
  },
  { 
    path: 'admin-dashboard', 
    loadComponent: () => import('./components/admin-dashboard/admin-dashboard').then(m => m.AdminDashboard),
    canActivate: [AuthGuard, AdminGuard]
  },
  { 
    path: 'student-dashboard', 
    loadComponent: () => import('./components/student-dashboard/student-dashboard').then(m => m.StudentDashboard),
    canActivate: [AuthGuard]
  },
  { path: '**', redirectTo: '' }
];