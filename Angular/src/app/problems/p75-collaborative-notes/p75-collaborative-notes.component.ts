/** P75 — Collaborative Notes | Asked at: Notion, Confluence */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p75-collaborative-notes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p75-collaborative-notes.component.html',
  styleUrls: ['./p75-collaborative-notes.component.scss']
})
export class P75CollaborativeNotesComponent {
  title = 'Collaborative Notes';
  companies = 'Notion, Confluence';
}
