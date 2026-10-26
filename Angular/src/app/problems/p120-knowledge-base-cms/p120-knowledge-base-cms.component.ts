/** P120 — Knowledge Base CMS | Asked at: Zendesk, Notion */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p120-knowledge-base-cms',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p120-knowledge-base-cms.component.html',
  styleUrls: ['./p120-knowledge-base-cms.component.scss']
})
export class P120KnowledgeBaseCmsComponent {
  title = 'Knowledge Base CMS';
  companies = 'Zendesk, Notion';
}
