import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product, ProductVariant } from '../../models/product.model';
import { Observable, switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  product$: Observable<Product | undefined>;
  selectedImage: string = '';
  selectedAttributes: Record<string, string> = {};
  matchedVariant: ProductVariant | null = null;

  constructor() {
    this.product$ = this.route.params.pipe(
      switchMap(params => this.productService.getProductById(params['id'])),
      tap(product => {
        if (product) {
          this.initializeDefaults(product);
        }
      })
    );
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

    // Set initial image: Variant image > First Product Image > Placeholder
    if (this.matchedVariant?.image) {
      this.selectedImage = this.matchedVariant.image;
    } else if (product.images && product.images.length > 0) {
      this.selectedImage = product.images[0];
    }
  }

  selectAttribute(name: string, value: string, product: Product): void {
    this.selectedAttributes[name] = value;
    this.findMatchedVariant(product);

    // If the new variant has a specific image, switch to it automatically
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
}
