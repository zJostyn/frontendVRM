import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment'; // Asegúrate de tener la URL aquí o ponla directo
import { tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private URL = environment.server + 'auth';
  private URLMecanicos = environment.server + 'users/mechanics';

  private _usuario = new BehaviorSubject<any>(null);
  public usuario$ = this._usuario.asObservable();

  constructor(private http: HttpClient) { }

  login(credentials: any) {
    return this.http.post(`${this.URL}/login`, credentials).pipe(
      tap((res: any) => {
        if (res.success) {
          this._usuario.next(res.user);
        }
      })
    );
  }

  register(data: any) {
    return this.http.post(`${this.URL}/register`, data).pipe(
      tap((res: any) => {
        if (res.success) {
          this._usuario.next(res.user);
        }
      })
    );
  }

  logout() {
    return this.http.get(`${this.URL}/logout`).pipe(
      tap(() => {
        this._usuario.next(null);
        localStorage.removeItem('userRole');
      })
    );
  }

  getMe() {
    return this.http.get(`${this.URL}/me`);
  }

  updateProfile(data: any) {
    return this.http.put(`${this.URL}/updatedetails`, data);
  }

  getMechanics() {
    return this.http.get(this.URLMecanicos);
  }

}