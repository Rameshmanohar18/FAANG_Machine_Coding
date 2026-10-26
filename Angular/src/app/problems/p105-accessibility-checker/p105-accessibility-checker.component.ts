/** P105 — Accessibility Checker | Asked at: Google, Microsoft */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p105-accessibility-checker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p105-accessibility-checker.component.html',
  styleUrls: ['./p105-accessibility-checker.component.scss']
})
export class P105AccessibilityCheckerComponent {
  title = 'Accessibility Checker';
  companies = 'Google, Microsoft';
}
