/** P58 — Network Packet Analyser | Asked at: Palo Alto, HP */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p58-packet-analyser',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p58-packet-analyser.component.html',
  styleUrls: ['./p58-packet-analyser.component.scss']
})
export class P58PacketAnalyserComponent {
  title = 'Network Packet Analyser';
  companies = 'Palo Alto, HP';
}
