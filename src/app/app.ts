import { Component, signal, computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Product } from './product';
import { ProductList } from "./product/product-list/product-list";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ProductList, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Mi-app-mod');

  // Signal para el valor del input
  listFilter = signal<string>('');

  // Signal para el arreglo de productos
  products = signal<Product[]>([
    {
      productId: 1,
      productName: 'Nintendo Switch OLED - Edición Zelda',
      productCode: 'NIN-SW001',
      releaseDate: '2023-04-28',
      description: 'Consola con pantalla OLED de 7 pulgadas',
      price: 399990,
      starRating: 4.9,
      imageUrl: 'nintendo1.jpg'
    },
    {
      productId: 2,
      productName: 'Figura Amiibo Link (Tears of the Kingdom)',
      productCode: 'NIN-AM002',
      releaseDate: '2023-05-12',
      description: 'Figura coleccionable',
      price: 24900,
      starRating: 4.8,
      imageUrl: 'nintendo2.jpg'
    },
    {
      productId: 3,
      productName: 'Control Pro Controller - Super Smash Bros',
      productCode: 'NIN-PC003',
      releaseDate: '2024-01-10',
      description: 'Mando ergonómico',
      price: 85900,
      starRating: 4.7,
      imageUrl: 'nintendo3.jpg'
    },
    {
      productId: 4,
      productName: 'Lámpara Bloque Interrogación Mario Bros',
      productCode: 'NIN-LP004',
      releaseDate: '2023-11-20',
      description: 'Lámpara con sonido oficial',
      price: 32000,
      starRating: 4.6,
      imageUrl: 'nintendo4.jpg'
    },
    {
      productId: 5,
      productName: 'Game & Watch: The Legend of Zelda',
      productCode: 'NIN-GW005',
      releaseDate: '2021-11-12',
      description: 'Consola retro portátil',
      price: 59900,
      starRating: 4.5,
      imageUrl: 'nintendo5.jpg'
    },
    {
      productId: 6,
      productName: 'Mochila Caparazón Bowser (Plush)',
      productCode: 'NIN-BP006',
      releaseDate: '2024-02-15',
      description: 'Mochila de felpa',
      price: 45000,
      starRating: 4.9,
      imageUrl: 'nintendo6.jpg'
    }
  ]);

  filteredProducts = computed(() => {
    const filter = this.listFilter().toLowerCase();
    return this.products().filter(product => 
      product.productName.toLowerCase().includes(filter)
    );
  });
}