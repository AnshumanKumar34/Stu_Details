import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  getStudentByEmail(email: string): Observable<Student> {
    return this.http.get<Student>(`${this.apiUrl}/students/email/${email}`);
  }

  registerStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(`${this.apiUrl}/students/register`, student);
  }

  updateStudent(student: Student): Observable<Student> {
    return this.http.put<Student>(`${this.apiUrl}/students/update`, student);
  }

  // Admin methods
  getAllStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(`${this.apiUrl}/admin/all`);
  }

  searchByName(name: string): Observable<Student[]> {
    return this.http.get<Student[]>(`${this.apiUrl}/admin/search/name?name=${name}`);
  }

  searchByRollNumber(rollNumber: number): Observable<Student> {
    return this.http.get<Student>(`${this.apiUrl}/admin/search/roll?rollNumber=${rollNumber}`);
  }

  deleteStudent(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/admin/delete/${id}`);
  }
}