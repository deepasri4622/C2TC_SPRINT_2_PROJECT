# Sprint-2: Employee Frontend (Angular) - Full Project Ready for GitHub

This repository is a full Angular frontend (Sprint-2) meant to connect with the Sprint-1 backend.
It expects the backend to run at: http://localhost:8080/employee

## How to run locally

1. Ensure Node.js and npm are installed.
2. Install Angular CLI if you want to run with `ng serve`:
   ```bash
   npm install -g @angular/cli
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the app:
   ```bash
   ng serve --open
   ```
5. The app will run at http://localhost:4200 and call backend endpoints like:
   - GET /employee/getAll
   - GET /employee/get/{id}
   - POST /employee/add
   - PUT /employee/update/{id}
   - DELETE /employee/delete/{id}

## What is included
- Angular app (components, services, routing)
- Angular Material integration
- Environment files with `apiBaseUrl`
- README and .gitignore

Customize `src/environments/environment.ts` to change the backend URL.
