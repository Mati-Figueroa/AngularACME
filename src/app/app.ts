import { Component, signal, computed, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductList } from "./product/product-list/product-list";
import { ModalAdd } from './services/modal-add/modal-add';
import { Product } from './product/product';
import { IProduct } from './product';
import { Weather } from './services/weather';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductList, FormsModule, ModalAdd],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('Empresa ACME');

  listFilter = signal('');
  showChildren = signal(true);
  datoRecibido = signal('');
  isModalOpen = signal(false);
  products = signal<IProduct[]>([]);
  weatherData = signal<any>(null);

  filteredProducts = computed(() =>
    this.products().filter(p =>
      p.productName.toLowerCase().includes(this.listFilter().toLowerCase())
    )
  );

  constructor(private productService: Product, private weatherService: Weather) { }

  ngOnInit(): void {
    this.productService.getProducts().subscribe((products: IProduct[]) => {
      this.products.set(products);
      console.log(this.products());
    });
  }

  toggleChildren(): void {
    this.showChildren.update(val => !val);
  }



  abrirModal() {
    console.log('Abriendo modal');
    this.isModalOpen.set(true);
    console.log(this.isModalOpen());
  }

  cerrarModal() {
    console.log('Cerrando modal');
    this.isModalOpen.set(false);
  }
}