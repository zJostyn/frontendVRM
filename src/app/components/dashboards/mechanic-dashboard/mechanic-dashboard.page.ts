import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';
import { AppointmentsService } from 'src/app/services/appointments.service';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-mechanic-dashboard',
  templateUrl: './mechanic-dashboard.page.html',
  styleUrls: ['./mechanic-dashboard.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule]
})
export class MechanicDashboardPage implements OnInit {
  citas: any[] = [];

  constructor(
    private apptService: AppointmentsService,
    private toastCtrl: ToastController,
    private authService: AuthService,
     private router: Router
  ) { }

  ngOnInit() {
    this.cargarCitas();
  }

  cargarCitas() {
    this.apptService.getAll().subscribe({
      next: (res: any) => this.citas = res.data,
      error: (e) => console.error(e)
    });
  }

  cambiarEstado(cita: any) {
    let nuevoEstado = '';
    
    // Flujo simple de estado: Pendiente -> En Proceso -> Terminada
    if (cita.estado === 'pendiente') nuevoEstado = 'en_proceso';
    else if (cita.estado === 'en_proceso') nuevoEstado = 'terminada';
    else return;

    this.apptService.update(cita._id, { estado: nuevoEstado }).subscribe({
      next: async () => {
        const toast = await this.toastCtrl.create({
          message: `Estado actualizado a: ${nuevoEstado.replace('_', ' ')}`,
          duration: 2000,
          color: 'primary'
        });
        toast.present();
        this.cargarCitas(); // Recargar lista
      }
    });
  }

  logout() {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/login']);
    });
  }
}