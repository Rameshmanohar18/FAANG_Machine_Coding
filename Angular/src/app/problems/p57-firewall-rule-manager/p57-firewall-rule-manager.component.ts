/** P57 — Firewall Rule Manager | Asked at: Palo Alto Networks */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p57-firewall-rule-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p57-firewall-rule-manager.component.html',
  styleUrls: ['./p57-firewall-rule-manager.component.scss']
})
export class P57FirewallRuleManagerComponent {
  title = 'Firewall Rule Manager';
  companies = 'Palo Alto Networks';
}
