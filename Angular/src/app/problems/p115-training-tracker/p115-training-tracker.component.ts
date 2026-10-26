/** P115 — Training Tracker | Asked at: ServiceNow, Workday */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p115-training-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p115-training-tracker.component.html',
  styleUrls: ['./p115-training-tracker.component.scss']
})
export class P115TrainingTrackerComponent {
  title = 'Training Tracker';
  companies = 'ServiceNow, Workday';
}
