/** P78 — Code Review Diff | Asked at: GitHub, GitLab */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p78-code-review-diff',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p78-code-review-diff.component.html',
  styleUrls: ['./p78-code-review-diff.component.scss']
})
export class P78CodeReviewDiffComponent {
  title = 'Code Review Diff';
  companies = 'GitHub, GitLab';
}
