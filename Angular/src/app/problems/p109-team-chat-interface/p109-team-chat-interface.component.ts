/** P109 — Team Chat Interface | Asked at: Slack, Microsoft Teams */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p109-team-chat-interface',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p109-team-chat-interface.component.html',
  styleUrls: ['./p109-team-chat-interface.component.scss']
})
export class P109TeamChatInterfaceComponent {
  title = 'Team Chat Interface';
  companies = 'Slack, Microsoft Teams';
}
