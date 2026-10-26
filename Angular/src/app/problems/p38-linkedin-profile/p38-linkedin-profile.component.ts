/** P38 — LinkedIn Profile | Asked at: LinkedIn */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p38-linkedin-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p38-linkedin-profile.component.html',
  styleUrls: ['./p38-linkedin-profile.component.scss']
})
export class P38LinkedinProfileComponent {
  title = 'LinkedIn Profile';
  companies = 'LinkedIn';
}
