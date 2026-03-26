import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']
})
export class TestimonialsComponent {
  reviews = [
    {
      title: 'Testimonial A',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sed viverra nunc. Nulla et consequat enim, et dictum lorem. Vivamus et consequat est.',
      rating: 5
    },
    {
      title: 'Ijxath Dharo',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sed viverra nunc. Nulla et consequat enim, et dictum lorem. Vivamus et consequat est.',
      rating: 5
    },
    {
      title: 'Saree Mahal',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sed viverra nunc. Nulla et consequat enim, et dictum lorem. Vivamus et consequat est.',
      rating: 5
    }
  ];
  
  getStars(rating: number) {
    return new Array(rating);
  }
}
