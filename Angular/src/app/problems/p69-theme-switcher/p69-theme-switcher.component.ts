/** P69 — Dark/Light Theme Switcher | Asked at: Google, Intuit */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p69-theme-switcher',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p69-theme-switcher.component.html',
  styleUrls: ['./p69-theme-switcher.component.scss']
})
export class P69ThemeSwitcherComponent {
  title = 'Dark/Light Theme Switcher';
  companies = 'Google, Intuit';
}
