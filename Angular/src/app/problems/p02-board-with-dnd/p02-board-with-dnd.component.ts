/**
 * P02 — Trello-style Board with Native DnD
 * Asked at: Atlassian, ServiceNow, Intuit
 */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Card { id: number; text: string; priority: 'high' | 'med' | 'low'; }
interface Board { [col: string]: Card[]; }

@Component({
  selector: 'app-p02-board-with-dnd',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p02-board-with-dnd.component.html',
  styleUrls: ['./p02-board-with-dnd.component.scss']
})
export class P02BoardWithDndComponent {
  cols = ['Todo', 'In Progress', 'Review', 'Done'];
  colColors: Record<string, string> = {
    'Todo': 'var(--t3)', 'In Progress': 'var(--warn)',
    'Review': 'var(--info)', 'Done': 'var(--ok)'
  };
  priorityColors: Record<string, string> = {
    high: 'var(--err)', med: 'var(--warn)', low: 'var(--ok)'
  };

  board: Board = {
    'Todo':        [{ id:1, text:'Design system audit', priority:'high' }, { id:2, text:'Write unit tests', priority:'med' }],
    'In Progress': [{ id:3, text:'Build auth flow',     priority:'high' }],
    'Review':      [{ id:4, text:'API integration',     priority:'low'  }],
    'Done':        [{ id:5, text:'Setup CI/CD',         priority:'med'  }],
  };

  inputs: Record<string, string> = { 'Todo':'', 'In Progress':'', 'Review':'', 'Done':'' };
  priorities: Record<string, string> = { 'Todo':'med', 'In Progress':'med', 'Review':'med', 'Done':'med' };
  dragOver: string | null = null;
  private dragging: { col: string; id: number } | null = null;
  private nextId = 10;

  addCard(col: string): void {
    if (!this.inputs[col].trim()) return;
    this.board[col] = [...this.board[col], {
      id: this.nextId++,
      text: this.inputs[col].trim(),
      priority: this.priorities[col] as any
    }];
    this.inputs[col] = '';
  }

  deleteCard(col: string, id: number): void {
    this.board[col] = this.board[col].filter(c => c.id !== id);
  }

  onDragStart(col: string, id: number): void { this.dragging = { col, id }; }
  onDragOver(e: DragEvent, col: string): void { e.preventDefault(); this.dragOver = col; }
  onDragLeave(): void { this.dragOver = null; }

  onDrop(destCol: string): void {
    if (!this.dragging) return;
    const { col: srcCol, id } = this.dragging;
    if (srcCol === destCol) { this.dragging = null; this.dragOver = null; return; }
    const card = this.board[srcCol].find(c => c.id === id)!;
    this.board[srcCol] = this.board[srcCol].filter(c => c.id !== id);
    this.board[destCol] = [...this.board[destCol], card];
    this.dragging = null;
    this.dragOver = null;
  }

  onKeyDown(e: KeyboardEvent, col: string): void {
    if (e.key === 'Enter') this.addCard(col);
  }
}
