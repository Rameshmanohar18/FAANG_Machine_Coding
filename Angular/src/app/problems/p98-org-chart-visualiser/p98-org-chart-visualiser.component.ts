/** P98 — Org Chart Visualiser | Asked at: Workday, ServiceNow */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p98-org-chart-visualiser',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p98-org-chart-visualiser.component.html',
  styleUrls: ['./p98-org-chart-visualiser.component.scss']
})
export class P98OrgChartVisualiserComponent {
  title = 'Org Chart Visualiser';
  companies = 'Workday, ServiceNow';
}
