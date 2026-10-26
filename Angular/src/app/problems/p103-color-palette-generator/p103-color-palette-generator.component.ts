/** P103 — Color Palette Generator | Asked at: Figma, Adobe */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p103-color-palette-generator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p103-color-palette-generator.component.html',
  styleUrls: ['./p103-color-palette-generator.component.scss']
})
export class P103ColorPaletteGeneratorComponent {
  title = 'Color Palette Generator';
  companies = 'Figma, Adobe';
}
