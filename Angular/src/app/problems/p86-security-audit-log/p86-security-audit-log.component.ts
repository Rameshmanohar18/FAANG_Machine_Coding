/** P86 — Security Audit Log | Asked at: Palo Alto, AWS */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p86-security-audit-log',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p86-security-audit-log.component.html',
  styleUrls: ['./p86-security-audit-log.component.scss']
})
export class P86SecurityAuditLogComponent {
  title = 'Security Audit Log';
  companies = 'Palo Alto, AWS';
}
