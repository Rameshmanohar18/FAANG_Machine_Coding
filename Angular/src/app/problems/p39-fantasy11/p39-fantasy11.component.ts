/** P39 — Fantasy Cricket | Asked at: Dream11, MPL */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p39-fantasy11',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p39-fantasy11.component.html',
  styleUrls: ['./p39-fantasy11.component.scss']
})
export class P39Fantasy11Component {
  title = 'Fantasy Cricket';
  companies = 'Dream11, MPL';
}
