/** P102 — JSON Formatter | Asked at: Postman, MongoDB */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p102-json-formatter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p102-json-formatter.component.html',
  styleUrls: ['./p102-json-formatter.component.scss']
})
export class P102JsonFormatterComponent {
  title = 'JSON Formatter';
  companies = 'Postman, MongoDB';
}
