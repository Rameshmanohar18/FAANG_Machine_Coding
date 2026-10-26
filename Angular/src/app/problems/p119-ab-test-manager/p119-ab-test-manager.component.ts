/** P119 — A/B Test Manager | Asked at: Optimizely, LaunchDarkly */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p119-ab-test-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p119-ab-test-manager.component.html',
  styleUrls: ['./p119-ab-test-manager.component.scss']
})
export class P119AbTestManagerComponent {
  title = 'A/B Test Manager';
  companies = 'Optimizely, LaunchDarkly';
}
