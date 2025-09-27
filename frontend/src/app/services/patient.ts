
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Patient {
  id?: number;
  firstName: string;
  lastName: string;
  dob: string;
  insuranceId: string;
}

@Injectable({ providedIn: 'root' })
export class PatientService {
  private base = '/api/patients';
  constructor(private http: HttpClient) {}

/*   list(q?: string): Observable<Patient[]> {
    const url = q ? `${this.base}?q=${encodeURIComponent(q)}` : this.base;
    return this.http.get<Patient[]>(url);
  } */
/*   create(p: Patient): Observable<Patient> {
    return this.http.post<Patient>(this.base, p);
  } */

  // GET alle Patienten
  getPatients(): Observable<Patient[]> {
    return this.http.get<Patient[]>(this.base);
  }

  // POST neuen Patienten anlegen
  addPatient(patient: Patient): Observable<Patient> {
    return this.http.post<Patient>(this.base, patient);
  }

}