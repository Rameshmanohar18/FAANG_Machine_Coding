/** P33 — CRM Pipeline | Asked at: Salesforce, HubSpot */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p33-crm-pipeline',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p33-crm-pipeline.component.html',
  styleUrls: ['./p33-crm-pipeline.component.scss']
})
export class P33CrmPipelineComponent {
  title = 'CRM Pipeline';
  companies = 'Salesforce, HubSpot';
}
