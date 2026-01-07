import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms'; // Necesitas importar ReactiveFormsModule en el module de esta pagina
import { AuthService } from '../../../services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonicModule, FormsModule, CommonModule, ReactiveFormsModule, RouterLink],

})
export class LoginPage implements OnInit {
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    // Inicializar formulario
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit() {}

  onLogin() {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe({
        next: (res: any) => {
          // El backend nos devuelve el objeto "user" con el "role"
          const role = res.user.role;
          
          // Guardamos el rol en localStorage para usarlo en los Guards (seguridad visual)
          localStorage.setItem('userRole', role);

          // Redirección según el rol
          if (role === 'admin') {
            this.router.navigate(['/dashboard/admin']);
          } else if (role === 'mecanico') {
            this.router.navigate(['/dashboard/mecanico']);
          } else {
            this.router.navigate(['/dashboard/cliente']);
          }
        },
        error: (err) => {
          console.error(err);
          // Un Toast es más bonito que un alert, pero por ahora un alert sirve
          alert('Error: Credenciales incorrectas');
        }
      });
    }
  }
}