/** P93 — Realtime Analytics Chart | Asked at: Mixpanel, Amplitude */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p93-realtime-analytics-chart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p93-realtime-analytics-chart.component.html',
  styleUrls: ['./p93-realtime-analytics-chart.component.scss']
})
export class P93RealtimeAnalyticsChartComponent {
  title = 'Realtime Analytics Chart';
  companies = 'Mixpanel, Amplitude';
}
