/** P25 — Network Monitor | Asked at: Cisco, VMware */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p25-network-monitor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p25-network-monitor.component.html',
  styleUrls: ['./p25-network-monitor.component.scss']
})
export class P25NetworkMonitorComponent {
  title = 'Network Monitor';
  companies = 'Cisco, VMware';
}
