import { TestBed } from '@angular/core/testing';
import { MessengerService } from './messenger.service';
import { Product } from 'src/app/models/product';
import { CartItem } from 'src/app/models/cart-item';

describe('MessengerService', () => {
  let service: MessengerService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      // providers: [MessengerService],
    });
    service = TestBed.inject(MessengerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should send and receive product messages', (done) => {
    const mockProduct: Product = {
      id: 1,
      name: 'Test Product',
      description: 'This is a test description',
      price: 100,
      imageUrl: 'test.jpg'
    };

    service.getProductMsg().subscribe((product: Product) => {
      expect(product).toEqual(mockProduct);
      done(); // Mark the test as complete
    });

    service.sendProductMsg(mockProduct);
  });

  it('should send and receive increase cart messages', (done) => {
    const mockCartItem: CartItem = {
      id: 1,
      name: 'Test Product',
      price: 100,
      qty: 1
    };

    service.getIncreaseCart().subscribe((cartItem: CartItem) => {
      expect(cartItem).toEqual(mockCartItem);
      done();
    });

    service.sendIncreaseCart(mockCartItem);
  });
});
