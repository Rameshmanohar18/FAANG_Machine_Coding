/** P90 — OAuth Consent Screen | Asked at: Google, Microsoft */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p90-oauth-consent-screen',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p90-oauth-consent-screen.component.html',
  styleUrls: ['./p90-oauth-consent-screen.component.scss']
})
export class P90OAuthConsentScreenComponent {
  title = 'OAuth Consent Screen';
  companies = 'Google, Microsoft';
}
