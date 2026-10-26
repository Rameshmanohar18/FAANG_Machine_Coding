/** P23 — Social Feed | Asked at: Sprinklr, Meta */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p23-social-feed',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p23-social-feed.component.html',
  styleUrls: ['./p23-social-feed.component.scss']
})
export class P23SocialFeedComponent {
  title = 'Social Feed';
  companies = 'Sprinklr, Meta';
}
