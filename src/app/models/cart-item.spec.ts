import { CartItem } from './cart-item';

describe('CartItem', () => {
  it('should create an instance', () => {
    expect(new CartItem(1, 'Sample Product', 2, 100)).toBeTruthy();
  });
});
