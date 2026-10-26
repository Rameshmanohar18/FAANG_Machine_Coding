/** P67 — Flash Sale Countdown | Asked at: Flipkart, Intuit */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p67-flash-sale-countdown',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p67-flash-sale-countdown.component.html',
  styleUrls: ['./p67-flash-sale-countdown.component.scss']
})
export class P67FlashSaleCountdownComponent {
  title = 'Flash Sale Countdown';
  companies = 'Flipkart, Intuit';
}
