import { Injectable } from '@angular/core';
import { IProduct } from '../product';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class Product {

  constructor(private http: HttpClient) { }


getProducts(): Observable<IProduct[]> {
  return this.http.get<any>('http://localhost:3000/productos').pipe(
    map(res => res.productos)
  );
}

deleteProduct(id: number): Observable<void> {
  return this.http.delete<void>(`http://localhost:3000/productos/${id}`);
}

upgradeProduct(id: number, product: IProduct): Observable<IProduct> {
  return this.http.put<IProduct>(`http://localhost:3000/productos/${id}`, product);
}

}
