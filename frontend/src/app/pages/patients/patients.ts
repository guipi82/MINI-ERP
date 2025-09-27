
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { PatientService, Patient } from '../../services/patient';

@Component({
  selector: 'app-patients',
  imports: [CommonModule, FormsModule],
  template: `
    <h1>Patientenverwaltung</h1>

    <!-- Formular zum Anlegen -->
    <form (ngSubmit)="onSubmit()" #patientForm="ngForm">
      <input type="text" placeholder="Vorname" [(ngModel)]="newPatient.firstName" name="firstName" required />
      <input type="text" placeholder="Nachname" [(ngModel)]="newPatient.lastName" name="lastName" required />
      <input type="date" [(ngModel)]="newPatient.dob" name="dob" required />
      <input type="text" placeholder="Versicherungsnummer" [(ngModel)]="newPatient.insuranceId" name="insuranceId" required />
      <button type="submit">Hinzufügen</button>
    </form>

    <hr />

    <!-- Liste der Patienten -->
    <ul>
      <li *ngFor="let p of patients">
        {{ p.firstName }} {{ p.lastName }} ({{ p.insuranceId }})
      </li>
    </ul>
  `
})
export class PatientsComponent implements OnInit {
  patients: Patient[] = [];
  newPatient: Patient = { firstName: '', lastName: '', dob: '', insuranceId: '' };
  loading = true;

  constructor(private svc: PatientService) {}
  
  
  ngOnInit() {
/*     this.svc.list().subscribe({
      next: ps => { this.patients = ps; this.loading = false; },
      error: _  => { this.loading = false; }
    }); */  
    this.loadPatients(); 
  }
  loadPatients() {
    this.svc.getPatients().subscribe(data=>this.patients=data);
  }

  onSubmit() {
    this.svc.addPatient(this.newPatient).subscribe(p => {
      this.patients.push(p);
      this.newPatient = { firstName: '', lastName: '', dob: '', insuranceId: '' };
    });   
 }
}