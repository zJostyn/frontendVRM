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
  cart$ = this.cart.asObservable();

  constructor() { }

  getCart() {
    return this.cart.value;
  }

  addToCart(product: any) {
    const currentCart = this.cart.value;
    const itemIndex = currentCart.findIndex(item => item.product._id === product._id);

    if (itemIndex >= 0) {
      currentCart[itemIndex].quantity += 1;
    } else {
      currentCart.push({ product, quantity: 1 });
    }
    
    this.cart.next(currentCart);
  }

  decreaseItem(product: any) {
    const currentCart = this.cart.value;
    const itemIndex = currentCart.findIndex(item => item.product._id === product._id);

    if (itemIndex >= 0) {
      if (currentCart[itemIndex].quantity > 1) {
        currentCart[itemIndex].quantity -= 1;
      } else {
        currentCart.splice(itemIndex, 1);
      }
      this.cart.next(currentCart);
    }
  }

  removeItem(product: any) {
    const currentCart = this.cart.value;
    const newCart = currentCart.filter(item => item.product._id !== product._id);
    this.cart.next(newCart);
  }

  getTotalPrice() {
    return this.cart.value.reduce((total, item) => total + (item.quantity * item.product.precio), 0);
  }

  clearCart() {
    this.cart.next([]);
  }
}