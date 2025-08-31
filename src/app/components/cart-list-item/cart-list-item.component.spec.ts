import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CartListItemComponent } from './cart-list-item.component';

describe('CartListItemComponent', () => {
  let fixture: ComponentFixture<CartListItemComponent>;
  let component: CartListItemComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CartListItemComponent],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();

    fixture = TestBed.createComponent(CartListItemComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should calculate totalPrice correctly', () => {
    fixture.componentRef.setInput('id', '1');
    fixture.componentRef.setInput('name', 'test');
    fixture.componentRef.setInput('price', 19.99);
    fixture.componentRef.setInput('amount', 3);

    fixture.detectChanges();

    expect(component.totalPrice()).toBe(59.97);
  });

  it('should update totalPrice when inputs change', () => {
    fixture.componentRef.setInput('id', '1');
    fixture.componentRef.setInput('name', 'test');
    fixture.componentRef.setInput('price', 10);
    fixture.componentRef.setInput('amount', 2);
    fixture.detectChanges();

    expect(component.totalPrice()).toBe(20);

    // update inputs
    fixture.componentRef.setInput('price', 15);
    fixture.componentRef.setInput('amount', 4);
    fixture.detectChanges();

    expect(component.totalPrice()).toBe(60);
  });
});