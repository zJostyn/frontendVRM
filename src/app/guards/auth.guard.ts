import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  
  constructor(private router: Router) {}

  canActivate(): boolean {
    // Verificamos si hay un rol guardado (señal de que hizo login)
    // Nota: La seguridad real la da el Backend con la cookie, esto es solo UX
    const role = localStorage.getItem('userRole');

    if (role) {
      return true; // Puede pasar
    } else {
      this.router.navigate(['/login']); // Lo mandamos al login
      return false;
    }
  }
}