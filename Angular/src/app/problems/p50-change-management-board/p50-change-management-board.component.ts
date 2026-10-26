/** P50 — Change Management Board | Asked at: ServiceNow, Jira */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p50-change-management-board',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p50-change-management-board.component.html',
  styleUrls: ['./p50-change-management-board.component.scss']
})
export class P50ChangeManagementBoardComponent {
  title = 'Change Management Board';
  companies = 'ServiceNow, Jira';
}
