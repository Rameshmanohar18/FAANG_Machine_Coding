/** P29 — Invoice Generator | Asked at: Intuit, Zoho */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p29-invoice-generator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p29-invoice-generator.component.html',
  styleUrls: ['./p29-invoice-generator.component.scss']
})
export class P29InvoiceGeneratorComponent {
  title = 'Invoice Generator';
  companies = 'Intuit, Zoho';
}
