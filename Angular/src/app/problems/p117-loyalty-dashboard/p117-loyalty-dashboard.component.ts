/** P117 — Loyalty Dashboard | Asked at: Swiggy, Zomato */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p117-loyalty-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p117-loyalty-dashboard.component.html',
  styleUrls: ['./p117-loyalty-dashboard.component.scss']
})
export class P117LoyaltyDashboardComponent {
  title = 'Loyalty Dashboard';
  companies = 'Swiggy, Zomato';
}
