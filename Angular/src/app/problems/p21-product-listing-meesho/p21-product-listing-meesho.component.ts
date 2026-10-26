/** P21 — Product Listing | Asked at: Meesho, Flipkart */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p21-product-listing-meesho',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p21-product-listing-meesho.component.html',
  styleUrls: ['./p21-product-listing-meesho.component.scss']
})
export class P21ProductListingMeeshoComponent {
  title = 'Product Listing';
  companies = 'Meesho, Flipkart';
}
