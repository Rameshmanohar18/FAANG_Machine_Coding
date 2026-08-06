/** P16 — IT Support Ticket System | Asked at: ServiceNow, VMware, Broadcom */
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Comment { text:string; at:string; by:string; }
interface Ticket { id:string; title:string; description:string; category:string; priority:'P1'|'P2'|'P3'|'P4'; status:string; assignee:string; createdAt:number; comments:Comment[]; }

const SLA_HOURS:Record<string,number>={P1:1,P2:4,P3:8,P4:24};
const PRIORITY_COLORS:Record<string,string>={P1:'var(--err)',P2:'var(--warn)',P3:'var(--info)',P4:'var(--ok)'};
const STATUS_COLORS:Record<string,string>={'Open':'var(--err)','In Progress':'var(--warn)','Resolved':'var(--ok)','Closed':'var(--t3)'};
const AGENTS=['Alice','Bob','Charlie','Diana','Unassigned'];
const STATUSES=['Open','In Progress','Resolved','Closed'];
const CATEGORIES=['Network','Hardware','Software','Access','Email','Other'];

@Component({
  selector:'app-p16-support-ticket-system', standalone:true, imports:[CommonModule,FormsModule],
  templateUrl:'./p16-support-ticket-system.component.html',
  styleUrls:['./p16-support-ticket-system.component.scss']
})
export class P16SupportTicketSystemComponent {
  tickets:Ticket[]; agents=AGENTS; statuses=STATUSES; categories=CATEGORIES;
  prioColors=PRIORITY_COLORS; statusColors=STATUS_COLORS;
  form={title:'',category:'Software',priority:'P2' as any,description:''};
  comment=''; selected:string|null=null;
  filterStatus='All'; filterPriority='All'; filterAssignee='All';
  bulkSelected:string[]=[]; bulkAssignee='Alice';
  now=Date.now(); private tid=1000;

  constructor() {
    this.tickets=[
      {id:`TKT-${this.tid++}`,title:'VPN not connecting',description:'',category:'Network',priority:'P1',status:'In Progress',assignee:'Alice',createdAt:Date.now()-3600000*1.5,comments:[]},
      {id:`TKT-${this.tid++}`,title:'Laptop flickering',description:'',category:'Hardware',priority:'P2',status:'Open',assignee:'Bob',createdAt:Date.now()-3600000*3,comments:[]},
      {id:`TKT-${this.tid++}`,title:'SharePoint access',description:'',category:'Access',priority:'P3',status:'Open',assignee:'Unassigned',createdAt:Date.now()-3600000*6,comments:[]},
      {id:`TKT-${this.tid++}`,title:'Outlook crashing',description:'',category:'Email',priority:'P2',status:'Resolved',assignee:'Charlie',createdAt:Date.now()-3600000*10,comments:[]},
      {id:`TKT-${this.tid++}`,title:'Printer offline',description:'',category:'Hardware',priority:'P4',status:'Open',assignee:'Diana',createdAt:Date.now()-3600000*20,comments:[]},
    ];
    setInterval(()=>this.now=Date.now(),30000);
  }

  get filtered():Ticket[] {
    return this.tickets.filter(t=>{
      if(this.filterStatus!=='All'&&t.status!==this.filterStatus) return false;
      if(this.filterPriority!=='All'&&t.priority!==this.filterPriority) return false;
      if(this.filterAssignee!=='All'&&t.assignee!==this.filterAssignee) return false;
      return true;
    });
  }

  get summary() {
    return {open:this.tickets.filter(t=>t.status==='Open').length,
            inProgress:this.tickets.filter(t=>t.status==='In Progress').length,
            resolved:this.tickets.filter(t=>t.status==='Resolved').length,
            p1:this.tickets.filter(t=>t.priority==='P1'&&t.status!=='Closed').length};
  }

  slaRemaining(t:Ticket):string {
    const remaining=SLA_HOURS[t.priority]*3600000-(this.now-t.createdAt);
    if(remaining<=0) return 'BREACHED';
    const h=Math.floor(remaining/3600000),m=Math.floor((remaining%3600000)/60000);
    return `${h}h ${m}m`;
  }
  slaPct(t:Ticket):number { return Math.min(100,(this.now-t.createdAt)/(SLA_HOURS[t.priority]*3600000)*100); }
  slaBreached(t:Ticket):boolean { return this.now-t.createdAt>SLA_HOURS[t.priority]*3600000; }
  slaColor(t:Ticket):string { const p=this.slaPct(t); return this.slaBreached(t)?'var(--err)':p>75?'var(--warn)':'var(--ok)'; }

  submit():void {
    if(!this.form.title.trim()) return;
    this.tickets=[{id:`TKT-${this.tid++}`,...this.form,status:'Open',assignee:'Unassigned',createdAt:Date.now(),comments:[]}, ...this.tickets];
    this.form={title:'',category:'Software',priority:'P2',description:''};
  }
  update(id:string,changes:Partial<Ticket>):void { this.tickets=this.tickets.map(t=>t.id===id?{...t,...changes}:t); }
  addComment(id:string):void {
    if(!this.comment.trim()) return;
    this.tickets=this.tickets.map(t=>t.id===id?{...t,comments:[...t.comments,{text:this.comment,at:new Date().toLocaleTimeString(),by:'You'}]}:t);
    this.comment='';
  }
  bulkAction(action:string):void {
    this.tickets=this.tickets.map(t=>{
      if(!this.bulkSelected.includes(t.id)) return t;
      if(action==='assign') return{...t,assignee:this.bulkAssignee};
      if(action==='close')  return{...t,status:'Closed'};
      return t;
    });
    if(action==='delete') this.tickets=this.tickets.filter(t=>!this.bulkSelected.includes(t.id));
    this.bulkSelected=[];
  }
  toggleBulk(id:string):void { this.bulkSelected=this.bulkSelected.includes(id)?this.bulkSelected.filter(x=>x!==id):[...this.bulkSelected,id]; }
  toggleSelect(id:string):void { this.selected=this.selected===id?null:id; }
}
