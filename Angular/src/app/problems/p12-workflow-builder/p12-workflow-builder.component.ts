/** P12 — Visual Workflow Builder | Asked at: ServiceNow, Zapier */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type StepStatus = 'idle'|'running'|'done'|'error';
interface Step { id:number; type:string; name:string; config:Record<string,any>; status:StepStatus; }

const STEP_TYPES: Record<string,{label:string;icon:string;color:string}> = {
  trigger:      {label:'Trigger',      icon:'⚡',color:'#a78bfa'},
  condition:    {label:'Condition',    icon:'🔀',color:'#f59e0b'},
  action:       {label:'Action',       icon:'⚙️',color:'#22d3ee'},
  delay:        {label:'Delay',        icon:'⏳',color:'#94a3b8'},
  notification: {label:'Notification', icon:'🔔',color:'#10b981'},
};

@Component({
  selector:'app-p12-workflow-builder', standalone:true, imports:[CommonModule,FormsModule],
  templateUrl:'./p12-workflow-builder.component.html',
  styleUrls:['./p12-workflow-builder.component.scss']
})
export class P12WorkflowBuilderComponent {
  stepTypes = Object.entries(STEP_TYPES);
  stepTypeMeta = STEP_TYPES;
  steps: Step[] = [this.make('trigger'), this.make('action')];
  running = false; errors: string[] = []; log: string[] = [];
  private nextId = 3; private dragIdx: number|null = null;

  make(type: string): Step {
    return { id:this.nextId++||1, type, name:STEP_TYPES[type].label,
      config: type==='delay'?{seconds:2}:{value:''}, status:'idle' };
  }
  addStep(type: string): void { this.steps = [...this.steps, this.make(type)]; }
  removeStep(id: number): void { this.steps = this.steps.filter(s => s.id!==id); }
  updateName(id:number, name:string): void { this.steps=this.steps.map(s=>s.id===id?{...s,name}:s); }
  updateConfig(id:number, key:string, val:any): void { this.steps=this.steps.map(s=>s.id===id?{...s,config:{...s.config,[key]:val}}:s); }

  onDragStart(i:number):void{this.dragIdx=i;}
  onDrop(i:number):void{
    if(this.dragIdx===null||this.dragIdx===i){this.dragIdx=null;return;}
    const arr=[...this.steps];const[m]=arr.splice(this.dragIdx,1);arr.splice(i,0,m);
    this.steps=arr;this.dragIdx=null;
  }

  validate():boolean{
    this.errors=[];
    if(!this.steps.length) this.errors.push('Workflow is empty');
    if(this.steps[0]?.type!=='trigger') this.errors.push('First step must be Trigger');
    if(this.steps.filter(s=>s.type==='trigger').length>1) this.errors.push('Only one Trigger allowed');
    return !this.errors.length;
  }

  async runWorkflow():Promise<void>{
    if(!this.validate()) return;
    this.running=true; this.log=[];
    this.steps=this.steps.map(s=>({...s,status:'idle'}));
    for(const step of this.steps){
      const delay=step.type==='delay'?(step.config['seconds']||1)*1000:800;
      this.steps=this.steps.map(s=>s.id===step.id?{...s,status:'running'}:s);
      this.log=[...this.log,`▶ Running: ${step.name}`];
      await new Promise(r=>setTimeout(r,delay));
      const failed=step.type==='condition'&&Math.random()<.2;
      this.steps=this.steps.map(s=>s.id===step.id?{...s,status:failed?'error':'done'}:s);
      this.log=[...this.log, failed?`❌ ${step.name} — failed`:`✅ ${step.name} — done`];
      if(failed) break;
    }
    this.running=false;
  }

  exportJSON():void{
    const blob=new Blob([JSON.stringify(this.steps.map(({id,type,name,config})=>({id,type,name,config})),null,2)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='workflow.json';a.click();
  }

  statusColors:Record<string,string>={idle:'var(--t3)',running:'var(--info)',done:'var(--ok)',error:'var(--err)'};
}
