import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { Product } from 'src/app/models/product'
import { CartItem } from 'src/app/models/cart-item'

@Injectable({
  providedIn: 'root'
})
export class MessengerService {

  private productSubject = new Subject<Product>();
  private increaseCartSubject = new Subject<CartItem>();
  private removeCartSubject = new Subject<CartItem>();

  constructor() { }

  // Product messaging
  sendProductMsg(product: Product) {
    this.productSubject.next(product);
  }

  getProductMsg() {
    return this.productSubject.asObservable();
  }

  // Increase Cart Item Messages
  sendIncreaseCart(cartItem: CartItem) {
    this.increaseCartSubject.next(cartItem);
  }

  getIncreaseCart() {
    return this.increaseCartSubject.asObservable();
  }

  // Remove Cart Item Messages
  sendRemoveCart(cartItem: CartItem) {
    this.removeCartSubject.next(cartItem);
  }

  getRemoveCart() {
    return this.removeCartSubject.asObservable();
  }
}