/** P46 — Video Streaming UI | Asked at: Netflix, YouTube */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p46-video-streaming',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p46-video-streaming.component.html',
  styleUrls: ['./p46-video-streaming.component.scss']
})
export class P46VideoStreamingComponent {
  title = 'Video Streaming UI';
  companies = 'Netflix, YouTube';
}
