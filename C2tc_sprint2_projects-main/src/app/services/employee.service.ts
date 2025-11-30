import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) { }

  getAll(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.baseUrl}/getAll`);
  }

  getById(id: number) {
    return this.http.get<Employee>(`${this.baseUrl}/get/${id}`);
  }

  add(employee: Employee) {
    return this.http.post<Employee>(`${this.baseUrl}/add`, employee);
  }

  update(id: number, employee: Employee) {
    return this.http.put<Employee>(`${this.baseUrl}/update/${id}`, employee);
  }

  delete(id: number) {
    return this.http.delete(`${this.baseUrl}/delete/${id}`, { responseType: 'text' as 'json' });
  }
}
