/** P60 — Password Vault | Asked at: Palo Alto, Google */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p60-password-vault',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p60-password-vault.component.html',
  styleUrls: ['./p60-password-vault.component.scss']
})
export class P60PasswordVaultComponent {
  title = 'Password Vault';
  companies = 'Palo Alto, Google';
}
