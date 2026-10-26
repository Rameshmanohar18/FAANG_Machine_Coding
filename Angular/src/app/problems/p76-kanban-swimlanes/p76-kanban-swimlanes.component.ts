/** P76 — Kanban Swimlanes | Asked at: Atlassian */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p76-kanban-swimlanes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p76-kanban-swimlanes.component.html',
  styleUrls: ['./p76-kanban-swimlanes.component.scss']
})
export class P76KanbanSwimlanesComponent {
  title = 'Kanban Swimlanes';
  companies = 'Atlassian';
}
