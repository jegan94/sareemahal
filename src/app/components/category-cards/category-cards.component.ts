import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Firestore, collection, collectionData } from '@angular/fire/firestore';
import { Observable, tap } from 'rxjs';

export interface Category {
  id?: string;
  name: string;
  image: string;
}

@Component({
  selector: 'app-category-cards',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './category-cards.component.html',
  styleUrls: ['./category-cards.component.css']
})
export class CategoryCardsComponent {
  private firestore: Firestore = inject(Firestore);
  categories$: Observable<Category[]>;

  constructor() {
    const categoriesCollection = collection(this.firestore, 'categories');
    this.categories$ = (collectionData(categoriesCollection, { idField: 'id' }) as Observable<Category[]>).pipe(
      tap(data => console.log('FIRESTORE DATA RECEIVED:', data))
    );
  }
}
