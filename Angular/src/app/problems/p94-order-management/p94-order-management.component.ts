/** P94 — Order Management | Asked at: Shopify, Amazon */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p94-order-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p94-order-management.component.html',
  styleUrls: ['./p94-order-management.component.scss']
})
export class P94OrderManagementComponent {
  title = 'Order Management';
  companies = 'Shopify, Amazon';
}
