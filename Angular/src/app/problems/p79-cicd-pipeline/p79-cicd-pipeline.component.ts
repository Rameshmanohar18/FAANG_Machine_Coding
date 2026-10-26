/** P79 — CI/CD Pipeline Visualiser | Asked at: GitHub Actions */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p79-cicd-pipeline',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p79-cicd-pipeline.component.html',
  styleUrls: ['./p79-cicd-pipeline.component.scss']
})
export class P79CicdPipelineComponent {
  title = 'CI/CD Pipeline Visualiser';
  companies = 'GitHub Actions';
}
