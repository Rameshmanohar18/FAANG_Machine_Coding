/** P40 — Browser DevTools | Asked at: Google, Microsoft */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p40-browser-dev-tools',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p40-browser-dev-tools.component.html',
  styleUrls: ['./p40-browser-dev-tools.component.scss']
})
export class P40BrowserDevToolsComponent {
  title = 'Browser DevTools';
  companies = 'Google, Microsoft';
}
