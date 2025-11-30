import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../services/employee.service';
import { Employee } from '../models/employee.model';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html'
})
export class EmployeeListComponent implements OnInit {
  displayedColumns: string[] = ['id','name','salary','actions'];
  dataSource: Employee[] = [];

  constructor(private empService: EmployeeService, private router: Router, private snack: MatSnackBar) { }

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.empService.getAll().subscribe({
      next: data => this.dataSource = data,
      error: err => this.snack.open('Failed to load employees', 'Close', { duration: 3000 })
    });
  }

  view(id: number) {
    this.router.navigate(['/employees/view', id]);
  }

  edit(id: number) {
    this.router.navigate(['/employees/edit', id]);
  }

  deleteEmp(id: number) {
    if (!confirm('Delete this employee?')) return;
    this.empService.delete(id).subscribe({
      next: () => { this.snack.open('Deleted', 'Close', { duration: 2000 }); this.load(); },
      error: () => this.snack.open('Delete failed', 'Close', { duration: 3000 })
    });
  }
}
