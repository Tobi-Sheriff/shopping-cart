import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product } from 'src/app/models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'https://www.themealdb.com/api/json/v1/1/categories.php';

  constructor(private http: HttpClient) { }

  getProducts(): Observable<Product[]> {
    return this.http.get<{ categories: any[] }>(this.apiUrl).pipe(
      map(response =>
        response.categories.map(product => ({
          id: Number(product.idCategory),
          name: product.strCategory,
          description: product.strCategoryDescription,
          price: this.getRandomPrice(),
          imageUrl: product.strCategoryThumb
        }))
      )
    );
  }

  private getRandomPrice(): number {
    return Math.floor(Math.random() * (200 - 50 + 1)) + 50;
  }
}
