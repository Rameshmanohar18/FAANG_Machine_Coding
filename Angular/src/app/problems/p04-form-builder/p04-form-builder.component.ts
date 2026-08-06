/**
 * P04 — Dynamic Form Builder with Validation
 * Asked at: ServiceNow, Intuit, Salesforce
 */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type FieldType = 'text' | 'email' | 'number' | 'select' | 'checkbox' | 'textarea';

interface FormField {
  id: number; label: string; type: FieldType;
  required: boolean; minLen: number; options: string[];
}

@Component({
  selector: 'app-p04-form-builder',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p04-form-builder.component.html',
  styleUrls: ['./p04-form-builder.component.scss']
})
export class P04FormBuilderComponent {
  fieldTypes: FieldType[] = ['text','email','number','select','checkbox','textarea'];
  private nextId = 4;

  fields: FormField[] = [
    { id:1, label:'Full Name',  type:'text',   required:true,  minLen:2, options:[] },
    { id:2, label:'Email',      type:'email',  required:true,  minLen:0, options:[] },
    { id:3, label:'Experience', type:'select', required:false, minLen:0,
      options:['0-1 years','1-3 years','3-5 years','5+ years'] },
  ];

  values: Record<number, any> = {};
  errors: Record<number, string | null> = {};
  touched: Record<number, boolean> = {};
  submitted: Record<string, any> | null = null;

  addField(type: FieldType): void {
    const id = this.nextId++;
    this.fields = [...this.fields, {
      id, label: `${type.charAt(0).toUpperCase() + type.slice(1)} Field`,
      type, required: false, minLen: 0,
      options: type === 'select' ? ['Option 1','Option 2'] : []
    }];
  }

  removeField(id: number): void {
    this.fields = this.fields.filter(f => f.id !== id);
    delete this.values[id]; delete this.errors[id];
  }

  moveField(idx: number, dir: number): void {
    const arr = [...this.fields];
    const swap = idx + dir;
    if (swap < 0 || swap >= arr.length) return;
    [arr[idx], arr[swap]] = [arr[swap], arr[idx]];
    this.fields = arr;
  }

  updateLabel(id: number, label: string): void {
    this.fields = this.fields.map(f => f.id === id ? { ...f, label } : f);
  }

  updateRequired(id: number, required: boolean): void {
    this.fields = this.fields.map(f => f.id === id ? { ...f, required } : f);
  }

  updateMinLen(id: number, minLen: number): void {
    this.fields = this.fields.map(f => f.id === id ? { ...f, minLen } : f);
  }

  getValue(field: FormField): any {
    if (this.values[field.id] === undefined)
      return field.type === 'checkbox' ? false : '';
    return this.values[field.id];
  }

  onChange(id: number, value: any): void {
    this.values[id] = value;
    if (this.touched[id]) this.validate(id);
  }

  onBlur(id: number): void {
    this.touched[id] = true;
    this.validate(id);
  }

  validate(id: number): void {
    const field = this.fields.find(f => f.id === id)!;
    const val = this.values[id];
    this.errors[id] = this.runValidation(field, val);
  }

  runValidation(field: FormField, val: any): string | null {
    if (field.required && !val && val !== false) return 'This field is required';
    if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Invalid email';
    if (field.minLen && val && val.length < field.minLen) return `Min ${field.minLen} characters`;
    return null;
  }

  handleSubmit(): void {
    let valid = true;
    this.fields.forEach(f => {
      this.touched[f.id] = true;
      const err = this.runValidation(f, this.values[f.id]);
      this.errors[f.id] = err;
      if (err) valid = false;
    });
    if (valid) {
      this.submitted = Object.fromEntries(
        this.fields.map(f => [f.label, this.values[f.id] ?? ''])
      );
    }
  }

  getSubmittedJson(): string { return JSON.stringify(this.submitted, null, 2); }
}
