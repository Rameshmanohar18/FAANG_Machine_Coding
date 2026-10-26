/** P26 — Agile Sprint Board | Asked at: Atlassian, Jira */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p26-agile-board',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p26-agile-board.component.html',
  styleUrls: ['./p26-agile-board.component.scss']
})
export class P26AgileBoardComponent {
  title = 'Agile Sprint Board';
  companies = 'Atlassian, Jira';
}
