/** P111 — Document Version Control | Asked at: Notion, Confluence */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p111-document-version-control',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p111-document-version-control.component.html',
  styleUrls: ['./p111-document-version-control.component.scss']
})
export class P111DocumentVersionControlComponent {
  title = 'Document Version Control';
  companies = 'Notion, Confluence';
}
