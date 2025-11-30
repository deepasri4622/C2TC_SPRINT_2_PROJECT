import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../services/employee.service';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-employee-view',
  templateUrl: './employee-view.component.html'
})
export class EmployeeViewComponent implements OnInit {
  employee: any = null;
  id!: number;

  constructor(private empService: EmployeeService, private route: ActivatedRoute, private snack: MatSnackBar) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.empService.getById(this.id).subscribe({
      next: data => this.employee = data,
      error: () => this.snack.open('Failed to load', 'Close', { duration: 3000 })
    });
  }
}
