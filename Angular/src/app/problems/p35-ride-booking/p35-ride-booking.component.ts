/** P35 — Ride Booking | Asked at: Ola, Uber */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p35-ride-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p35-ride-booking.component.html',
  styleUrls: ['./p35-ride-booking.component.scss']
})
export class P35RideBookingComponent {
  title = 'Ride Booking';
  companies = 'Ola, Uber';
}
