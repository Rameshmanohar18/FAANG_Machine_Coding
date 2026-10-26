/** P110 — Poll and Survey Creator | Asked at: SurveyMonkey, Typeform */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p110-poll-survey-creator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p110-poll-survey-creator.component.html',
  styleUrls: ['./p110-poll-survey-creator.component.scss']
})
export class P110PollSurveyCreatorComponent {
  title = 'Poll and Survey Creator';
  companies = 'SurveyMonkey, Typeform';
}
