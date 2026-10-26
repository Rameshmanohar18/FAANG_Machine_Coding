/** P34 — Code Playground | Asked at: CodeSandbox, Google */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p34-code-playground',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p34-code-playground.component.html',
  styleUrls: ['./p34-code-playground.component.scss']
})
export class P34CodePlaygroundComponent {
  title = 'Code Playground';
  companies = 'CodeSandbox, Google';
}
