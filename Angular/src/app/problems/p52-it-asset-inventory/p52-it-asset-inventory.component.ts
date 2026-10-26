/** P52 — IT Asset Inventory | Asked at: HP, ServiceNow */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p52-it-asset-inventory',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p52-it-asset-inventory.component.html',
  styleUrls: ['./p52-it-asset-inventory.component.scss']
})
export class P52ItAssetInventoryComponent {
  title = 'IT Asset Inventory';
  companies = 'HP, ServiceNow';
}
