/** P62 — Leave Request Manager | Asked at: Workday, Servion */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p62-leave-request-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p62-leave-request-manager.component.html',
  styleUrls: ['./p62-leave-request-manager.component.scss']
})
export class P62LeaveRequestManagerComponent {
  title = 'Leave Request Manager';
  companies = 'Workday, Servion';
}
