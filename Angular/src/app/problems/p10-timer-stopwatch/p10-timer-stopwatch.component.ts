/**
 * P10 — Timer + Stopwatch + Countdown
 * Asked at: Google, Amazon, Razorpay
 */
import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-p10-timer-stopwatch',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './p10-timer-stopwatch.component.html',
  styleUrls: ['./p10-timer-stopwatch.component.scss']
})
export class P10TimerStopwatchComponent implements OnDestroy {
  // ── Stopwatch ──
  swElapsed = 0;
  swRunning = false;
  swLaps: number[] = [];
  private swStart = 0;
  private swBase = 0;
  private swRaf = 0;

  // ── Countdown ──
  cdDuration = 60;
  cdRemaining = 60000;
  cdRunning = false;
  cdFinished = false;
  private cdEnd = 0;
  private cdRaf = 0;

  ngOnDestroy(): void {
    cancelAnimationFrame(this.swRaf);
    cancelAnimationFrame(this.cdRaf);
  }

  // Stopwatch
  swStart_(): void {
    this.swStart = Date.now();
    this.swRunning = true;
    const tick = () => {
      this.swElapsed = this.swBase + (Date.now() - this.swStart);
      this.swRaf = requestAnimationFrame(tick);
    };
    this.swRaf = requestAnimationFrame(tick);
  }

  swPause(): void {
    cancelAnimationFrame(this.swRaf);
    this.swBase += Date.now() - this.swStart;
    this.swRunning = false;
  }

  swReset(): void {
    cancelAnimationFrame(this.swRaf);
    this.swRunning = false; this.swElapsed = 0; this.swLaps = []; this.swBase = 0;
  }

  swLap(): void { if (this.swRunning) this.swLaps = [...this.swLaps, this.swElapsed]; }

  getLapDiff(i: number): number {
    return i === 0 ? this.swLaps[0] : this.swLaps[i] - this.swLaps[i-1];
  }

  get swMinLap(): number {
    if (this.swLaps.length < 2) return -1;
    return Math.min(...this.swLaps.map((_,i) => this.getLapDiff(i)));
  }
  get swMaxLap(): number {
    if (this.swLaps.length < 2) return -1;
    return Math.max(...this.swLaps.map((_,i) => this.getLapDiff(i)));
  }

  // Countdown
  cdStart(): void {
    this.cdEnd = Date.now() + this.cdRemaining;
    this.cdRunning = true; this.cdFinished = false;
    const tick = () => {
      const left = this.cdEnd - Date.now();
      if (left <= 0) { this.cdRemaining = 0; this.cdRunning = false; this.cdFinished = true; }
      else { this.cdRemaining = left; this.cdRaf = requestAnimationFrame(tick); }
    };
    this.cdRaf = requestAnimationFrame(tick);
  }

  cdPause(): void { cancelAnimationFrame(this.cdRaf); this.cdRunning = false; }

  cdReset(): void {
    cancelAnimationFrame(this.cdRaf);
    this.cdRunning = false; this.cdFinished = false;
    this.cdRemaining = this.cdDuration * 1000;
  }

  onDurationChange(): void { this.cdRemaining = this.cdDuration * 1000; }

  get cdPct(): number { return (this.cdRemaining / (this.cdDuration * 1000)) * 100; }
  get cdCircum(): number { return 2 * Math.PI * 60; }
  get cdOffset(): number { return this.cdCircum * (1 - this.cdPct / 100); }
  get cdColor(): string { return this.cdFinished ? 'var(--err)' : this.cdRemaining < 10000 ? 'var(--warn)' : 'var(--a2)'; }

  formatTime(ms: number): string {
    const m  = Math.floor(ms / 60000);
    const s  = Math.floor((ms % 60000) / 1000);
    const cs = Math.floor((ms % 1000) / 10);
    return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}.${String(cs).padStart(2,'0')}`;
  }
}
