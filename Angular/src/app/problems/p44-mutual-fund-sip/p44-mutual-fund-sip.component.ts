/** P44 — Mutual Fund SIP Calc | Asked at: Zerodha, Groww */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p44-mutual-fund-sip',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p44-mutual-fund-sip.component.html',
  styleUrls: ['./p44-mutual-fund-sip.component.scss']
})
export class P44MutualFundSipComponent {
  title = 'Mutual Fund SIP Calc';
  companies = 'Zerodha, Groww';
}
