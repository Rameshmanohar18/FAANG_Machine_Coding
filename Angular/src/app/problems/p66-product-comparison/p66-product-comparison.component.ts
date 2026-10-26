/** P66 — Product Comparison | Asked at: HP, Google */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p66-product-comparison',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p66-product-comparison.component.html',
  styleUrls: ['./p66-product-comparison.component.scss']
})
export class P66ProductComparisonComponent {
  title = 'Product Comparison';
  companies = 'HP, Google';
}
