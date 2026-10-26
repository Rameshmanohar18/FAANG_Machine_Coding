/** P71 — Onboarding Wizard | Asked at: ServiceNow, Salesforce */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p71-onboarding-wizard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p71-onboarding-wizard.component.html',
  styleUrls: ['./p71-onboarding-wizard.component.scss']
})
export class P71OnboardingWizardComponent {
  title = 'Onboarding Wizard';
  companies = 'ServiceNow, Salesforce';
}
