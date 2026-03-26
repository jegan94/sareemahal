import { Injectable, inject } from '@angular/core';
import { Firestore, collection, collectionData, doc, docData } from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private firestore: Firestore = inject(Firestore);

  getProducts(): Observable<Product[]> {
    const productsCollection = collection(this.firestore, 'products');
    return (collectionData(productsCollection, { idField: 'id' }) as Observable<Product[]>).pipe(
      map(products => products.filter(p => p.is_active))
    );
  }

  getFeaturedProducts(): Observable<Product[]> {
    return this.getProducts().pipe(
      map(products => products.filter(p => p.is_featured))
    );
  }

  getProductsByCategory(categoryId: string): Observable<Product[]> {
    return this.getProducts().pipe(
      map(products => products.filter(p => p.category?.id === categoryId))
    );
  }

  getProductById(id: string): Observable<Product | undefined> {
    const productDoc = doc(this.firestore, `products/${id}`);
    return docData(productDoc, { idField: 'id' }) as Observable<Product | undefined>;
  }
}
