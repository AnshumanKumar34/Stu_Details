import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentService } from '../../services/student';
import { AuthService } from '../../services/auth';
import { Student, Course, Department } from '../../models/student';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.html',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  styleUrls: ['./student-dashboard.css']
})
export class StudentDashboard implements OnInit {
  student: Student | null = null;
  editForm: FormGroup;
  isEditing: boolean = false;
  isLoading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';
  
  courses = Object.values(Course);
  departments = Object.values(Department);

  constructor(
    private studentService: StudentService,
    private authService: AuthService,
    private fb: FormBuilder
  ) {
    this.editForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      password: [''],
      course: ['', Validators.required],
      department: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadStudentProfile();
  }

  loadStudentProfile(): void {
    this.isLoading = true;
    const currentUser = this.authService.getCurrentUser();
    
    if (currentUser) {
      this.studentService.getStudentByEmail(currentUser.email).subscribe({
        next: (student) => {
          this.student = student;
          this.editForm.patchValue({
            name: student.name,
            phone: student.phone,
            course: student.course,
            department: student.department
          });
          this.isLoading = false;
        },
        error: (error) => {
          this.errorMessage = 'Failed to load profile';
          this.isLoading = false;
          console.error('Error loading profile:', error);
        }
      });
    }
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
    if (!this.isEditing) {
      // Reset form when canceling edit
      this.editForm.patchValue({
        name: this.student?.name,
        phone: this.student?.phone,
        password: '',
        course: this.student?.course,
        department: this.student?.department
      });
    }
  }

  onSubmit(): void {
    if (this.editForm.valid && this.student) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';

      const formData = this.editForm.value;
      const updatedStudent: Student = {
        ...this.student,
        name: formData.name,
        phone: formData.phone,
        course: formData.course,
        department: formData.department
      };

      // Only include password if it was changed
      if (formData.password) {
        updatedStudent.password = formData.password;
      }

      this.studentService.updateStudent(updatedStudent).subscribe({
        next: (student) => {
          this.student = student;
          this.isEditing = false;
          this.isLoading = false;
          this.successMessage = 'Profile updated successfully!';
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => {
          this.errorMessage = 'Failed to update profile';
          this.isLoading = false;
          console.error('Update error:', error);
        }
      });
    }
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.editForm.patchValue({
      name: this.student?.name,
      phone: this.student?.phone,
      password: '',
      course: this.student?.course,
      department: this.student?.department
    });
  }
}