/** P64 — Recruitment Pipeline | Asked at: Google, Servion */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p64-recruitment-pipeline',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p64-recruitment-pipeline.component.html',
  styleUrls: ['./p64-recruitment-pipeline.component.scss']
})
export class P64RecruitmentPipelineComponent {
  title = 'Recruitment Pipeline';
  companies = 'Google, Servion';
}
