/** P61 — Employee Directory | Asked at: Servion, HP */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p61-employee-directory',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p61-employee-directory.component.html',
  styleUrls: ['./p61-employee-directory.component.scss']
})
export class P61EmployeeDirectoryComponent {
  title = 'Employee Directory';
  companies = 'Servion, HP';
}
