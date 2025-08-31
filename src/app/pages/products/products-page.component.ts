import { Component, inject, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';

import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ProductCardsComponent } from '../../components/product-cards/product-cards.component';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { CartItem } from '../../models/cart.model';

@Component({
  selector: 'app-products-page',
  imports: [
    AsyncPipe,
    ProductCardComponent,
    ProductCardsComponent
  ],
  templateUrl: './products-page.component.html',
  styleUrl: './products-page.component.css'
})
export class ProductsPageComponent implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  products$ = this.productService.products$;
  isProductsPending$ = this.productService.isProductsPending$;
  cart$ = this.cartService.cart$;

  ngOnInit(): void {
    this.productService.getProducts();
  }

  addToCart(cartItem: CartItem): void {
    this.cartService.addCartItem(cartItem);
  }
}
