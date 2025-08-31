import { Routes } from '@angular/router';

import { ProductsPageComponent } from './pages/products/products-page.component';
import { CartPageComponent } from './pages/cart/cart-page.component';
import { PaymentPageComponent } from './pages/payment/payment-page.component';

export const routes: Routes = [
  {
    path: 'products',
    component: ProductsPageComponent,
    title: 'Products'
  },
  {
    path: 'cart',
    component: CartPageComponent,
    title: 'Cart'
  },
  {
    path: 'payment',
    component: PaymentPageComponent,
    title: 'Payment'
  },
  {
    path: '**',
    redirectTo: '/products'
  }
];