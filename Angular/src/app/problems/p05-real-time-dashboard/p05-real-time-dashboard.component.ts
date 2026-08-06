/**
 * P05 — Real-Time Metrics Dashboard
 * Asked at: ServiceNow, Datadog, New Relic, Intuit
 */
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface MetricConfig { key:string; label:string; unit:string; max:number; threshold:number; color:string; }

const METRICS: MetricConfig[] = [
  { key:'cpu',      label:'CPU Usage',  unit:'%',   max:100, threshold:80,  color:'#a78bfa' },
  { key:'memory',   label:'Memory',     unit:'%',   max:100, threshold:85,  color:'#22d3ee' },
  { key:'requests', label:'Req/sec',    unit:'rps', max:500, threshold:400, color:'#10b981' },
  { key:'errors',   label:'Error Rate', unit:'%',   max:20,  threshold:5,   color:'#ef4444' },
];

@Component({
  selector: 'app-p05-real-time-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './p05-real-time-dashboard.component.html',
  styleUrls: ['./p05-real-time-dashboard.component.scss']
})
export class P05RealTimeDashboardComponent implements OnInit, OnDestroy {
  metrics = METRICS;
  history: Record<string, number[]> = {};
  paused = false;
  windowSize = 30;
  alerts: string[] = [];
  private intervalId: any;

  ngOnInit(): void {
    this.metrics.forEach(m => { this.history[m.key] = [this.genValue(m.key, null)]; });
    this.startTimer();
  }

  ngOnDestroy(): void { clearInterval(this.intervalId); }

  startTimer(): void {
    if (this.intervalId) clearInterval(this.intervalId);
    if (!this.paused) {
      this.intervalId = setInterval(() => this.tick(), 1000);
    }
  }

  togglePause(): void { this.paused = !this.paused; this.startTimer(); }

  setWindow(w: number): void { this.windowSize = w; }

  tick(): void {
    const newAlerts: string[] = [];
    this.metrics.forEach(m => {
      const last = this.history[m.key].at(-1) ?? null;
      const val  = this.genValue(m.key, last);
      this.history[m.key] = [...this.history[m.key], val].slice(-120);
      if (val > m.threshold) newAlerts.push(`⚠ ${m.label} at ${val.toFixed(1)}${m.unit}`);
    });
    if (newAlerts.length) this.alerts = [...newAlerts, ...this.alerts].slice(0, 5);
  }

  genValue(key: string, prev: number | null): number {
    const base:  Record<string,number> = { cpu:45, memory:60, requests:200, errors:2 };
    const noise: Record<string,number> = { cpu:15, memory:8,  requests:80,  errors:3 };
    const b = prev ?? base[key];
    const max = key === 'errors' ? 20 : key === 'requests' ? 500 : 100;
    return Math.max(0, Math.min(max, b + (Math.random() - 0.5) * noise[key]));
  }

  getCurrent(key: string): number { return this.history[key]?.at(-1) ?? 0; }

  getWindowed(key: string): number[] { return (this.history[key] ?? []).slice(-this.windowSize); }

  getBarWidth(m: MetricConfig): string {
    return `${(this.getCurrent(m.key) / m.max) * 100}%`;
  }

  isAlert(m: MetricConfig): boolean { return this.getCurrent(m.key) > m.threshold; }

  getSparklinePoints(key: string, m: MetricConfig): string {
    const data = this.getWindowed(key);
    if (data.length < 2) return '';
    const w = 200, h = 50;
    return data.map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - (v / m.max) * h;
      return `${x},${y}`;
    }).join(' ');
  }

  getSparklineArea(key: string, m: MetricConfig): string {
    const data = this.getWindowed(key);
    if (data.length < 2) return '';
    const w = 200, h = 50;
    const pts = data.map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - (v / m.max) * h;
      return `${x},${y}`;
    });
    return `M${pts[0]} L${pts.join(' L')} L${w},${h} L0,${h} Z`;
  }
}
