/** P84 — Cloud Cost Explorer | Asked at: AWS, Azure */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p84-cloud-cost-explorer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p84-cloud-cost-explorer.component.html',
  styleUrls: ['./p84-cloud-cost-explorer.component.scss']
})
export class P84CloudCostExplorerComponent {
  title = 'Cloud Cost Explorer';
  companies = 'AWS, Azure';
}
