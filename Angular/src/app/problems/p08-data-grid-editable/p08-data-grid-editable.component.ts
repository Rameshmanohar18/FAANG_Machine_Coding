/**
 * P08 — Editable Data Grid
 * Asked at: ServiceNow, Salesforce, Intuit
 */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Row { id:number; name:string; email:string; role:string; salary:number; active:boolean; }
interface Col  { key:string; label:string; type:string; options?:string[]; }

const COLUMNS: Col[] = [
  { key:'name',   label:'Name',       type:'text'   },
  { key:'email',  label:'Email',      type:'email'  },
  { key:'role',   label:'Role',       type:'select', options:['Engineer','Designer','PM','QA','DevOps'] },
  { key:'salary', label:'Salary (₹)', type:'number' },
  { key:'active', label:'Active',     type:'bool'   },
];

@Component({
  selector: 'app-p08-data-grid-editable',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p08-data-grid-editable.component.html',
  styleUrls: ['./p08-data-grid-editable.component.scss']
})
export class P08DataGridEditableComponent {
  columns = COLUMNS;
  private nextId = 10;

  rows: Row[] = [
    { id:1, name:'Alice Johnson',  email:'alice@co.com',  role:'Engineer', salary:120000, active:true  },
    { id:2, name:'Bob Smith',      email:'bob@co.com',    role:'Designer', salary:95000,  active:true  },
    { id:3, name:'Charlie Brown',  email:'charlie@co.com',role:'PM',       salary:140000, active:false },
    { id:4, name:'Diana Prince',   email:'diana@co.com',  role:'QA',       salary:85000,  active:true  },
    { id:5, name:'Edward Norton',  email:'ed@co.com',     role:'DevOps',   salary:130000, active:true  },
  ];

  selected: number[] = [];
  editing: { rowId:number; col:string } | null = null;
  editVal = '';
  sortCol: string | null = null;
  sortDir: 'asc' | 'desc' = 'asc';
  filters: Record<string,string> = {};
  deleted: Row[] | null = null;

  get displayed(): Row[] {
    let list = this.rows.filter(r =>
      this.columns.every(c => {
        const f = (this.filters[c.key] || '').toLowerCase();
        if (!f) return true;
        return String((r as any)[c.key]).toLowerCase().includes(f);
      })
    );
    if (this.sortCol) {
      const sc = this.sortCol;
      list = [...list].sort((a,b) => {
        const av = (a as any)[sc], bv = (b as any)[sc];
        const diff = typeof av === 'number' ? av-bv : String(av).localeCompare(String(bv));
        return this.sortDir === 'asc' ? diff : -diff;
      });
    }
    return list;
  }

  toggleSort(col: string): void {
    if (this.sortCol === col) this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    else { this.sortCol = col; this.sortDir = 'asc'; }
  }

  startEdit(rowId: number, col: string, val: any): void {
    this.editing = { rowId, col };
    this.editVal = String(val);
  }

  commitEdit(): void {
    if (!this.editing) return;
    const c = this.columns.find(x => x.key === this.editing!.col)!;
    let val: any = this.editVal;
    if (c.type === 'number') val = Number(this.editVal);
    if (c.type === 'bool')   val = this.editVal === 'true';
    this.rows = this.rows.map(r => r.id === this.editing!.rowId ? { ...r, [this.editing!.col]: val } : r);
    this.editing = null;
  }

  toggleSelect(id: number): void {
    this.selected = this.selected.includes(id) ? this.selected.filter(x => x!==id) : [...this.selected, id];
  }

  toggleAll(): void {
    this.selected = this.selected.length === this.displayed.length ? [] : this.displayed.map(r => r.id);
  }

  deleteSelected(): void {
    this.deleted = this.rows.filter(r => this.selected.includes(r.id));
    this.rows = this.rows.filter(r => !this.selected.includes(r.id));
    this.selected = [];
  }

  undo(): void {
    if (!this.deleted) return;
    this.rows = [...this.rows, ...this.deleted];
    this.deleted = null;
  }

  addRow(): void {
    this.rows = [...this.rows, { id:this.nextId++, name:'New Employee', email:'new@co.com', role:'Engineer', salary:80000, active:true }];
  }

  exportCSV(): void {
    const header = this.columns.map(c => c.label).join(',');
    const body = this.rows.map(r => this.columns.map(c => (r as any)[c.key]).join(',')).join('\n');
    const blob = new Blob([header+'\n'+body], { type:'text/csv' });
    const a = document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='data.csv'; a.click();
  }
}
