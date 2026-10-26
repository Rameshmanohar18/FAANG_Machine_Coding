/** P97 — Retrospective Board | Asked at: Atlassian */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p97-retrospective-board',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p97-retrospective-board.component.html',
  styleUrls: ['./p97-retrospective-board.component.scss']
})
export class P97RetrospectiveBoardComponent {
  title = 'Retrospective Board';
  companies = 'Atlassian';
}
