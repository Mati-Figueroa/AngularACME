import { Component, Input, signal } from '@angular/core';
import { Product } from '../../product';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  @Input('datos') products: Product[] = [];  

  showImage = signal<boolean>(true);

  toggleImage(): void {
    this.showImage.update(value => !value);
  }
}