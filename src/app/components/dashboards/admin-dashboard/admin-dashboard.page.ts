import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { IonicModule, ModalController, ToastController } from '@ionic/angular';
import { RepuestosService } from 'src/app/services/repuestos.service';
import { ManageRepuestoComponent } from '../../modals/manage-repuesto/manage-repuesto.component';
import { OrdersService } from 'src/app/services/orders.service';
import { FormsModule } from '@angular/forms';
import { OrderDetailComponent } from '../../modals/order-detail/order-detail.component';
import { AppointmentsService } from 'src/app/services/appointments.service';
import { AuthService } from 'src/app/services/auth.service';
import { ConfirmAlertComponent } from '../../modals/confirm-alert/confirm-alert.component';
import { UsersService } from 'src/app/services/users.service';
import { ManageUserComponent } from '../../modals/manage-user/manage-user.component';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.page.html',
  styleUrls: ['./admin-dashboard.page.scss'],
  imports: [CommonModule, IonicModule, RouterModule, FormsModule],

})
export class AdminDashboardPage implements OnInit {
  segmento: string = 'inventario';
  repuestos: any[] = [];
  ventasHoy: number = 0;
  ordenes: any[] = [];
  citas: any[] = [];
  mecanicos: any[] = [];
  allUsuarios: any[] = [];
  usuariosFiltrados: any[] = [];
  filtroRol: string = 'todos';

  constructor(private repuestosService: RepuestosService, private modalCtrl: ModalController, private ordersService: OrdersService, private apptService: AppointmentsService, private authService: AuthService, private toastCtrl: ToastController, private router: Router, private usersService: UsersService) { }

  ngOnInit() {
    this.cargarRepuestos();
    this.cargarStats();
    this.cargarOrdenes();
    this.cargarCitas();
    this.cargarMecanicos();
    this.cargarUsuarios();
  }

  cargarRepuestos() {
    this.repuestosService.getRepuestos().subscribe({
      next: (res: any) => {
        this.repuestos = res.data;
      },
      error: (err) => console.error(err)
    });
  }

  cargarCitas() {
    this.apptService.getAll().subscribe({
      next: (res: any) => this.citas = res.data,
      error: (e) => console.error(e)
    });
  }

  cargarMecanicos() {
    this.authService.getMechanics().subscribe({
      next: (res: any) => this.mecanicos = res.data,
      error: (e) => console.error(e)
    });
  }

  // Función para asignar mecánico
  asignarMecanico(cita: any, event: any) {
    const mecanicoId = event.detail.value;

    this.apptService.update(cita._id, { mecanico: mecanicoId }).subscribe({
      next: async () => {
        const toast = await this.toastCtrl.create({
          message: 'Mecánico asignado correctamente',
          duration: 2000,
          color: 'success'
        });
        toast.present();
      },
      error: (e) => console.error(e)
    });
  }

  cargarStats() {
    this.ordersService.getStats().subscribe({
      next: (res: any) => {
        this.ventasHoy = res.data.ventasHoy;
      },
      error: (e) => console.error('Error cargando stats:', e)
    });
  }

  async abrirModal(repuesto: any = null) {
    const modal = await this.modalCtrl.create({
      component: ManageRepuestoComponent,
      componentProps: {
        repuesto: repuesto
      }
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();
    if (data && data.reload) {
      this.cargarRepuestos();
    }
  }

  eliminar(id: string) {
    if (confirm('¿Estás seguro de eliminar este repuesto?')) {
      this.repuestosService.deleteRepuesto(id).subscribe(() => {
        this.cargarRepuestos();
      });
    }
  }

  cargarOrdenes() {
    this.ordersService.getAllOrders().subscribe({
      next: (res: any) => this.ordenes = res.data,
      error: (e) => console.error(e)
    });
  }

  async verDetalleOrden(orden: any) {
    const modal = await this.modalCtrl.create({
      component: OrderDetailComponent,
      componentProps: { orden }
    });
    await modal.present();
  }

  logout() {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/login']);
    });
  }

  async cambiarEstadoOrden(orden: any) {
    const modal = await this.modalCtrl.create({
      component: ConfirmAlertComponent,
      // Opciones para que el modal se vea pequeño y centrado
      cssClass: 'my-custom-modal-css', // Usaremos esto para un ajuste final
      componentProps: {
        titulo: 'Confirmar Entrega',
        mensaje: `¿Deseas marcar la orden de <b>${orden.cliente?.nombre || 'Cliente'}</b> como COMPLETADA/ENTREGADA?`,
        textoConfirmar: 'Sí, Completar'
      }
    });

    await modal.present();

    // Esperamos a que se cierre el modal y recibimos el resultado
    const { data } = await modal.onWillDismiss();

    // Si data es 'true', significa que el usuario confirmó
    if (data) {
      this.confirmarCambioEstado(orden._id, 'entregado');
    }
  }

  confirmarCambioEstado(id: string, nuevoEstado: string) {
    this.ordersService.updateStatus(id, nuevoEstado).subscribe({
      next: async (res: any) => {
        const toast = await this.toastCtrl.create({
          message: 'Orden actualizada correctamente',
          duration: 2000,
          color: 'success'
        });
        toast.present();

        const index = this.ordenes.findIndex(o => o._id === id);
        if (index !== -1) {
          this.ordenes[index].estado = nuevoEstado;
        }
      },
      error: (e) => console.error(e)
    });
  }

  cargarUsuarios() {
    this.usersService.getAll().subscribe({
      next: (res: any) => {
        this.allUsuarios = res.data;
        this.filtrarUsuarios(); // Aplicar filtro inicial
      },
      error: (e) => console.error(e)
    });
  }

  filtrarUsuarios() {
    if (this.filtroRol === 'todos') {
      this.usuariosFiltrados = this.allUsuarios;
    } else {
      this.usuariosFiltrados = this.allUsuarios.filter(u => u.role === this.filtroRol);
    }
  }

  async gestionarUsuario(usuario: any) {
    const modal = await this.modalCtrl.create({
      component: ManageUserComponent,
      componentProps: { user: usuario }
    });

    await modal.present();

    const { data } = await modal.onWillDismiss();
    if (data && data.reload) {
      this.cargarUsuarios();
    }
  }

async cambiarEstadoUsuario(usuario: any) {
    const accion = usuario.isActive ? 'Desactivar' : 'Activar';
    const mensaje = usuario.isActive 
      ? `¿Deseas bloquear el acceso a <b>${usuario.nombre}</b>?` 
      : `¿Deseas reactivar el acceso a <b>${usuario.nombre}</b>?`;

    const modal = await this.modalCtrl.create({
      component: ConfirmAlertComponent,
      cssClass: 'my-custom-modal-css',
      componentProps: {
        titulo: `${accion} Usuario`,
        mensaje: mensaje,
        textoConfirmar: `Sí, ${accion}`
      }
    });

    await modal.present();
    const { data } = await modal.onWillDismiss();

    if (data) {
      this.usersService.toggleStatus(usuario._id).subscribe({
        next: () => {
          this.cargarUsuarios(); // Recargamos la lista
        },
        error: (e) => {
            console.error(e);
            // Aquí podrías mostrar un toast de error (ej: si intentas desactivarte a ti mismo)
        }
      });
    }
  }

}