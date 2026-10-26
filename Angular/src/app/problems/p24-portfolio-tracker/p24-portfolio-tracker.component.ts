/** P24 — Portfolio Tracker | Asked at: Zerodha, Groww */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p24-portfolio-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p24-portfolio-tracker.component.html',
  styleUrls: ['./p24-portfolio-tracker.component.scss']
})
export class P24PortfolioTrackerComponent {
  title = 'Portfolio Tracker';
  companies = 'Zerodha, Groww';
}
