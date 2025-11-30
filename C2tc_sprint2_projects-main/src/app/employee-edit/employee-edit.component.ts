import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { EmployeeService } from '../services/employee.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-employee-edit',
  templateUrl: './employee-edit.component.html'
})
export class EmployeeEditComponent implements OnInit {
  id!: number;
  form = this.fb.group({
    name: ['', Validators.required],
    salary: [0, [Validators.required]]
  });

  constructor(private fb: FormBuilder, private empService: EmployeeService, private route: ActivatedRoute, private router: Router, private snack: MatSnackBar) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.empService.getById(this.id).subscribe({
      next: data => this.form.patchValue(data),
      error: () => this.snack.open('Failed to load', 'Close', { duration: 3000 })
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.empService.update(this.id, this.form.value).subscribe({
      next: () => { this.snack.open('Updated', 'Close', { duration: 2000 }); this.router.navigate(['/employees']); },
      error: () => this.snack.open('Update failed', 'Close', { duration: 3000 })
    });
  }
}
