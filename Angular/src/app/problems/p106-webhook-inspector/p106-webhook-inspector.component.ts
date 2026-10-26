/** P106 — Webhook Inspector | Asked at: Stripe, GitHub */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p106-webhook-inspector',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p106-webhook-inspector.component.html',
  styleUrls: ['./p106-webhook-inspector.component.scss']
})
export class P106WebhookInspectorComponent {
  title = 'Webhook Inspector';
  companies = 'Stripe, GitHub';
}
