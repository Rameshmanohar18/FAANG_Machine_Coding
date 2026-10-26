/** P22 — Payment Checkout | Asked at: Razorpay, Stripe */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p22-payment-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p22-payment-checkout.component.html',
  styleUrls: ['./p22-payment-checkout.component.scss']
})
export class P22PaymentCheckoutComponent {
  title = 'Payment Checkout';
  companies = 'Razorpay, Stripe';
}
