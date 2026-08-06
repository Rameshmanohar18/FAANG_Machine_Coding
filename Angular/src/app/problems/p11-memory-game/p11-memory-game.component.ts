/**
 * P11 — Memory Card Game
 * Asked at: Google, Meta
 */
import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Card { id:number; emoji:string; flipped:boolean; matched:boolean; }

const EMOJIS = ['🎯','🎸','🎨','🎭','🎪','🎬','🎤','🎧','🎺','🎻','🥁','🎹'];

@Component({
  selector: 'app-p11-memory-game',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './p11-memory-game.component.html',
  styleUrls: ['./p11-memory-game.component.scss']
})
export class P11MemoryGameComponent implements OnDestroy {
  pairs = 8;
  cards: Card[] = [];
  selected: number[] = [];
  moves = 0; matches = 0; elapsed = 0;
  locked = false; started = false; won = false;
  private timerInterval: any;

  constructor() { this.newGame(); }
  ngOnDestroy(): void { clearInterval(this.timerInterval); }

  newGame(p = this.pairs): void {
    clearInterval(this.timerInterval);
    this.pairs = p; this.selected = []; this.moves = 0; this.matches = 0;
    this.elapsed = 0; this.locked = false; this.started = false; this.won = false;
    const emojis = EMOJIS.slice(0, p);
    this.cards = [...emojis, ...emojis]
      .map((e, i) => ({ id:i, emoji:e, flipped:false, matched:false }))
      .sort(() => Math.random() - 0.5)
      .map((c, i) => ({ ...c, id:i }));
  }

  flip(id: number): void {
    if (this.locked) return;
    const card = this.cards.find(c => c.id === id);
    if (!card || card.flipped || card.matched) return;
    if (!this.started) { this.started = true; this.timerInterval = setInterval(() => this.elapsed++, 1000); }
    this.cards = this.cards.map(c => c.id === id ? {...c, flipped:true} : c);
    const newSel = [...this.selected, id];
    if (newSel.length === 2) {
      this.moves++;
      this.locked = true;
      const [a] = newSel;
      const cardA = this.cards.find(c => c.id === a)!;
      const cardB = this.cards.find(c => c.id === id)!;
      if (cardA.emoji === cardB.emoji) {
        setTimeout(() => {
          this.cards = this.cards.map(c => c.id===a||c.id===id ? {...c, matched:true} : c);
          this.matches++;
          this.selected = []; this.locked = false;
          if (this.matches === this.pairs) { this.won = true; clearInterval(this.timerInterval); }
        }, 400);
      } else {
        setTimeout(() => {
          this.cards = this.cards.map(c => c.id===a||c.id===id ? {...c, flipped:false} : c);
          this.selected = []; this.locked = false;
        }, 1000);
      }
    } else { this.selected = newSel; }
  }

  get cols(): number { return this.pairs === 12 ? 6 : 4; }
}
