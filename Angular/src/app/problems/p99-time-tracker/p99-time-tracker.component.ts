/** P99 — Time Tracker | Asked at: Toggl, Jira */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p99-time-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p99-time-tracker.component.html',
  styleUrls: ['./p99-time-tracker.component.scss']
})
export class P99TimeTrackerComponent {
  title = 'Time Tracker';
  companies = 'Toggl, Jira';
}
