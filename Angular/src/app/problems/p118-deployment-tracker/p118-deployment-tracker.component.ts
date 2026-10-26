/** P118 — Deployment Tracker | Asked at: Vercel, GitHub */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p118-deployment-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p118-deployment-tracker.component.html',
  styleUrls: ['./p118-deployment-tracker.component.scss']
})
export class P118DeploymentTrackerComponent {
  title = 'Deployment Tracker';
  companies = 'Vercel, GitHub';
}
