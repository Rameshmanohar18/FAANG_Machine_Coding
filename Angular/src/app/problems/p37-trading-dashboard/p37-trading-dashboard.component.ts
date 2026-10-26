/** P37 — Trading Dashboard | Asked at: Zerodha, JP Morgan */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p37-trading-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p37-trading-dashboard.component.html',
  styleUrls: ['./p37-trading-dashboard.component.scss']
})
export class P37TradingDashboardComponent {
  title = 'Trading Dashboard';
  companies = 'Zerodha, JP Morgan';
}
