/** P63 — Payslip Generator | Asked at: Intuit, Servion */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p63-payslip-generator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p63-payslip-generator.component.html',
  styleUrls: ['./p63-payslip-generator.component.scss']
})
export class P63PayslipGeneratorComponent {
  title = 'Payslip Generator';
  companies = 'Intuit, Servion';
}
