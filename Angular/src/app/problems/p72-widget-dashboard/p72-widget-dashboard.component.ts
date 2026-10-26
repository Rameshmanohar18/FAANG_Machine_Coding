/** P72 — Widget Dashboard | Asked at: ServiceNow, Grafana */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p72-widget-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p72-widget-dashboard.component.html',
  styleUrls: ['./p72-widget-dashboard.component.scss']
})
export class P72WidgetDashboardComponent {
  title = 'Widget Dashboard';
  companies = 'ServiceNow, Grafana';
}
