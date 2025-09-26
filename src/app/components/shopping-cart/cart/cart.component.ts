import { Component, OnDestroy, OnInit, Output, EventEmitter } from '@angular/core';
import { Product } from 'src/app/models/product';
import { CartItem } from 'src/app/models/cart-item';
import { MessengerService } from 'src/app/services/messenger.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit, OnDestroy {

  cartItems: CartItem[] = [];
  cartTotal = 0;
  private subscriptions: Subscription[] = [];
  @Output() checkoutSuccessAlert = new EventEmitter<boolean>();
  isCheckoutSuccess = true;

  constructor(private msg: MessengerService) { }

  ngOnInit(): void {
    this.subscriptions.push(
      this.msg.getProductMsg().subscribe(product => {
        this.addProductToCart(product)
      })
    );

    this.subscriptions.push(
      this.msg.getIncreaseCart().subscribe(cartItem => {
        console.log(cartItem)
        this.increaseCartItem(cartItem)
      })
    );

    this.subscriptions.push(
      this.msg.getRemoveCart().subscribe(cartItem => {
        this.removeCartItem(cartItem)
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  private calculateTotal(): void {
    this.cartTotal = this.cartItems.reduce((total, item) => total + (item.price * item.qty), 0);
  }

  addProductToCart(product: Product): void {
    let existingItem = this.cartItems.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.qty++;
    } else {
      this.cartItems.push({
        id: product.id,
        name: product.name,
        qty: 1,
        price: product.price
      });
    }

    this.calculateTotal();
  }

  increaseCartItem(cartItem: CartItem): void {
    let existingItem = this.cartItems.find(item => item.id === cartItem.id);
    if (existingItem) {
      existingItem.qty++;
      this.calculateTotal();
    }
  }

  removeCartItem(cartItem: CartItem): void {
    let existingItem = this.cartItems.find(item => item.id === cartItem.id);
    if (existingItem) {
      if (existingItem.qty > 1) {
        existingItem.qty--;
      } else {
        this.cartItems = this.cartItems.filter(item => item.id !== cartItem.id);
      }
      this.calculateTotal();
    }
  }

  deleteAllCartItems(): void {
    this.cartItems = [];
  }

  checkOut() {
    this.checkoutSuccessAlert.emit(this.isCheckoutSuccess);
    this.deleteAllCartItems();
  }
}
