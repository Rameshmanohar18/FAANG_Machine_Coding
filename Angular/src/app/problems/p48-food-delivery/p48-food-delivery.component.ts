/** P48 — Food Delivery | Asked at: Zomato, Swiggy */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p48-food-delivery',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p48-food-delivery.component.html',
  styleUrls: ['./p48-food-delivery.component.scss']
})
export class P48FoodDeliveryComponent {
  title = 'Food Delivery';
  companies = 'Zomato, Swiggy';
}
