import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ModalController } from '@ionic/angular';
import { Router, RouterModule } from '@angular/router';
import { RepuestosService } from 'src/app/services/repuestos.service';
import { CartService } from 'src/app/services/cart.service';
import { CartModalComponent } from '../../modals/cart-modal/cart-modal.component';
import { FormsModule } from '@angular/forms';
import { RequestAppointmentComponent } from '../../modals/request-appointment/request-appointment.component';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-client-dashboard',
  templateUrl: './client-dashboard.page.html',
  styleUrls: ['./client-dashboard.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, RouterModule, FormsModule]
})
export class ClientDashboardPage implements OnInit {
  repuestos: any[] = [];
  repuestosFiltrados: any[] = [];
  cartCount = 0;
  textoBuscar = '';
  loading: boolean = true;

  constructor(
    private repuestosService: RepuestosService,
    private cartService: CartService,
    private modalCtrl: ModalController,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit() {
    this.cargarRepuestos();
    // Escuchar cuántos items hay para mostrar el globito rojo (badge)
    this.cartService.cart$.subscribe(items => {
      this.cartCount = items.reduce((acc, item) => acc + item.quantity, 0);
    });
  }

  cargarRepuestos() {
    this.repuestosService.getRepuestos().subscribe({
      next: (res: any) => {
        this.repuestos = res.data;
        this.repuestosFiltrados = [...this.repuestos];
        this.loading = false;
      },
      error: (e) => {console.error(e); this.loading = false;}
    });
  }

  agregarAlCarrito(producto: any) {
    this.cartService.addToCart(producto);
  }

  async abrirCarrito() {
    const modal = await this.modalCtrl.create({
      component: CartModalComponent
    });
    await modal.present();
  }

  async agendarCita() {
    const modal = await this.modalCtrl.create({
      component: RequestAppointmentComponent
    });
    await modal.present();
  }

  buscarRepuesto(event: any) {
    const texto = event.target.value.toLowerCase();

    if (texto && texto.trim() !== '') {
      this.repuestosFiltrados = this.repuestos.filter((item) => {
        return (item.nombre.toLowerCase().indexOf(texto) > -1) ||
          (item.categoria.toLowerCase().indexOf(texto) > -1);
      });
    } else {
      this.repuestosFiltrados = [...this.repuestos];
    }
  }

  logout() {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/login']);
    });
  }
}