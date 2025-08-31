import { Injectable } from "@angular/core";

import { BehaviorSubject, map } from "rxjs";

import { Cart, CartItem } from "../models/cart.model";

@Injectable({ providedIn: "root" })
export class CartService {
  private readonly cartSubject$ = new BehaviorSubject<Cart>({});
  cart$ = this.cartSubject$.asObservable();
  cartItems$ = this.cartSubject$.asObservable().pipe(
    map(cart => {
      return Object.values(cart).filter(cartItem => cartItem.amount > 0);
    })
  );
  totalAmount$ = this.cartItems$.pipe(
    map(cart => {
      return this.sumTotalAmount(cart);
    })
  );
  totalPrice$ = this.cartItems$.pipe(
    map(cart => {
      return this.sumTotalPrice(cart);
    })
  );

  get cart(): Cart {
    return this.cartSubject$.getValue();
  }

  init() {
    this.cartSubject$.next({});
  }

  addCartItem(cartItem: CartItem) {
    const cart = { ... this.cart };
    cart[cartItem.id] = cartItem;
    this.cartSubject$.next(cart);
  }

  private sumTotalAmount(cartItems: CartItem[]): number {
    return cartItems.reduce((sum, cartItem) => sum + cartItem.amount, 0);
  }

  private sumTotalPrice(cartItems: CartItem[]): number {
    return cartItems.reduce((sum, cartItem) => {
      // JS float correction
      return Math.round(sum * 100 + cartItem.price * 100 * cartItem.amount) / 100;
    }, 0);
  }
}
