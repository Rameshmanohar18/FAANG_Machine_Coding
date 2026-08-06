/** P13 — Expense Tracker | Asked at: Intuit, JP Morgan, Wells Fargo */
import { Component } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Txn { id:number; type:'income'|'expense'; category:string; amount:number; desc:string; date:string; }

const CATS = ['Salary','Freelance','Food','Travel','Bills','Shopping','Health','Entertainment','Other'];
const CAT_ICONS:Record<string,string> = {Salary:'💼',Freelance:'💻',Food:'🍔',Travel:'✈️',Bills:'📄',Shopping:'🛍',Health:'🏥',Entertainment:'🎬',Other:'📦'};
const BUDGETS:Record<string,number> = {Food:5000,Travel:8000,Bills:3000,Shopping:4000,Health:2000,Entertainment:2000,Other:1000};

@Component({
  selector:'app-p13-expense-tracker', standalone:true, imports:[CommonModule,FormsModule,DecimalPipe],
  templateUrl:'./p13-expense-tracker.component.html',
  styleUrls:['./p13-expense-tracker.component.scss']
})
export class P13ExpenseTrackerComponent {
  categories=CATS; catIcons=CAT_ICONS; budgets=BUDGETS; budgetEntries=Object.entries(BUDGETS);
  private nid=20;
  txns:Txn[]=[
    {id:1,type:'income', category:'Salary',       amount:80000,desc:'Monthly salary',  date:'2024-01-01'},
    {id:2,type:'expense',category:'Food',          amount:3200, desc:'Groceries',       date:'2024-01-03'},
    {id:3,type:'expense',category:'Bills',         amount:2100, desc:'Electricity',     date:'2024-01-05'},
    {id:4,type:'income', category:'Freelance',     amount:15000,desc:'Client project',  date:'2024-01-10'},
    {id:5,type:'expense',category:'Travel',        amount:6500, desc:'Weekend trip',    date:'2024-01-12'},
    {id:6,type:'expense',category:'Shopping',      amount:3800, desc:'Clothes',         date:'2024-01-15'},
    {id:7,type:'expense',category:'Entertainment', amount:1200, desc:'Netflix+Spotify', date:'2024-01-18'},
    {id:8,type:'expense',category:'Health',        amount:800,  desc:'Gym membership',  date:'2024-01-20'},
  ];
  form={type:'expense' as any,category:'Food',amount:'',desc:'',date:new Date().toISOString().split('T')[0]};
  editing:number|null=null; errors:Record<string,string>={};
  filterCat='All'; filterType='All'; sortBy:'date'|'amount'='date';

  get totalIncome()  { return this.txns.filter(t=>t.type==='income') .reduce((s,t)=>s+t.amount,0); }
  get totalExpense() { return this.txns.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0); }
  get balance()      { return this.totalIncome - this.totalExpense; }

  catSpend(cat:string):number { return this.txns.filter(t=>t.type==='expense'&&t.category===cat).reduce((s,t)=>s+t.amount,0); }
  catPct(cat:string):number   { return Math.min(100,(this.catSpend(cat)/(BUDGETS[cat]||1))*100); }

  get filtered():Txn[] {
    let list=this.txns.filter(t=>{
      if(this.filterCat!=='All'&&t.category!==this.filterCat) return false;
      if(this.filterType!=='All'&&t.type!==this.filterType) return false;
      return true;
    });
    list=[...list].sort((a,b)=>this.sortBy==='date'?new Date(b.date).getTime()-new Date(a.date).getTime():b.amount-a.amount);
    return list;
  }

  validate():boolean {
    this.errors={};
    if(!this.form.amount||+this.form.amount<=0) this.errors['amount']='Valid amount required';
    if(!this.form.desc.trim()) this.errors['desc']='Description required';
    return !Object.keys(this.errors).length;
  }

  submit():void {
    if(!this.validate()) return;
    if(this.editing!=null) {
      this.txns=this.txns.map(t=>t.id===this.editing?{...t,...this.form,amount:+this.form.amount}:t);
      this.editing=null;
    } else {
      this.txns=[...this.txns,{...this.form,id:this.nid++,amount:+this.form.amount}];
    }
    this.form={type:'expense',category:'Food',amount:'',desc:'',date:new Date().toISOString().split('T')[0]};
  }

  startEdit(t:Txn):void { this.editing=t.id; this.form={type:t.type,category:t.category,amount:String(t.amount),desc:t.desc,date:t.date}; }
  deleteTxn(id:number):void { this.txns=this.txns.filter(t=>t.id!==id); }
  cancelEdit():void { this.editing=null; this.form={type:'expense',category:'Food',amount:'',desc:'',date:new Date().toISOString().split('T')[0]}; }
}
