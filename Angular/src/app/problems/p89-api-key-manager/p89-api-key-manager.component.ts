/** P89 — API Key Manager | Asked at: Stripe, Twilio */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p89-api-key-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p89-api-key-manager.component.html',
  styleUrls: ['./p89-api-key-manager.component.scss']
})
export class P89ApiKeyManagerComponent {
  title = 'API Key Manager';
  companies = 'Stripe, Twilio';
}
