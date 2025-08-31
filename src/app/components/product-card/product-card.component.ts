import { NgOptimizedImage } from '@angular/common';
import { Component, computed, effect, input, output, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { zeroOrMinValidator } from '../../validators/zero-or-min';

@Component({
  selector: 'app-product-card',
  imports: [
    NgOptimizedImage,
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {
  amountAdded = output<{ id: string, name: string, price: number, amount: number }>();

  id = input.required<string>();
  name = input.required<string>();
  imageUrl = input.required<string>();
  availableAmount = input.required<number>();
  minOrderAmount = input.required<number>();
  price = input.required<number>();
  amount = input.required<number>();

  imageWidth = signal(0);
  imageHeight = signal(0);
  isPriority = signal(false);

  remainingAmount = computed(() => {
    return this.availableAmount() - this.amount();
  });

  amountFormControl = new FormControl<number>(0);

  constructor() {
    effect(() => {
      this.setDefaultFormInput();
      this.setFormValidator();
      this.setImageData();
      this.subscribeFormValueChange();
    });
  }

  setDefaultFormInput(): void {
    if (this.amountFormControl.getRawValue() === 0) {
      this.amountFormControl.setValue(this.amount());
    }
  }

  setFormValidator(): void {
    const min = this.minOrderAmount();
    const max = this.availableAmount();

    this.amountFormControl.setValidators([
      zeroOrMinValidator(min),
      Validators.max(max)
    ]);

    // trigger re-validation
    this.amountFormControl.updateValueAndValidity({ emitEvent: false });
  }

  setImageData(): void {
    const img = new Image();
    img.src = this.imageUrl();
    img.onload = () => {
      const imageRatio = img.naturalWidth / img.naturalHeight;
      this.imageWidth.set(300 * imageRatio);
      this.imageHeight.set(300);
      this.isPriority.set(img.naturalWidth >= 1500 ? true : false);
    };
  }

  subscribeFormValueChange(): void {
    this.amountFormControl.valueChanges.subscribe(value => {
      this.amountAdded.emit({
        id: this.id(),
        name: this.name(),
        price: this.price(),
        amount: this.amountFormControl.valid ? (value ?? 0) : 0
      });
    });
  }
}
