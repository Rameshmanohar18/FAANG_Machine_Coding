/** P59 — VPN Session Manager | Asked at: Palo Alto, HP */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p59-vpn-session-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p59-vpn-session-manager.component.html',
  styleUrls: ['./p59-vpn-session-manager.component.scss']
})
export class P59VpnSessionManagerComponent {
  title = 'VPN Session Manager';
  companies = 'Palo Alto, HP';
}
