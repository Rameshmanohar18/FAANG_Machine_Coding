/** P56 — Quiz Engine | Asked at: Google, PowerSchool */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p56-quiz-engine',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p56-quiz-engine.component.html',
  styleUrls: ['./p56-quiz-engine.component.scss']
})
export class P56QuizEngineComponent {
  title = 'Quiz Engine';
  companies = 'Google, PowerSchool';
}
