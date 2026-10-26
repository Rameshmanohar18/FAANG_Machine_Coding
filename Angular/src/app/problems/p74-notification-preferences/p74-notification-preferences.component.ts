/** P74 — Notification Preferences | Asked at: Slack, ServiceNow */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p74-notification-preferences',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p74-notification-preferences.component.html',
  styleUrls: ['./p74-notification-preferences.component.scss']
})
export class P74NotificationPreferencesComponent {
  title = 'Notification Preferences';
  companies = 'Slack, ServiceNow';
}
