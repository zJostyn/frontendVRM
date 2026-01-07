import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController, ToastController } from '@ionic/angular';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AppointmentsService } from 'src/app/services/appointments.service';

@Component({
  selector: 'app-request-appointment',
  templateUrl: './request-appointment.component.html',
  styleUrls: ['./request-appointment.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, ReactiveFormsModule]
})
export class RequestAppointmentComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private modalCtrl: ModalController,
    private apptService: AppointmentsService,
    private toastCtrl: ToastController // Inyectar ToastController
  ) {
    this.form = this.fb.group({
      marca: ['', Validators.required],
      modelo: ['', Validators.required],
      placa: ['', Validators.required],
      anio: ['', [Validators.required, Validators.min(1900)]],
      tipoServicio: ['Mantenimiento General', Validators.required],
      descripcion: ['', Validators.required],
      fechaCita: ['', Validators.required] // Usaremos datetime de Ionic
    });
  }

  close() { this.modalCtrl.dismiss(); }

  async guardar() {
    if (this.form.valid) {
      // Estructurar datos para el backend (agrupar vehiculo)
      const f = this.form.value;
      const data = {
        vehiculo: {
          marca: f.marca,
          modelo: f.modelo,
          placa: f.placa,
          anio: f.anio
        },
        tipoServicio: f.tipoServicio,
        descripcion: f.descripcion,
        fechaCita: f.fechaCita
      };

      this.apptService.create(data).subscribe({
        next: async () => {
          // Mostrar notificación de éxito
          const toast = await this.toastCtrl.create({
            message: 'Cita agendada correctamente',
            duration: 2000,
            color: 'success',
            position: 'top'
          });
          toast.present();

          this.modalCtrl.dismiss({ reload: true });
        },
        error: async (err) => {
          console.error(err);
          // Mostrar error
          const toast = await this.toastCtrl.create({
            message: 'Error al agendar la cita',
            duration: 2000,
            color: 'danger',
            position: 'bottom'
          });
          toast.present();
        }
      });
    }
  }
}