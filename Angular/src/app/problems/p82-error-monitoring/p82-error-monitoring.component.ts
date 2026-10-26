/** P82 — Error Monitoring | Asked at: Sentry, Datadog */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p82-error-monitoring',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p82-error-monitoring.component.html',
  styleUrls: ['./p82-error-monitoring.component.scss']
})
export class P82ErrorMonitoringComponent {
  title = 'Error Monitoring';
  companies = 'Sentry, Datadog';
}
