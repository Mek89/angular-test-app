import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-cart-list-item',
  imports: [],
  templateUrl: './cart-list-item.component.html',
  styleUrl: './cart-list-item.component.css'
})
export class CartListItemComponent {
  id = input.required<string>();
  name = input.required<string>();
  price = input.required<number>();
  amount = input.required<number>();

  totalPrice = computed(() => {
    return Math.round(this.price() * 100 * this.amount()) / 100;
  });
}
