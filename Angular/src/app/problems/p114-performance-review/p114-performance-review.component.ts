/** P114 — Performance Review | Asked at: Workday, Lattice */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p114-performance-review',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p114-performance-review.component.html',
  styleUrls: ['./p114-performance-review.component.scss']
})
export class P114PerformanceReviewComponent {
  title = 'Performance Review';
  companies = 'Workday, Lattice';
}
