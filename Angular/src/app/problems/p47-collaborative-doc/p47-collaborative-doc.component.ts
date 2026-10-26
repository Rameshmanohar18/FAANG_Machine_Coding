/** P47 — Collaborative Document | Asked at: Notion, Confluence */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p47-collaborative-doc',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p47-collaborative-doc.component.html',
  styleUrls: ['./p47-collaborative-doc.component.scss']
})
export class P47CollaborativeDocComponent {
  title = 'Collaborative Document';
  companies = 'Notion, Confluence';
}
