/** P107 — Env Variables Manager | Asked at: Vercel, Netlify */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p107-env-variables-manager',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p107-env-variables-manager.component.html',
  styleUrls: ['./p107-env-variables-manager.component.scss']
})
export class P107EnvVariablesManagerComponent {
  title = 'Env Variables Manager';
  companies = 'Vercel, Netlify';
}
