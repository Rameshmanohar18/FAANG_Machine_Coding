/** P104 — Design Token Editor | Asked at: Figma, Shopify */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p104-design-token-editor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p104-design-token-editor.component.html',
  styleUrls: ['./p104-design-token-editor.component.scss']
})
export class P104DesignTokenEditorComponent {
  title = 'Design Token Editor';
  companies = 'Figma, Shopify';
}
