import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController, ToastController } from '@ionic/angular';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.component.html',
  styleUrls: ['./edit-profile.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule]
})
export class EditProfileComponent implements OnInit {
  @Input() user: any; // Recibimos los datos actuales
  form: FormGroup;

  constructor(
    private modalCtrl: ModalController,
    private fb: FormBuilder,
    private authService: AuthService,
    private toastCtrl: ToastController
  ) {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit() {
    if (this.user) {
      this.form.patchValue({
        nombre: this.user.nombre,
        email: this.user.email
      });
    }
  }

  close() { this.modalCtrl.dismiss(); }

  async guardar() {
    if (this.form.valid) {
      this.authService.updateProfile(this.form.value).subscribe({
        next: async (res: any) => {
          const toast = await this.toastCtrl.create({
            message: 'Perfil actualizado correctamente',
            duration: 2000,
            color: 'success'
          });
          toast.present();
          this.modalCtrl.dismiss({ reload: true }); // Avisamos que recargue
        },
        error: async (err) => {
          const toast = await this.toastCtrl.create({
            message: 'Error al actualizar',
            duration: 2000,
            color: 'danger'
          });
          toast.present();
        }
      });
    }
  }
}