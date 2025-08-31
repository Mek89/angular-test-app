import { Component, inject, OnInit } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-payment-page',
  imports: [NgOptimizedImage],
  templateUrl: './payment-page.component.html',
  styleUrl: './payment-page.component.css'
})
export class PaymentPageComponent implements OnInit {
  private cartService = inject(CartService);

  ngOnInit(): void {
    this.cartService.init();
  }
}
