import { Component, OnInit } from '@angular/core';
import { ProductService } from 'src/app/services/product.service';
import { Product } from 'src/app/models/product';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {

  productList: Product[] = [];

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.productService.getProducts().subscribe(data => {
      this.productList = data;
    });
  }

  onFilterd(filteredData: { from: number, to: number }) {
    this.productService.getProducts().subscribe(data => {
      this.productList = data.filter((product) => product.price >= filteredData.from && product.price <= filteredData.to);
    });
  }
}