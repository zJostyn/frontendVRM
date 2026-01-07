import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RepuestosService {
  private URL = environment.server + 'repuestos';

  constructor(private http: HttpClient) { }

  getRepuestos() {
    return this.http.get(this.URL);
  }
  createRepuesto(data: any) {
    return this.http.post(this.URL, data);
  }

  updateRepuesto(id: string, data: any) {
    return this.http.put(`${this.URL}/${id}`, data);
  }

  deleteRepuesto(id: string) {
    return this.http.delete(`${this.URL}/${id}`);
  }
}