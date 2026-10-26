/** P95 — Shopping Cart | Asked at: Flipkart, Amazon */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p95-shopping-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p95-shopping-cart.component.html',
  styleUrls: ['./p95-shopping-cart.component.scss']
})
export class P95ShoppingCartComponent {
  title = 'Shopping Cart';
  companies = 'Flipkart, Amazon';
}
