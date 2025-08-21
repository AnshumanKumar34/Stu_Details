import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing-module';

// ✅ Import standalone components
import { App } from './app';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { StudentDashboard } from './components/student-dashboard/student-dashboard';
import { Navbar } from './components/navbar/navbar';

import { AuthInterceptor } from './interceptors/auth-interceptor';

@NgModule({
  declarations: [],   // ✅ keep empty because all components are standalone
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    CommonModule,

    // ✅ standalone components go here
    App,
    Home,
    Login,
    Register,
    AdminDashboard,
    StudentDashboard,
    Navbar
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [App]   // ✅ bootstrap with standalone root component
})
export class AppModule { }
