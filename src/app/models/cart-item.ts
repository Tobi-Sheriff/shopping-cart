export class CartItem {
  id: number;
  name: string;
  qty: number;
  price: number;

  constructor(id: number, name: string, qty: number = 1, price: number = 0) {
    this.id = id
    this.name = name
    this.qty = qty
    this.price = price
  }
}
