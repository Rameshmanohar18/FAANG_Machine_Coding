/** P30 — Transaction History | Asked at: Visa, PayPal */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p30-transaction-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p30-transaction-history.component.html',
  styleUrls: ['./p30-transaction-history.component.scss']
})
export class P30TransactionHistoryComponent {
  title = 'Transaction History';
  companies = 'Visa, PayPal';
}
