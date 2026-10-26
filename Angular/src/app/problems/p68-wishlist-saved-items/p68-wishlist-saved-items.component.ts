/** P68 — Wishlist and Saved Items | Asked at: Amazon, HP */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p68-wishlist-saved-items',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p68-wishlist-saved-items.component.html',
  styleUrls: ['./p68-wishlist-saved-items.component.scss']
})
export class P68WishlistSavedItemsComponent {
  title = 'Wishlist and Saved Items';
  companies = 'Amazon, HP';
}
