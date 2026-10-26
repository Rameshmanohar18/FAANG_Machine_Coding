/** P45 — API Tester (Postman-lite) | Asked at: Postman, ServiceNow */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p45-api-tester',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p45-api-tester.component.html',
  styleUrls: ['./p45-api-tester.component.scss']
})
export class P45ApiTesterComponent {
  title = 'API Tester (Postman-lite)';
  companies = 'Postman, ServiceNow';
}
