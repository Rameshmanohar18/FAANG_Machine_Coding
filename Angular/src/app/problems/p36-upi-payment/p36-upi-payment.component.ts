/** P36 — UPI Payment | Asked at: PhonePe, Paytm */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p36-upi-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p36-upi-payment.component.html',
  styleUrls: ['./p36-upi-payment.component.scss']
})
export class P36UpiPaymentComponent {
  title = 'UPI Payment';
  companies = 'PhonePe, Paytm';
}
