/** P14 — Multi-Level Approval Workflow | Asked at: ServiceNow, VMware, JP Morgan */
import { Component } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Level { role:string; threshold:number; color:string; status:'pending'|'approved'|'rejected'; comment:string; decidedAt:string|null; }
interface Request { id:number; title:string; type:string; amount:number; justification:string; status:string; levels:Level[]; currentLevel:number; auditTrail:AuditEntry[]; }
interface AuditEntry { action:string; by:string; at:string; comment:string; }

const ALL_LEVELS = [
  {role:'Manager',threshold:0,color:'var(--info)'},
  {role:'Director',threshold:50000,color:'var(--a2)'},
  {role:'CFO',threshold:200000,color:'var(--warn)'},
];
const REQ_TYPES = ['Software License','Hardware Purchase','Travel','Training','Vendor Contract','Other'];

@Component({
  selector:'app-p14-approval-workflow', standalone:true, imports:[CommonModule,FormsModule,DecimalPipe],
  templateUrl:'./p14-approval-workflow.component.html',
  styleUrls:['./p14-approval-workflow.component.scss']
})
export class P14ApprovalWorkflowComponent {
  reqTypes=REQ_TYPES;
  requests:Request[]=[];
  form={title:'',type:'Software License',amount:'',justification:''};
  errors:Record<string,string>={};
  selected:number|null=null;
  comment='';
  notifications:{id:number;msg:string}[]=[];
  private nid=100;

  get previewChain():string {
    const amt=+this.form.amount;
    if(!amt) return '';
    return ALL_LEVELS.filter(l=>amt>=l.threshold).map(l=>l.role).join(' → ');
  }

  validate():boolean {
    this.errors={};
    if(!this.form.title.trim()) this.errors['title']='Required';
    if(!this.form.amount||+this.form.amount<=0) this.errors['amount']='Enter valid amount';
    if(!this.form.justification.trim()) this.errors['justification']='Required';
    return !Object.keys(this.errors).length;
  }

  submitRequest():void {
    if(!this.validate()) return;
    const amount=+this.form.amount;
    const levels=ALL_LEVELS.filter(l=>amount>=l.threshold).map(l=>({...l,status:'pending' as any,comment:'',decidedAt:null}));
    this.requests=[{id:this.nid++,...this.form,amount,status:'pending',levels,currentLevel:0,
      auditTrail:[{action:'Submitted',by:'You',at:new Date().toLocaleTimeString(),comment:''}]
    },...this.requests];
    this.notify(`📨 "${this.form.title}" submitted — awaiting ${levels[0].role}`);
    this.form={title:'',type:'Software License',amount:'',justification:''};
  }

  decide(reqId:number, decision:'approved'|'rejected'):void {
    this.requests=this.requests.map(req=>{
      if(req.id!==reqId) return req;
      const levels=[...req.levels];
      const ci=req.currentLevel;
      levels[ci]={...levels[ci],status:decision,comment:this.comment,decidedAt:new Date().toLocaleTimeString()};
      const trail=[...req.auditTrail,{action:decision==='approved'?'Approved':'Rejected',by:levels[ci].role,at:new Date().toLocaleTimeString(),comment:this.comment}];
      let status=req.status; let nextLevel=ci;
      if(decision==='rejected'){status='rejected';this.notify(`❌ "${req.title}" rejected`);}
      else if(ci+1<levels.length){nextLevel=ci+1;status='pending';this.notify(`✅ Approved by ${levels[ci].role}`);}
      else{status='approved';this.notify(`🎉 "${req.title}" fully approved!`);}
      return{...req,levels,currentLevel:nextLevel,status,auditTrail:trail};
    });
    this.comment=''; this.selected=null;
  }

  notify(msg:string):void {
    const id=Date.now();
    this.notifications=[{id,msg},...this.notifications].slice(0,5);
    setTimeout(()=>this.notifications=this.notifications.filter(n=>n.id!==id),4000);
  }

  toggleSelect(id:number):void { this.selected=this.selected===id?null:id; }
}
