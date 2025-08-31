import { Component, input } from '@angular/core';

@Component({
  selector: 'app-cart-list',
  imports: [],
  templateUrl: './cart-list.component.html',
  styleUrl: './cart-list.component.css'
})
export class CartListComponent {
  totalPrice = input.required<number>();
  totalAmount = input.required<number>();
}
