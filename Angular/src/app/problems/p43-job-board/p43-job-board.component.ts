/** P43 — Job Board | Asked at: LinkedIn, Naukri */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p43-job-board',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p43-job-board.component.html',
  styleUrls: ['./p43-job-board.component.scss']
})
export class P43JobBoardComponent {
  title = 'Job Board';
  companies = 'LinkedIn, Naukri';
}
