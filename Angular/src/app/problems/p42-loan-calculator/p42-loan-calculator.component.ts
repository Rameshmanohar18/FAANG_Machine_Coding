/** P42 — Loan Calculator (EMI) | Asked at: HDFC, Intuit */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p42-loan-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p42-loan-calculator.component.html',
  styleUrls: ['./p42-loan-calculator.component.scss']
})
export class P42LoanCalculatorComponent {
  title = 'Loan Calculator (EMI)';
  companies = 'HDFC, Intuit';
}
