import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";

import { Observable } from "rxjs";

import { Product } from "../models/product.model";

@Injectable({ providedIn: "root" })
export class ProductHttpService {
  private http = inject(HttpClient);

  getProducts(): Observable<Product[]> {
    // @TODO use environment variables
    return this.http.get<Product[]>('https://63c10327716562671870f959.mockapi.io/products');
  }
}