/** P53 — Incident Timeline | Asked at: ServiceNow, PAN */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p53-incident-timeline',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p53-incident-timeline.component.html',
  styleUrls: ['./p53-incident-timeline.component.scss']
})
export class P53IncidentTimelineComponent {
  title = 'Incident Timeline';
  companies = 'ServiceNow, PAN';
}
