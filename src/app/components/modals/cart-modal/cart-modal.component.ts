import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertController, IonicModule, ModalController } from '@ionic/angular';
import { CartService, CartItem } from 'src/app/services/cart.service';
import { OrdersService } from 'src/app/services/orders.service';
import { SuccessAlertComponent } from '../success-alert/success-alert.component';

@Component({
  selector: 'app-cart-modal',
  templateUrl: './cart-modal.component.html',
  styleUrls: ['./cart-modal.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class CartModalComponent implements OnInit {
  cart: CartItem[] = [];
  total: number = 0;

  constructor(
    private cartService: CartService,
    private modalCtrl: ModalController,
    private ordersService: OrdersService,
    private alertCtrl: AlertController
  ) { }

  ngOnInit() {
    // Nos suscribimos para ver los cambios en tiempo real
    this.cartService.cart$.subscribe(items => {
      this.cart = items;
      this.total = this.cartService.getTotalPrice();
    });
  }

  close() {
    this.modalCtrl.dismiss();
  }

  checkout() {
    this.ordersService.createOrder(this.cart).subscribe({
      next: async (res) => {
        // 1. Limpiar carrito local
        this.cartService.clearCart();

        this.modalCtrl.dismiss({ cleaned: true });

        // 2. MOSTRAR EL NUEVO MODAL DE ÉXITO
        const modalSuccess = await this.modalCtrl.create({
          component: SuccessAlertComponent,
          cssClass: 'my-custom-modal-css',
          componentProps: {
            titulo: '¡Compra Exitosa!',
            mensaje: 'Tu pedido ha sido registrado correctamente. Puedes ver el estado en tu historial.',
            textoBoton: 'Genial'
          }
        });

        await modalSuccess.present();
      },
      error: async (err) => {
        console.error(err);
        const alert = await this.alertCtrl.create({
          header: 'Error',
          message: err.error.error || 'No se pudo procesar la compra',
          buttons: ['OK']
        });
        await alert.present();
      }
    });
  }

  plus(item: CartItem) { this.cartService.addToCart(item.product); }
  minus(item: CartItem) { this.cartService.decreaseItem(item.product); }
}