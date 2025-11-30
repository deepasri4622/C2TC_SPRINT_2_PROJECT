import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
  <mat-toolbar color="primary">
    <span>Employee Management - Sprint 2</span>
    <span style="flex:1 1 auto"></span>
    <button mat-button routerLink="/employees">Employees</button>
    <button mat-button routerLink="/employees/add">Add</button>
  </mat-toolbar>
  <div style="padding:16px">
    <router-outlet></router-outlet>
  </div>
  `
})
export class AppComponent { }
