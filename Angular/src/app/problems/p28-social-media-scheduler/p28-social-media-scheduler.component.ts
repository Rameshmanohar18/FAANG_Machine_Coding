/** P28 — Social Media Scheduler | Asked at: Sprinklr, Hootsuite */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p28-social-media-scheduler',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p28-social-media-scheduler.component.html',
  styleUrls: ['./p28-social-media-scheduler.component.scss']
})
export class P28SocialMediaSchedulerComponent {
  title = 'Social Media Scheduler';
  companies = 'Sprinklr, Hootsuite';
}
