/** P73 — Log Viewer | Asked at: Datadog, Splunk */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p73-log-viewer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p73-log-viewer.component.html',
  styleUrls: ['./p73-log-viewer.component.scss']
})
export class P73LogViewerComponent {
  title = 'Log Viewer';
  companies = 'Datadog, Splunk';
}
