/** P101 — Regex Tester | Asked at: Google, Dev Tools */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p101-regex-tester',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p101-regex-tester.component.html',
  styleUrls: ['./p101-regex-tester.component.scss']
})
export class P101RegexTesterComponent {
  title = 'Regex Tester';
  companies = 'Google, Dev Tools';
}
