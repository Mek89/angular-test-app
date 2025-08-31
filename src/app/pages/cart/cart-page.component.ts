import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { CartService } from '../../services/cart.service';
import { CartListComponent } from '../../components/cart-list/cart-list.component';
import { CartListItemComponent } from "../../components/cart-list-item/cart-list-item.component";

@Component({
  selector: 'app-cart-page',
  imports: [
    AsyncPipe,
    CartListComponent,
    CartListItemComponent,
    RouterLink
  ],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.css'
})
export class CartPageComponent {
  private cartService = inject(CartService);

  cartItems$ = this.cartService.cartItems$;
  cartTotalAmount$ = this.cartService.totalAmount$;
  cartTotalPrice$ = this.cartService.totalPrice$;
}
