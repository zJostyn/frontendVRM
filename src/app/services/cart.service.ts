import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  product: any;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.cart.asObservable(); // Para suscribirnos desde los componentes

  constructor() { }

  getCart() {
    return this.cart.value;
  }

  // Agregar producto al carrito
  addToCart(product: any) {
    const currentCart = this.cart.value;
    const itemIndex = currentCart.findIndex(item => item.product._id === product._id);

    if (itemIndex >= 0) {
      // Si ya existe, aumentamos la cantidad
      currentCart[itemIndex].quantity += 1;
    } else {
      // Si no existe, lo agregamos
      currentCart.push({ product, quantity: 1 });
    }
    
    // Notificamos a todos los componentes que el carrito cambió
    this.cart.next(currentCart);
  }

  // Disminuir cantidad
  decreaseItem(product: any) {
    const currentCart = this.cart.value;
    const itemIndex = currentCart.findIndex(item => item.product._id === product._id);

    if (itemIndex >= 0) {
      if (currentCart[itemIndex].quantity > 1) {
        currentCart[itemIndex].quantity -= 1;
      } else {
        // Si baja a 0, lo eliminamos
        currentCart.splice(itemIndex, 1);
      }
      this.cart.next(currentCart);
    }
  }

  // Eliminar producto completo
  removeItem(product: any) {
    const currentCart = this.cart.value;
    const newCart = currentCart.filter(item => item.product._id !== product._id);
    this.cart.next(newCart);
  }

  // Calcular total
  getTotalPrice() {
    return this.cart.value.reduce((total, item) => total + (item.quantity * item.product.precio), 0);
  }

  // Limpiar carrito (al comprar)
  clearCart() {
    this.cart.next([]);
  }
}