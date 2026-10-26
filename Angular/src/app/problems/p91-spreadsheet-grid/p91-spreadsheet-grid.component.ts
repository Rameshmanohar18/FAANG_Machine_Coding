/** P91 — Spreadsheet Grid | Asked at: Google Sheets, Airtable */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p91-spreadsheet-grid',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p91-spreadsheet-grid.component.html',
  styleUrls: ['./p91-spreadsheet-grid.component.scss']
})
export class P91SpreadsheetGridComponent {
  title = 'Spreadsheet Grid';
  companies = 'Google Sheets, Airtable';
}
