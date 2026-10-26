/** P87 — Two Factor Auth Setup | Asked at: Google, Okta */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p87-two-factor-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p87-two-factor-auth.component.html',
  styleUrls: ['./p87-two-factor-auth.component.scss']
})
export class P87TwoFactorAuthComponent {
  title = 'Two Factor Auth Setup';
  companies = 'Google, Okta';
}
