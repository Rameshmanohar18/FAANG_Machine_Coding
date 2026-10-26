/** P92 — Heatmap Calendar | Asked at: GitHub, GitLab */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p92-heatmap-calendar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p92-heatmap-calendar.component.html',
  styleUrls: ['./p92-heatmap-calendar.component.scss']
})
export class P92HeatmapCalendarComponent {
  title = 'Heatmap Calendar';
  companies = 'GitHub, GitLab';
}
