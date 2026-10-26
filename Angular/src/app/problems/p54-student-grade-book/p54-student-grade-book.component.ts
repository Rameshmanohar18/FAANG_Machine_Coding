/** P54 — Student Grade Book | Asked at: PowerSchool, Google */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p54-student-grade-book',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p54-student-grade-book.component.html',
  styleUrls: ['./p54-student-grade-book.component.scss']
})
export class P54StudentGradeBookComponent {
  title = 'Student Grade Book';
  companies = 'PowerSchool, Google';
}
