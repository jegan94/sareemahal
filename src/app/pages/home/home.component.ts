import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { TestimonialsComponent } from '../../components/testimonials/testimonials.component';
import { CategoryCardsComponent } from '../../components/category-cards/category-cards.component';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ProductCardComponent, TestimonialsComponent, CategoryCardsComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  private productService = inject(ProductService);
  
  featuredProducts$: Observable<Product[]> = this.productService.getFeaturedProducts();
  allProducts$: Observable<Product[]> = this.productService.getProducts();
}
