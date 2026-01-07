import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { OrdersService } from 'src/app/services/orders.service';
import { AppointmentsService } from 'src/app/services/appointments.service';
import { OrderDetailComponent } from 'src/app/components/modals/order-detail/order-detail.component';
import { EditProfileComponent } from 'src/app/components/modals/edit-profile/edit-profile.component';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-client-profile',
  templateUrl: './client-profile.page.html',
  styleUrls: ['./client-profile.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule, FormsModule]
})
export class ClientProfilePage implements OnInit {
  segmento: string = 'citas';
  misOrdenes: any[] = [];
  misCitas: any[] = [];

  userName: string = 'Cliente VRM';
  userEmail: string = '';
  totalGastado: number = 0;
  userData: any = null;

  constructor(
    private ordersService: OrdersService,
    private apptService: AppointmentsService,
    private authService: AuthService,
    private modalCtrl: ModalController,
  ) { }

  ngOnInit() {
    this.cargarDatos();
    this.cargarPerfil();
  }

  cargarPerfil() {
    this.authService.getMe().subscribe({
      next: (res: any) => this.userData = res.data,
      error: (e) => console.error(e)
    });
  }

  async editarPerfil() {
    const modal = await this.modalCtrl.create({
      component: EditProfileComponent,
      componentProps: { user: this.userData }
    });

    await modal.present();

    const { data } = await modal.onWillDismiss();
    if (data && data.reload) {
      this.cargarPerfil();
    }
  }

  cargarDatos() {
    this.ordersService.getMyOrders().subscribe({
      next: (res: any) => {
        this.misOrdenes = res.data;
        this.totalGastado = this.misOrdenes.reduce((acc, order) => acc + order.total, 0);
      },
      error: (e) => console.error(e)
    });

    this.apptService.getAll().subscribe({
      next: (res: any) => this.misCitas = res.data,
      error: (e) => console.error(e)
    });
  }

  getShortId(id: any): string {
    if (!id) return '';
    return String(id).slice(-6).toUpperCase();
  }

  async verDetalleOrden(orden: any) {
    const modal = await this.modalCtrl.create({
      component: OrderDetailComponent,
      componentProps: { orden }
    });
    await modal.present();
  }
}