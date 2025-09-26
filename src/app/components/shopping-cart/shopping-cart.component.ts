import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-shopping-cart',
  templateUrl: './shopping-cart.component.html',
  styleUrls: ['./shopping-cart.component.css']
})
export class ShoppingCartComponent implements OnInit {
  checkoutSuccessMessage: boolean = false;

  constructor() { }

  ngOnInit(): void {
  }

  checkoutSuccess(isCheckoutSuccess: boolean) {
    this.checkoutSuccessMessage = isCheckoutSuccess
    setInterval(() => {
      this.checkoutSuccessMessage = false;
    }, 3000);
  }
}