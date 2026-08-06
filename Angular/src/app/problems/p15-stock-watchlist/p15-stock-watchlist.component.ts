/** P15 — Stock Watchlist | Asked at: JP Morgan, Wells Fargo, Goldman Sachs */
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Stock { symbol:string; name:string; sector:string; }
const ALL_STOCKS:Stock[] = [
  {symbol:'AAPL',name:'Apple Inc.',sector:'Tech'},{symbol:'MSFT',name:'Microsoft',sector:'Tech'},
  {symbol:'GOOGL',name:'Alphabet',sector:'Tech'},{symbol:'NVDA',name:'NVIDIA',sector:'Tech'},
  {symbol:'JPM',name:'JPMorgan',sector:'Finance'},{symbol:'WFC',name:'Wells Fargo',sector:'Finance'},
  {symbol:'TSLA',name:'Tesla',sector:'Auto'},{symbol:'META',name:'Meta',sector:'Tech'},
  {symbol:'AMZN',name:'Amazon',sector:'Retail'},{symbol:'NFLX',name:'Netflix',sector:'Media'},
];
const BASE:Record<string,number>={AAPL:185,MSFT:380,GOOGL:140,NVDA:620,JPM:195,WFC:52,TSLA:245,META:490,AMZN:178,NFLX:610};

@Component({
  selector:'app-p15-stock-watchlist', standalone:true, imports:[CommonModule,FormsModule,DecimalPipe],
  templateUrl:'./p15-stock-watchlist.component.html',
  styleUrls:['./p15-stock-watchlist.component.scss']
})
export class P15StockWatchlistComponent implements OnInit, OnDestroy {
  allStocks=ALL_STOCKS;
  watchlist=['AAPL','MSFT','NVDA','JPM'];
  prices:Record<string,number>={...BASE};
  prevPrices:Record<string,number>={...BASE};
  history:Record<string,number[]>=Object.fromEntries(Object.keys(BASE).map(k=>[k,[BASE[k]]]));
  paused=false; sortBy:'symbol'|'price'|'change'='symbol';
  alerts:Record<string,number>={};
  alertInputs:Record<string,string>={};
  firedAlerts:string[]=[];
  holdings:Record<string,number>=Object.fromEntries(ALL_STOCKS.map(s=>[s.symbol,0]));
  private interval:any;

  ngOnInit():void { this.startFeed(); }
  ngOnDestroy():void { clearInterval(this.interval); }

  startFeed():void {
    if(this.interval) clearInterval(this.interval);
    if(!this.paused) this.interval=setInterval(()=>this.tick(),1500);
  }

  togglePause():void { this.paused=!this.paused; this.startFeed(); }

  tick():void {
    const newPrices:Record<string,number>={};
    Object.keys(this.prices).forEach(sym=>{
      const change=(Math.random()-.48)*this.prices[sym]*.015;
      newPrices[sym]=Math.max(1,this.prices[sym]+change);
      const thr=this.alerts[sym];
      if(thr&&this.prices[sym]<thr&&newPrices[sym]>=thr)
        this.firedAlerts=[`🔔 ${sym} crossed $${thr}!`,...this.firedAlerts].slice(0,5);
      this.history[sym]=[...(this.history[sym]||[]),newPrices[sym]].slice(-30);
    });
    this.prevPrices={...this.prices};
    this.prices=newPrices;
  }

  toggleWatch(sym:string):void {
    this.watchlist=this.watchlist.includes(sym)?this.watchlist.filter(s=>s!==sym):[...this.watchlist,sym];
  }

  setAlert(sym:string):void {
    const v=+this.alertInputs[sym];
    if(v>0) this.alerts={...this.alerts,[sym]:v};
  }

  get sorted():string[] {
    return [...this.watchlist].sort((a,b)=>{
      if(this.sortBy==='price') return this.prices[b]-this.prices[a];
      if(this.sortBy==='change') return this.changePct(b)-this.changePct(a);
      return a.localeCompare(b);
    });
  }

  changePct(sym:string):number { const p=this.prevPrices[sym]||this.prices[sym]; return((this.prices[sym]-p)/p)*100; }
  isUp(sym:string):boolean { return this.prices[sym]>=(this.prevPrices[sym]||this.prices[sym]); }
  portfolioValue():number { return this.watchlist.reduce((s,sym)=>s+(this.holdings[sym]||0)*this.prices[sym],0); }

  getSparkPoints(sym:string):string {
    const d=this.history[sym]||[];
    if(d.length<2) return '';
    const min=Math.min(...d),max=Math.max(...d),range=max-min||1;
    return d.map((v,i)=>`${(i/(d.length-1))*80},${30-((v-min)/range)*30}`).join(' ');
  }

  availableStocks():Stock[] { return ALL_STOCKS.filter(s=>!this.watchlist.includes(s.symbol)); }
}
