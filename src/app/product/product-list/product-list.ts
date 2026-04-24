import { Component, Input, Output, EventEmitter, signal, inject } from '@angular/core';
import { IProduct } from '../../product';
import { Product } from '../../product/product';
import { StarComponent } from '../../shared/star/star.component';
import { DatePipe } from '@angular/common';
import { ImagePipe } from '../../shared/image-pipe';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [StarComponent, DatePipe, ImagePipe],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  private productService = inject(Product);

  viewProduct(arg0: number) {
    throw new Error('Method not implemented.');
  }

  editProduct(productId: number, product: IProduct) {
    let datos: any = {
      ...product,
      productName: `Producto Actualizado ${Math.round(Math.random() * (100 - 1) + 1)}`,
      productCode: 'UPGD-' + Math.floor(Math.random() * 1000),
      releaseDate: '2024-01-01',
      price: Math.round(Math.random() * (40000 - 10000) + 10000),
      description: 'Descripción del producto nuevo',
      starRating: Math.floor(Math.random() * 10) + 1,
      imageUrl: 'gamuza_hush.jpg'
    };
    this.productService.upgradeProduct(productId, datos).pipe(
      switchMap(() => this.productService.getProducts())
    ).subscribe({
      next: (products: IProduct[]) => {
        console.log('Llegó un dato');
        console.log('Producto actualizado:', productId);
        this.upgradeProduct.emit(products);
      },
      error: (error: any) => {
        console.error('Error al actualizar el producto:', error);
      },
      complete: () => console.log('Actualización de producto completada')
    });
  }
  deleteProduct(productId: number) {
    console.log('Producto eliminado con ID:', productId);
    this.productService.deleteProduct(productId).pipe(
      switchMap(() => this.productService.getProducts())
    ).subscribe({
      next: (products: IProduct[]) => {
        console.log('Llegó la lista actualizada de productos');
        this.upgradeProduct.emit(products);
      },
      error: (err: any) => {
        console.error('Error al eliminar el producto:', err);
      },
      complete: () => console.log('Eliminación de producto completada')
    });
  }

  constructor() {
    console.log('Hijo: constructor');
  }

  ngOnInit(): void {
    console.log('Hijo: ngOnInit');
  }

  ngOnChanges(): void {
    console.log('Hijo: ngOnChanges');
  }

  ngOnDestroy(): void {
    console.log('Hijo: ngOnDestroy');
  }

  @Input('datos') products: IProduct[] = [];
  @Output() datoEmitido = new EventEmitter<string>();
  @Output() upgradeProduct = new EventEmitter<IProduct[]>();

  showImage = signal<boolean>(true);

  toggleImage(): void {
    this.showImage.update(value => !value);
    this.datoEmitido.emit(this.showImage() ? 'Imágenes visibles' : 'Imágenes ocultas');
  }
}