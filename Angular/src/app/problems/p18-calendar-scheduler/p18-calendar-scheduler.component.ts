/** P18 — Calendar Scheduler | Asked at: ServiceNow, VMware, Intuit */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface CalEvent { id: number; date: string; title: string; type: string; time: string; color: string; }
const EVENT_TYPES: Record<string, { color: string; icon: string }> = {
  Meeting:  { color: '#a78bfa', icon: '📅' }, Deadline: { color: '#ef4444', icon: '⏰' },
  Holiday:  { color: '#10b981', icon: '🎉' }, Personal: { color: '#f59e0b', icon: '👤' },
};
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

@Component({ selector:'app-p18-calendar-scheduler', standalone:true, imports:[CommonModule,FormsModule],
  templateUrl:'./p18-calendar-scheduler.component.html', styleUrls:['./p18-calendar-scheduler.component.scss'] })
export class P18CalendarSchedulerComponent {
  today = new Date();
  year = this.today.getFullYear();
  month = this.today.getMonth();
  events: CalEvent[] = [
    { id:1, date:'2024-01-15', title:'Team Standup',     type:'Meeting',  time:'09:00', color:'#a78bfa' },
    { id:2, date:'2024-01-20', title:'Project Deadline', type:'Deadline', time:'17:00', color:'#ef4444' },
    { id:3, date:'2024-01-26', title:'Republic Day',     type:'Holiday',  time:'',      color:'#10b981' },
    { id:4, date:'2024-01-10', title:'Dentist',          type:'Personal', time:'11:00', color:'#f59e0b' },
  ];
  selected: string | null = null;
  form = { title:'', type:'Meeting', time:'09:00' };
  eventTypes = Object.keys(EVENT_TYPES);
  months = MONTHS; days = DAYS; evTypeMeta = EVENT_TYPES;
  private eid = 10;

  get monthLabel(): string { return `${MONTHS[this.month]} ${this.year}`; }
  get daysInMonth(): number { return new Date(this.year, this.month+1, 0).getDate(); }
  get firstDay(): number { return new Date(this.year, this.month, 1).getDay(); }
  get todayStr(): string { return this.toDateStr(this.today.getFullYear(), this.today.getMonth(), this.today.getDate()); }
  get cells(): (number|null)[] {
    const c: (number|null)[] = [];
    for(let i=0;i<this.firstDay;i++) c.push(null);
    for(let d=1;d<=this.daysInMonth;d++) c.push(d);
    return c;
  }

  prevMonth():void { if(this.month===0){this.month=11;this.year--;}else this.month--; }
  nextMonth():void { if(this.month===11){this.month=0;this.year++;}else this.month++; }
  toDateStr(y:number,m:number,d:number):string { return `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`; }
  dayStr(d:number):string { return this.toDateStr(this.year, this.month, d); }
  eventsForDay(ds:string):CalEvent[] { return this.events.filter(e=>e.date===ds); }
  selectDay(d:number):void { const ds=this.dayStr(d); this.selected=this.selected===ds?null:ds; }
  isToday(d:number):boolean { return this.dayStr(d)===this.todayStr; }
  isSelected(d:number):boolean { return this.dayStr(d)===this.selected; }

  addEvent():void {
    if(!this.form.title.trim()||!this.selected) return;
    this.events=[...this.events,{id:this.eid++,date:this.selected,...this.form,color:EVENT_TYPES[this.form.type].color}];
    this.form={title:'',type:'Meeting',time:'09:00'};
  }
  deleteEvent(id:number):void { this.events=this.events.filter(e=>e.id!==id); }
  formatSelectedDate():string {
    if(!this.selected) return '';
    const dt=new Date(this.selected);
    return `${DAYS[dt.getDay()]}, ${MONTHS[dt.getMonth()]} ${dt.getDate()}`;
  }
}
