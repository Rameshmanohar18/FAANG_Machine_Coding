/** P31 — Device Manager | Asked at: Cisco, HP */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p31-device-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p31-device-manager.component.html',
  styleUrls: ['./p31-device-manager.component.scss']
})
export class P31DeviceManagerComponent {
  title = 'Device Manager';
  companies = 'Cisco, HP';
}
