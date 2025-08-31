import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { of, take, throwError } from 'rxjs';

import { ProductService } from './product.service';
import { ProductHttpService } from './product-http.service';
import { Product } from '../models/product.model';

describe('ProductService', () => {
  let service: ProductService;
  let productHttpServiceSpy: jasmine.SpyObj<ProductHttpService>;

  const mockProducts: Product[] = [
    { id: '1', name: 'Apple', img: 'url', price: 1.5, minOrderAmount: 10, availableAmount: 100 },
    { id: '2', name: 'Banana', img: 'url', price: 2.0, minOrderAmount: 10, availableAmount: 100 },
    { id: '1', name: 'Apple Duplicate', img: 'url', price: 1.5, minOrderAmount: 10, availableAmount: 100 },
  ];

  beforeEach(() => {
    const spy = jasmine.createSpyObj('ProductHttpService', ['getProducts']);

    TestBed.configureTestingModule({
      providers: [
        ProductService,
        { provide: ProductHttpService, useValue: spy },
        provideZonelessChangeDetection()
      ],
    });

    service = TestBed.inject(ProductService);
    productHttpServiceSpy = TestBed.inject(ProductHttpService) as jasmine.SpyObj<ProductHttpService>;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get products and filter duplicate ids', (done) => {
    productHttpServiceSpy.getProducts.and.returnValue(of(mockProducts));
    let counter = 0;

    service.products$.pipe(take(2)).subscribe(product => {
      switch (counter++) {
        case 0: // init
          expect(product.length).toBe(0);
          break;
        case 1: // get product
          expect(product.length).toBe(2);
          expect(product[0].id).toBe('1');
          expect(product[1].id).toBe('2');
          done();
      }
    });

    service.getProducts();
  });

  it('should set peding correctly while loading', (done) => {
    productHttpServiceSpy.getProducts.and.returnValue(of(mockProducts));

    let counter = 0;

    service.isProductsPending$.pipe(take(3)).subscribe(isPending => {
      switch (counter++) {
        case 0: // init
          expect(isPending).toBeFalse();
          break;
        case 1: // get product before
          expect(isPending).toBeTrue();
          break;
        case 2: // get product after
          expect(isPending).toBeFalse();
          done();
      }
    });

    service.getProducts();
  });

  it('should set peding correctly while API error', (done) => {
    productHttpServiceSpy.getProducts.and.returnValue(throwError(() => new Error('Network error')));

    let counter = 0;

    service.isProductsPending$.pipe(take(3)).subscribe(isPending => {
      switch (counter++) {
        case 0: // init
          expect(isPending).toBeFalse();
          break;
        case 1: // get product before
          expect(isPending).toBeTrue();
          break;
        case 2: // get product after
          expect(isPending).toBeFalse();
          done();
      }
    });

    service.getProducts();
  });
});
