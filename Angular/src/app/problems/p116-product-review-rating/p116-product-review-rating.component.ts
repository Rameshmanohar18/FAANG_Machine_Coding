/** P116 — Product Review and Rating | Asked at: Amazon, Flipkart */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p116-product-review-rating',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p116-product-review-rating.component.html',
  styleUrls: ['./p116-product-review-rating.component.scss']
})
export class P116ProductReviewRatingComponent {
  title = 'Product Review and Rating';
  companies = 'Amazon, Flipkart';
}
