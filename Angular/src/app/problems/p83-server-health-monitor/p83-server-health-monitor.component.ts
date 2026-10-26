/** P83 — Server Health Monitor | Asked at: AWS, Cisco */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p83-server-health-monitor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p83-server-health-monitor.component.html',
  styleUrls: ['./p83-server-health-monitor.component.scss']
})
export class P83ServerHealthMonitorComponent {
  title = 'Server Health Monitor';
  companies = 'AWS, Cisco';
}
