import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AppointmentsService {
  private URL = 'https://backendvrm.onrender.com/api/appointments';

  constructor(private http: HttpClient) { }

  create(data: any) {
    return this.http.post(this.URL, data);
  }

  getAll() {
    return this.http.get(this.URL);
  }

  update(id: string, data: any) {
    return this.http.put(`${this.URL}/${id}`, data);
  }
}