import { Component, input } from '@angular/core';

import { LoaderComponent } from '../loader/loader.component';

@Component({
  selector: 'app-product-cards',
  imports: [LoaderComponent],
  templateUrl: './product-cards.component.html',
  styleUrl: './product-cards.component.css'
})
export class ProductCardsComponent {
  isPending = input(true);
}
