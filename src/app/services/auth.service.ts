import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment'; // Asegúrate de tener la URL aquí o ponla directo
import { tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Cambia esto por tu IP local si pruebas en celular real, o localhost si es en navegador
  private URL = 'http://localhost:3000/api/auth';

  // Para saber en toda la app si estoy logueado y qué rol tengo
  private _usuario = new BehaviorSubject<any>(null);
  public usuario$ = this._usuario.asObservable();

  constructor(private http: HttpClient) { }

  login(credentials: any) {
    return this.http.post(`${this.URL}/login`, credentials).pipe(
      tap((res: any) => {
        if (res.success) {
          // Guardamos el usuario en memoria (el token ya está en la cookie seguro)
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
    return this.http.get('http://localhost:3000/api/users/mechanics');
  }

}