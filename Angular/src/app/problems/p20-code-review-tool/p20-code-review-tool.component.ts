/** P20 — Code Review / Diff Viewer | Asked at: VMware, Broadcom, GitHub */
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface DiffLine { type:'add'|'remove'|'same'; oldLine?:number; newLine?:number; content:string; }
interface Comment { id:number; text:string; by:string; at:string; replies:{text:string;by:string}[]; }

const OLD = `function calculateTotal(items) {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total = total + items[i].price;
  }
  return total;
}
function applyDiscount(total, discount) {
  return total - discount;
}
module.exports = { calculateTotal, applyDiscount };`;

const NEW = `function calculateTotal(items) {
  return items.reduce((sum, item) => sum + item.price, 0);
}
function applyDiscount(total, discountPercent) {
  if (discountPercent < 0 || discountPercent > 100) throw new Error('Invalid');
  return total * (1 - discountPercent / 100);
}
function formatCurrency(amount, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style:'currency', currency }).format(amount);
}
export { calculateTotal, applyDiscount, formatCurrency };`;

@Component({ selector:'app-p20-code-review-tool', standalone:true, imports:[CommonModule,FormsModule],
  templateUrl:'./p20-code-review-tool.component.html', styleUrls:['./p20-code-review-tool.component.scss'] })
export class P20CodeReviewToolComponent {
  diff: DiffLine[] = this.computeDiff(OLD.split('\n'), NEW.split('\n'));
  comments: Record<string, Comment[]> = {};
  newComments: Record<string, string> = {};
  activeComment: string | null = null;
  review: string | null = null;
  reviewNote = '';
  private cid = 1;

  get added():number { return this.diff.filter(l=>l.type==='add').length; }
  get removed():number { return this.diff.filter(l=>l.type==='remove').length; }
  get totalComments():number { return Object.values(this.comments).reduce((s,c)=>s+c.length,0); }

  lineColors:Record<string,{bg:string;border:string;num:string}> = {
    add:    {bg:'rgba(16,185,129,.10)', border:'rgba(16,185,129,.3)', num:'var(--ok)'},
    remove: {bg:'rgba(239,68,68,.10)',  border:'rgba(239,68,68,.3)',  num:'var(--err)'},
    same:   {bg:'transparent',          border:'transparent',          num:'var(--t3)'},
  };

  lineKey(line: DiffLine): string { return `${line.type}-${line.oldLine??''}-${line.newLine??''}`; }

  addComment(key: string): void {
    const text = this.newComments[key];
    if (!text?.trim()) return;
    this.comments[key] = [...(this.comments[key]||[]),{id:this.cid++,text,by:'You',at:new Date().toLocaleTimeString(),replies:[]}];
    this.newComments[key]=''; this.activeComment=null;
  }

  computeDiff(oldL:string[], newL:string[]): DiffLine[] {
    const result:DiffLine[] = [];
    let oi=0, ni=0;
    while(oi<oldL.length||ni<newL.length) {
      if(oi>=oldL.length) result.push({type:'add',newLine:ni+1,content:newL[ni++]});
      else if(ni>=newL.length) result.push({type:'remove',oldLine:oi+1,content:oldL[oi++]});
      else if(oldL[oi]===newL[ni]) { result.push({type:'same',oldLine:oi+1,newLine:ni+1,content:oldL[oi]}); oi++;ni++; }
      else { result.push({type:'remove',oldLine:oi+1,content:oldL[oi++]}); result.push({type:'add',newLine:ni+1,content:newL[ni++]}); }
    }
    return result;
  }
}
