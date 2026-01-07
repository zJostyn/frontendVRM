import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule, RouterModule]
})
export class RegisterPage implements OnInit {
  registerForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private Bx: ToastController
  ) {
    this.registerForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      // Por defecto, todos se registran como clientes por seguridad
      role: ['cliente'] 
    });
  }

  ngOnInit() {}

  async onRegister() {
    if (this.registerForm.valid) {
      this.authService.register(this.registerForm.value).subscribe({
        next: async (res) => {
          // Mostrar éxito
          const toast = await this.Bx.create({
            message: 'Cuenta creada con éxito. ¡Bienvenido!',
            duration: 2000,
            color: 'success',
            position: 'top'
          });
          toast.present();

          // Redirigir al dashboard de cliente
          this.router.navigate(['/dashboard/cliente']);
        },
        error: async (err) => {
          const toast = await this.Bx.create({
            message: err.error.error || 'Error al registrarse',
            duration: 3000,
            color: 'danger',
            position: 'bottom'
          });
          toast.present();
        }
      });
    }
  }
}