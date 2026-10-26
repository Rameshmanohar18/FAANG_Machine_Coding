/** P27 — Customer Support Chat | Asked at: Freshworks, Zoho */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p27-customer-support',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p27-customer-support.component.html',
  styleUrls: ['./p27-customer-support.component.scss']
})
export class P27CustomerSupportComponent {
  title = 'Customer Support Chat';
  companies = 'Freshworks, Zoho';
}
