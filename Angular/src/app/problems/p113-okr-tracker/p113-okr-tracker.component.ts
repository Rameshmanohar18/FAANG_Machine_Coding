/** P113 — OKR Tracker | Asked at: Google, Workday */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p113-okr-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p113-okr-tracker.component.html',
  styleUrls: ['./p113-okr-tracker.component.scss']
})
export class P113OkrTrackerComponent {
  title = 'OKR Tracker';
  companies = 'Google, Workday';
}
