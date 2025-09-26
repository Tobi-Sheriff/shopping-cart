import { Component, Input, OnInit } from '@angular/core';
import { MessengerService } from 'src/app/services/messenger.service';
import {CartItem} from 'src/app/models/cart-item'

@Component({
  selector: 'app-cart-item',
  templateUrl: './cart-item.component.html',
  styleUrls: ['./cart-item.component.css']
})
export class CartItemComponent implements OnInit {

  @Input() cartItem!: CartItem

  constructor(private msg: MessengerService) { }

  ngOnInit(): void {
  }

  increaseCartQty() {
    this.msg.sendIncreaseCart(this.cartItem)
  }

  decreaseCartQty() {
    this.msg.sendRemoveCart(this.cartItem)
  }
}
