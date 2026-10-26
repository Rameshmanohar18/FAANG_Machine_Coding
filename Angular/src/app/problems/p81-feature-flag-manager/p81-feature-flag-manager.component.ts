/** P81 — Feature Flag Manager | Asked at: LaunchDarkly */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p81-feature-flag-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p81-feature-flag-manager.component.html',
  styleUrls: ['./p81-feature-flag-manager.component.scss']
})
export class P81FeatureFlagManagerComponent {
  title = 'Feature Flag Manager';
  companies = 'LaunchDarkly';
}
