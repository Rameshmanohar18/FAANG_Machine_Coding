/** P88 — Role and Permission Manager | Asked at: Okta, ServiceNow */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p88-role-permission-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p88-role-permission-manager.component.html',
  styleUrls: ['./p88-role-permission-manager.component.scss']
})
export class P88RolePermissionManagerComponent {
  title = 'Role and Permission Manager';
  companies = 'Okta, ServiceNow';
}
