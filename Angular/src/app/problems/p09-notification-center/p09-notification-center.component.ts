/**
 * P09 — Notification Center
 * Asked at: Meta, Slack, ServiceNow
 */
import { Component, OnInit, OnDestroy, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Notif { id:number; type:'mention'|'system'|'update'|'alert'; title:string; body:string; read:boolean; time:number; }

@Component({
  selector: 'app-p09-notification-center',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './p09-notification-center.component.html',
  styleUrls: ['./p09-notification-center.component.scss']
})
export class P09NotificationCenterComponent {
  open = false;
  filter: 'all'|'unread'|'mentions'|'system' = 'all';

  typeIcons: Record<string,string> = { mention:'💬', system:'⚙️', update:'🔄', alert:'🚨' };
  typeColors: Record<string,string> = { mention:'var(--a2)', system:'var(--info)', update:'var(--ok)', alert:'var(--err)' };

  notifs: Notif[] = [
    { id:1, type:'mention', title:'Alice mentioned you',   body:'Hey, review my PR?',              read:false, time:Date.now()-120000  },
    { id:2, type:'alert',   title:'Build failed',          body:'CI failed on step 3',             read:false, time:Date.now()-300000  },
    { id:3, type:'system',  title:'Scheduled maintenance', body:'Downtime Sun 2–4 AM',             read:false, time:Date.now()-600000  },
    { id:4, type:'update',  title:'New version available', body:'v2.4.0 ready to deploy',          read:true,  time:Date.now()-3600000 },
    { id:5, type:'mention', title:'Bob replied to you',    body:'Looks good! Merging now.',        read:true,  time:Date.now()-7200000 },
    { id:6, type:'alert',   title:'High memory usage',     body:'Server at 92% — check now',      read:false, time:Date.now()-900000  },
  ];

  constructor(private el: ElementRef) {}

  @HostListener('document:mousedown', ['$event'])
  onDocClick(e: MouseEvent): void {
    if (this.open && !this.el.nativeElement.contains(e.target)) this.open = false;
  }

  get unreadCount(): number { return this.notifs.filter(n => !n.read).length; }

  get filtered(): Notif[] {
    return this.notifs.filter(n => {
      if (this.filter === 'unread')   return !n.read;
      if (this.filter === 'mentions') return n.type === 'mention';
      if (this.filter === 'system')   return n.type === 'system' || n.type === 'alert';
      return true;
    });
  }

  markRead(id: number): void { this.notifs = this.notifs.map(n => n.id===id ? {...n,read:true} : n); }
  markAllRead(): void { this.notifs = this.notifs.map(n => ({...n,read:true})); }
  remove(id: number): void { this.notifs = this.notifs.filter(n => n.id !== id); }

  timeAgo(ts: number): string {
    const d = (Date.now()-ts)/1000;
    if (d < 60)    return `${Math.floor(d)}s ago`;
    if (d < 3600)  return `${Math.floor(d/60)}m ago`;
    if (d < 86400) return `${Math.floor(d/3600)}h ago`;
    return `${Math.floor(d/86400)}d ago`;
  }
}
