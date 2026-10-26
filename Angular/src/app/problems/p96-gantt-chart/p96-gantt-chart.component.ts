/** P96 — Gantt Chart | Asked at: Monday.com, Asana */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p96-gantt-chart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p96-gantt-chart.component.html',
  styleUrls: ['./p96-gantt-chart.component.scss']
})
export class P96GanttChartComponent {
  title = 'Gantt Chart';
  companies = 'Monday.com, Asana';
}
