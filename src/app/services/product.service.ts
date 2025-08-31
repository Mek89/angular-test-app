import { inject, Injectable } from "@angular/core";

import { BehaviorSubject, catchError, finalize, map, Observable, of, Subject, switchMap, tap } from "rxjs";

import { Product } from "../models/product.model";

import { ProductHttpService } from "./product-http.service";

@Injectable({ providedIn: "root" })
export class ProductService {
  private productHttpService = inject(ProductHttpService);

  private readonly productsSubject$ = new BehaviorSubject<Product[]>([]);
  private readonly getProductsPendingSubject$ = new BehaviorSubject<boolean>(false);
  private readonly getProductsSubject$ = new Subject<void>;

  // workaround for API glitch
  // return duplicated id-s
  products$ = this.productsSubject$.asObservable().pipe(
    map(products => {
      const uniqueProduct = new Set<string>();
      return products.filter(product => {
        if (uniqueProduct.has(product.id)) {
          return false;
        };
        uniqueProduct.add(product.id);
        return true;
      });
    })
  );
  isProductsPending$ = this.getProductsPendingSubject$.asObservable();

  constructor() {
    this.getProductsSubject$.pipe(this.getProductsOperator).subscribe();
  }

  get products(): Product[] {
    return this.productsSubject$.getValue();
  }

  init() {
    this.productsSubject$.next([]);
  }

  getProducts(): void {
    this.getProductsSubject$.next();
  }

  private getProductsOperator = (obs: Observable<void>) => obs.pipe(
    switchMap(() => {
      this.getProductsPendingSubject$.next(true);

      return this.productHttpService.getProducts().pipe(
        tap((products) => {
          this.productsSubject$.next(products);
        }),
        catchError((error) => {
          // @TODO send notification for the user
          console.log('error happened', error);
          return of(undefined);
        }),
        finalize(() => {
          this.getProductsPendingSubject$.next(false);
        })
      );
    })
  )
}
