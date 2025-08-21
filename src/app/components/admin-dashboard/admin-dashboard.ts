import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../services/student';
import { Student } from '../../models/student';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.html',
  standalone: true,
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  styleUrls: ['./admin-dashboard.css']
})
export class AdminDashboard implements OnInit {
  students: Student[] = [];
  filteredStudents: Student[] = [];
  searchTerm: string = '';
  searchType: string = 'name';
  isLoading: boolean = false;
  errorMessage: string = '';
  selectedStudent: Student | null = null;
  isEditModalOpen: boolean = false;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadAllStudents();
  }

  loadAllStudents(): void {
    this.isLoading = true;
    this.studentService.getAllStudents().subscribe({
      next: (students) => {
        this.students = students;
        this.filteredStudents = students;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load students';
        this.isLoading = false;
        console.error('Error loading students:', error);
      }
    });
  }

  search(): void {
    if (!this.searchTerm.trim()) {
      this.filteredStudents = this.students;
      return;
    }

    if (this.searchType === 'name') {
      this.studentService.searchByName(this.searchTerm).subscribe({
        next: (students) => {
          this.filteredStudents = students;
        },
        error: (error) => {
          this.errorMessage = 'Search failed';
          console.error('Search error:', error);
        }
      });
    } else if (this.searchType === 'rollNumber') {
      const rollNumber = parseInt(this.searchTerm);
      if (!isNaN(rollNumber)) {
        this.studentService.searchByRollNumber(rollNumber).subscribe({
          next: (student) => {
            this.filteredStudents = student ? [student] : [];
          },
          error: (error) => {
            this.errorMessage = 'Search failed';
            console.error('Search error:', error);
          }
        });
      }
    }
  }

  deleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id).subscribe({
        next: () => {
          this.students = this.students.filter(s => s.id !== id);
          this.filteredStudents = this.filteredStudents.filter(s => s.id !== id);
        },
        error: (error) => {
          this.errorMessage = 'Failed to delete student';
          console.error('Delete error:', error);
        }
      });
    }
  }

  openEditModal(student: Student): void {
    this.selectedStudent = { ...student };
    this.isEditModalOpen = true;
  }

  closeEditModal(): void {
    this.isEditModalOpen = false;
    this.selectedStudent = null;
  }

  updateStudent(updatedStudent: Student): void {
    this.studentService.updateStudent(updatedStudent).subscribe({
      next: (student) => {
        const index = this.students.findIndex(s => s.id === student.id);
        if (index !== -1) {
          this.students[index] = student;
          this.filteredStudents = [...this.students];
        }
        this.closeEditModal();
      },
      error: (error) => {
        this.errorMessage = 'Failed to update student';
        console.error('Update error:', error);
      }
    });
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.filteredStudents = this.students;
  }
}