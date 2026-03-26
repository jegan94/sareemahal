import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';
import { ProductService } from '../../services/product.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Observable, switchMap, from } from 'rxjs';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-category-products',
  standalone: true,
  imports: [CommonModule, RouterModule, ProductCardComponent],
  templateUrl: './category-products.component.html',
  styleUrls: ['./category-products.component.css']
})
export class CategoryProductsComponent {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private firestore = inject(Firestore);

  categoryName$: Observable<string>;
  products$: Observable<Product[]>;

  constructor() {
    this.products$ = this.route.params.pipe(
      switchMap(params => this.productService.getProductsByCategory(params['id']))
    );

    this.categoryName$ = this.route.params.pipe(
      switchMap(params => {
        const categoryDoc = doc(this.firestore, `categories/${params['id']}`);
        return from(getDoc(categoryDoc)).pipe(
          switchMap(async (snap) => snap.exists() ? snap.data()['name'] : 'Category')
        );
      })
    );
  }
}
