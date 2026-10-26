/** P70 — Drag Drop File Organiser | Asked at: Google Drive, HP */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p70-drag-drop-file-organiser',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p70-drag-drop-file-organiser.component.html',
  styleUrls: ['./p70-drag-drop-file-organiser.component.scss']
})
export class P70DragDropFileOrganiserComponent {
  title = 'Drag Drop File Organiser';
  companies = 'Google Drive, HP';
}
