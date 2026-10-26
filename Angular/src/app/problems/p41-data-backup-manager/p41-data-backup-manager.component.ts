/** P41 — Data Backup Manager | Asked at: HP, VMware */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p41-data-backup-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p41-data-backup-manager.component.html',
  styleUrls: ['./p41-data-backup-manager.component.scss']
})
export class P41DataBackupManagerComponent {
  title = 'Data Backup Manager';
  companies = 'HP, VMware';
}
