import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product, ProductVariant } from '../../models/product.model';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Observable, switchMap, tap, map, of } from 'rxjs';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterModule, ProductCardComponent],
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  product$: Observable<Product | undefined>;
  similarProducts$: Observable<Product[]> = of([]);
  selectedImage: string = '';
  selectedAttributes: Record<string, string> = {};
  matchedVariant: ProductVariant | null = null;
  activeTab: string = 'description';

  constructor() {
    this.product$ = this.route.params.pipe(
      switchMap(params => this.productService.getProductById(params['id'])),
      tap(product => {
        if (product) {
          this.initializeDefaults(product);
          this.loadSimilarProducts(product);
        }
      })
    );
  }

  private loadSimilarProducts(product: Product): void {
    if (product.category?.id) {
      this.similarProducts$ = this.productService.getProductsByCategory(product.category.id).pipe(
        map(products => products.filter(p => (p.id || (p as any).docId) !== product.id))
      );
    }
  }

  private initializeDefaults(product: Product): void {
    if (product.variants && product.variants.length > 0) {
      this.selectedAttributes = { ...product.variants[0].attributes };
      this.findMatchedVariant(product);
    } else if (product.attributes && product.attributes.length > 0) {
      product.attributes.forEach(attr => {
        this.selectedAttributes[attr.name] = attr.values[0];
      });
    }

    if (this.matchedVariant?.image) {
      this.selectedImage = this.matchedVariant.image;
    } else if (product.images && product.images.length > 0) {
      this.selectedImage = product.images[0];
    }
  }

  selectAttribute(name: string, value: string, product: Product): void {
    this.selectedAttributes[name] = value;
    this.findMatchedVariant(product);
    if (this.matchedVariant?.image) {
      this.selectedImage = this.matchedVariant.image;
    }
  }

  findMatchedVariant(product: Product): void {
    if (!product.variants) return;
    this.matchedVariant = product.variants.find(v => 
      Object.entries(this.selectedAttributes).every(([key, val]) => v.attributes[key] === val)
    ) || null;
  }

  selectImage(image: string): void {
    this.selectedImage = image;
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }
}
