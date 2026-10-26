/** P65 — Attendance Tracker | Asked at: PowerSchool, Servion */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p65-attendance-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p65-attendance-tracker.component.html',
  styleUrls: ['./p65-attendance-tracker.component.scss']
})
export class P65AttendanceTrackerComponent {
  title = 'Attendance Tracker';
  companies = 'PowerSchool, Servion';
}
