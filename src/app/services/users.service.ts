import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private URL = environment.server + 'users'; 

  constructor(private http: HttpClient) { }

  getAll() {
    return this.http.get(this.URL);
  }

  create(user: any) {
    return this.http.post(this.URL, user);
  }

  update(id: string, user: any) {
    return this.http.put(`${this.URL}/${id}`, user);
  }

  toggleStatus(id: string) {
    return this.http.put(`${this.URL}/${id}/toggle-status`, {});
  }
}