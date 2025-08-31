import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { firstValueFrom } from 'rxjs';

import { CartService } from './cart.service';
import { CartItem } from '../models/cart.model';

describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        CartService,
        provideZonelessChangeDetection()
      ],
    });
    service = TestBed.inject(CartService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should add a cart item', async () => {
    const item: CartItem = {
      id: '1',
      name: 'Apple',
      price: 2.5,
      amount: 3,
    };

    service.addCartItem(item);

    const cart = service.cart;
    expect(cart['1']).toEqual(item);

    const items = await firstValueFrom(service.cartItems$);
    expect(items).toEqual([item]);
  });

  it('should filter out items with amount = 0', async () => {
    service.addCartItem({ id: '1', name: 'Apple', price: 2.5, amount: 0 });

    const items = await firstValueFrom(service.cartItems$);
    expect(items.length).toBe(0);
  });

  it('should calculate total amount correctly', async () => {
    service.addCartItem({ id: '1', name: 'Apple', price: 2, amount: 3 });
    service.addCartItem({ id: '2', name: 'Banana', price: 1, amount: 5 });

    const totalAmount = await firstValueFrom(service.totalAmount$);
    expect(totalAmount).toBe(8);
  });

  it('should calculate total price correctly with float rounding', async () => {
    service.addCartItem({ id: '1', name: 'Apple', price: 19.99, amount: 3 });
    service.addCartItem({ id: '2', name: 'Banana', price: 0.1, amount: 2 });

    const totalPrice = await firstValueFrom(service.totalPrice$);
    expect(totalPrice).toBe(60.17);
  });

  it('should initialize the cart', async () => {
    service.addCartItem({ id: '1', name: 'Apple', price: 2, amount: 3 });
    service.init();
    const cart = service.cart;
    expect(cart).toEqual({});
    const items = await firstValueFrom(service.cartItems$);
    expect(items.length).toBe(0);
  });
});