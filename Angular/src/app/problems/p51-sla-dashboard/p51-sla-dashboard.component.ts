/** P51 — SLA Dashboard | Asked at: ServiceNow, Servion */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p51-sla-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p51-sla-dashboard.component.html',
  styleUrls: ['./p51-sla-dashboard.component.scss']
})
export class P51SlaDashboardComponent {
  title = 'SLA Dashboard';
  companies = 'ServiceNow, Servion';
}
