/** P112 — Video Call Lobby | Asked at: Zoom, Google Meet */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p112-video-call-lobby',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p112-video-call-lobby.component.html',
  styleUrls: ['./p112-video-call-lobby.component.scss']
})
export class P112VideoCallLobbyComponent {
  title = 'Video Call Lobby';
  companies = 'Zoom, Google Meet';
}
