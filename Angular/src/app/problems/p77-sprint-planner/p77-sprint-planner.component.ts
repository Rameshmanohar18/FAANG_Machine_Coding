/** P77 — Sprint Planner | Asked at: Atlassian, Jira */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p77-sprint-planner',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p77-sprint-planner.component.html',
  styleUrls: ['./p77-sprint-planner.component.scss']
})
export class P77SprintPlannerComponent {
  title = 'Sprint Planner';
  companies = 'Atlassian, Jira';
}
