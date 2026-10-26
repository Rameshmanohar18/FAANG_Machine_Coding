/** P85 — DNS Record Manager | Asked at: Cloudflare, AWS */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p85-dns-record-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p85-dns-record-manager.component.html',
  styleUrls: ['./p85-dns-record-manager.component.scss']
})
export class P85DnsRecordManagerComponent {
  title = 'DNS Record Manager';
  companies = 'Cloudflare, AWS';
}
