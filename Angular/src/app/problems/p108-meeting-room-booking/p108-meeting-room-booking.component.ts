/** P108 — Meeting Room Booking | Asked at: Google, ServiceNow */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p108-meeting-room-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p108-meeting-room-booking.component.html',
  styleUrls: ['./p108-meeting-room-booking.component.scss']
})
export class P108MeetingRoomBookingComponent {
  title = 'Meeting Room Booking';
  companies = 'Google, ServiceNow';
}
