/** P32 — Survey Builder | Asked at: SurveyMonkey, Zoho */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p32-survey-builder',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p32-survey-builder.component.html',
  styleUrls: ['./p32-survey-builder.component.scss']
})
export class P32SurveyBuilderComponent {
  title = 'Survey Builder';
  companies = 'SurveyMonkey, Zoho';
}
