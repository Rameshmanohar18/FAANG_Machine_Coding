/** P49 — JSON Visualiser | Asked at: MongoDB, Postman */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p49-json-visualiser',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p49-json-visualiser.component.html',
  styleUrls: ['./p49-json-visualiser.component.scss']
})
export class P49JsonVisualiserComponent {
  title = 'JSON Visualiser';
  companies = 'MongoDB, Postman';
}
