/** P19 — Interactive Network Diagram | Asked at: VMware, Broadcom, ServiceNow */
import { Component, ElementRef, ViewChild, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Node { id:number; label:string; type:string; x:number; y:number; status:'healthy'|'warning'|'down'; }
const NODE_TYPES:Record<string,{icon:string;color:string}> = {
  Server:{icon:'🖥',color:'#a78bfa'}, Database:{icon:'🗄',color:'#22d3ee'},
  Service:{icon:'⚙️',color:'#10b981'}, Client:{icon:'💻',color:'#f59e0b'}, LoadBalancer:{icon:'⚖️',color:'#ef4444'},
};
const STATUS_COLORS:Record<string,string>={healthy:'#10b981',warning:'#f59e0b',down:'#ef4444'};

@Component({ selector:'app-p19-network-diagram', standalone:true, imports:[CommonModule,FormsModule],
  templateUrl:'./p19-network-diagram.component.html', styleUrls:['./p19-network-diagram.component.scss'] })
export class P19NetworkDiagramComponent implements OnDestroy {
  @ViewChild('svgEl') svgRef!: ElementRef;
  nodeTypes = Object.keys(NODE_TYPES); ntMeta = NODE_TYPES; statusColors = STATUS_COLORS;
  private nid = 10;
  nodes: Node[] = [
    {id:1,label:'Load Balancer',type:'LoadBalancer',x:350,y:60,  status:'healthy'},
    {id:2,label:'Web Server 1', type:'Server',      x:180,y:180, status:'healthy'},
    {id:3,label:'Web Server 2', type:'Server',      x:520,y:180, status:'warning'},
    {id:4,label:'API Gateway',  type:'Service',     x:350,y:180, status:'healthy'},
    {id:5,label:'Auth Service', type:'Service',     x:180,y:300, status:'healthy'},
    {id:6,label:'Main DB',      type:'Database',    x:350,y:300, status:'healthy'},
    {id:7,label:'Cache',        type:'Database',    x:520,y:300, status:'down'},
    {id:8,label:'Client App',   type:'Client',      x:350,y:420, status:'healthy'},
  ];
  edges: [number,number][] = [[1,2],[1,3],[1,4],[4,5],[4,6],[4,7],[2,6],[3,6],[8,4]];
  selected: number|null = null; hovered: number|null = null;
  dragging: {id:number;ox:number;oy:number}|null = null;
  addEdgeMode: number|null = null;
  newNode = {label:'New Node',type:'Server'};
  private mmHandler = (e:MouseEvent) => this.onMouseMove(e);
  private muHandler = () => this.onMouseUp();

  constructor() { window.addEventListener('mousemove',this.mmHandler); window.addEventListener('mouseup',this.muHandler); }
  ngOnDestroy():void { window.removeEventListener('mousemove',this.mmHandler); window.removeEventListener('mouseup',this.muHandler); }

  onNodeMouseDown(e:MouseEvent,id:number):void {
    e.stopPropagation();
    if(this.addEdgeMode!==null){ if(this.addEdgeMode!==id) this.edges=[...this.edges,[this.addEdgeMode,id]]; this.addEdgeMode=null; return; }
    const node=this.nodes.find(n=>n.id===id)!;
    const rect=this.svgRef.nativeElement.getBoundingClientRect();
    this.dragging={id,ox:e.clientX-rect.left-node.x,oy:e.clientY-rect.top-node.y};
    this.selected=id;
  }
  onMouseMove(e:MouseEvent):void {
    if(!this.dragging||!this.svgRef) return;
    const rect=this.svgRef.nativeElement.getBoundingClientRect();
    this.nodes=this.nodes.map(n=>n.id===this.dragging!.id?{...n,x:e.clientX-rect.left-this.dragging!.ox,y:e.clientY-rect.top-this.dragging!.oy}:n);
  }
  onMouseUp():void { this.dragging=null; }
  addNode():void { this.nodes=[...this.nodes,{id:this.nid++,...this.newNode,x:150+Math.random()*300,y:150+Math.random()*200,status:'healthy' as any}]; }
  removeNode(id:number):void { this.nodes=this.nodes.filter(n=>n.id!==id); this.edges=this.edges.filter(([a,b])=>a!==id&&b!==id); if(this.selected===id) this.selected=null; }
  toggleStatus(id:number):void { const cycle:Record<string,any>={healthy:'warning',warning:'down',down:'healthy'}; this.nodes=this.nodes.map(n=>n.id===id?{...n,status:cycle[n.status]}:n); }
  autoLayout():void { const cols=Math.ceil(Math.sqrt(this.nodes.length)); this.nodes=this.nodes.map((n,i)=>({...n,x:100+(i%cols)*160,y:80+Math.floor(i/cols)*140})); }
  connectedTo(id:number):Set<number>{ const s=new Set<number>(); this.edges.forEach(([a,b])=>{if(a===id)s.add(b);if(b===id)s.add(a);}); return s; }
  isHighlighted(a:number,b:number):boolean{ return this.hovered!==null&&(this.connectedTo(this.hovered).has(a)||this.connectedTo(this.hovered).has(b)||this.hovered===a||this.hovered===b); }
  nodeOpacity(id:number):number{ return this.hovered!==null&&this.hovered!==id&&!this.connectedTo(this.hovered).has(id)?0.4:1; }
  get selNode():Node|undefined{ return this.nodes.find(n=>n.id===this.selected); }
  getEdgeLine(a:number,b:number):{x1:number;y1:number;x2:number;y2:number}|null {
    const na=this.nodes.find(n=>n.id===a), nb=this.nodes.find(n=>n.id===b);
    if(!na||!nb) return null;
    return {x1:na.x,y1:na.y,x2:nb.x,y2:nb.y};
  }
}
