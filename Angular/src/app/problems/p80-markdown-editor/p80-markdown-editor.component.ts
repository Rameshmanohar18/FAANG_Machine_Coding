/** P80 — Markdown Editor | Asked at: GitHub, Notion */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p80-markdown-editor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p80-markdown-editor.component.html',
  styleUrls: ['./p80-markdown-editor.component.scss']
})
export class P80MarkdownEditorComponent {
  title = 'Markdown Editor';
  companies = 'GitHub, Notion';
}
