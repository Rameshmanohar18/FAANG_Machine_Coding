/** P100 — Expense Report Submitter | Asked at: Intuit, Workday */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p100-expense-report-submitter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p100-expense-report-submitter.component.html',
  styleUrls: ['./p100-expense-report-submitter.component.scss']
})
export class P100ExpenseReportSubmitterComponent {
  title = 'Expense Report Submitter';
  companies = 'Intuit, Workday';
}
