/** P55 — Course Enrollment | Asked at: PowerSchool, Altimetrik */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p55-course-enrollment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p55-course-enrollment.component.html',
  styleUrls: ['./p55-course-enrollment.component.scss']
})
export class P55CourseEnrollmentComponent {
  title = 'Course Enrollment';
  companies = 'PowerSchool, Altimetrik';
}
