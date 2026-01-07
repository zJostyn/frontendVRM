import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms'; // Necesitas importar ReactiveFormsModule en el module de esta pagina
import { AuthService } from '../../../services/auth.service';
import { Router, RouterLink } from '@angular/router';
import { IonicModule, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ErrorAlertComponent } from '../../modals/error-alert/error-alert.component';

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
    private router: Router,
    private modalCtrl: ModalController
  ) {
    // Inicializar formulario
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit() { }

  onLogin() {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe({
        next: async (res: any) => {
          const role = res.user.role;

          // Guardamos el rol en localStorage para usarlo en los Guards
          localStorage.setItem('userRole', role);

          // Redirección según el rol
          if (role === 'admin') {
            this.router.navigate(['/dashboard/admin']);
          } else if (role === 'mecanico') {
            localStorage.removeItem('userRole');

            const modal = await this.modalCtrl.create({
              component: ErrorAlertComponent,
              cssClass: 'my-custom-modal-css',
              componentProps: {
                titulo: 'Acceso Restringido',
                mensaje: `El usuario <b>${res.user.email}</b> tiene rol de <b>${role.toUpperCase()}</b>. <br><br>Tiene que utilizar la aplicación designada para su rol.`
              }
            });
            await modal.present();
          } else {
            this.router.navigate(['/dashboard/cliente']);
          }
        },
        error: async (err) => {
          console.error(err);
          const modal = await this.modalCtrl.create({
            component: ErrorAlertComponent,
            cssClass: 'my-custom-modal-css',
            componentProps: {
              titulo: 'Error de Acceso',
              mensaje: err.error.error
            }
          });
          await modal.present();
        }
      });
    }
  }
}