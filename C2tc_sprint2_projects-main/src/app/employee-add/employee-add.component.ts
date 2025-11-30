import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { EmployeeService } from '../services/employee.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-employee-add',
  templateUrl: './employee-add.component.html'
})
export class EmployeeAddComponent {
  form = this.fb.group({
    name: ['', Validators.required],
    salary: [0, [Validators.required]]
  });

  constructor(private fb: FormBuilder, private empService: EmployeeService, private router: Router, private snack: MatSnackBar) {}

  submit() {
    if (this.form.invalid) return;
    this.empService.add(this.form.value).subscribe({
      next: () => { this.snack.open('Added', 'Close', { duration: 2000 }); this.router.navigate(['/employees']); },
      error: () => this.snack.open('Add failed', 'Close', { duration: 3000 })
    });
  }
}
