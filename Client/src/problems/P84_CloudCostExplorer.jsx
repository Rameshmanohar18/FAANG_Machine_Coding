/**
 * PROBLEM 84 — Cloud Cost Explorer
 * Asked at: AWS, Google, HP
 */
import { useState, useMemo } from "react";

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun"];

const SERVICES = [
  { name:"EC2",        budget:5000, costs:[3200,3800,4100,4600,4900,5200], color:"#6366f1" },
  { name:"S3",         budget:800,  costs:[420, 510, 580, 620, 710, 780],  color:"#22c55e" },
  { name:"RDS",        budget:2000, costs:[1100,1300,1500,1700,1900,2100], color:"#f59e0b" },
  { name:"Lambda",     budget:500,  costs:[180, 220, 260, 310, 380, 420],  color:"#06b6d4" },
  { name:"CloudFront", budget:300,  costs:[120, 150, 180, 200, 240, 280],  color:"#8b5cf6" },
  { name:"EKS",        budget:3000, costs:[1800,2100,2400,2700,2900,3200], color:"#ef4444" },
];

export default function CloudCostExplorer() {
  const [monthIdx, setMonthIdx] = useState(5);

  const monthData = useMemo(() => SERVICES.map(s => ({
    ...s,
    current: s.costs[monthIdx],
    prev:    s.costs[Math.max(0, monthIdx-1)],
    forecast:Math.round(s.costs[monthIdx] * 1.05),
  })), [monthIdx]);

  const totalCurrent  = monthData.reduce((s,x)=>s+x.current,0);
  const totalBudget   = monthData.reduce((s,x)=>s+x.budget,0);
  const totalForecast = monthData.reduce((s,x)=>s+x.forecast,0);
  const maxCost       = Math.max(...monthData.map(s=>s.current));

  const exportCSV = () => {
    const rows = [["Service","Budget","This Month","Last Month","Change%","Forecast"],
      ...monthData.map(s=>[s.name,s.budget,s.current,s.prev,
        `${((s.current-s.prev)/s.prev*100).toFixed(1)}%`,s.forecast])];
    const csv  = rows.map(r=>r.join(",")).join("\n");
    const blob = new Blob([csv],{type:"text/csv"});
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a"); a.href=url; a.download="cloud_costs.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="card">
      <h2 className="card-title">☁️ Cloud Cost Explorer</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at AWS, Google, HP.</strong> Monthly cloud spend breakdown by service with budget alerts and trend chart.
      </p>

      {/* Controls */}
      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s5)", flexWrap:"wrap", alignItems:"center" }}>
        <div style={{ display:"flex", gap:"var(--s2)" }}>
          {MONTHS.map((m,i)=>(
            <button key={m} className={`btn btn-sm ${monthIdx===i?"btn-primary":"btn-ghost"}`}
              onClick={()=>setMonthIdx(i)}>{m}</button>
          ))}
        </div>
        <button className="btn btn-ghost btn-sm" style={{ marginLeft:"auto" }} onClick={exportCSV}>
          📥 Export CSV
        </button>
      </div>

      {/* KPI tiles */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"var(--s3)", marginBottom:"var(--s5)" }}>
        {[["Total Spend",`$${totalCurrent.toLocaleString()}`,totalCurrent>totalBudget?"var(--err)":"var(--ok)"],
          ["Budget",`$${totalBudget.toLocaleString()}`,"var(--a2)"],
          ["Forecast",`$${totalForecast.toLocaleString()}`,"var(--warn)"]].map(([l,v,c])=>(
          <div key={l} style={{ background:"var(--glass2)", border:`1px solid ${c}`, borderRadius:"var(--r2)",
            padding:"var(--s4)", textAlign:"center" }}>
            <div style={{ fontSize:"var(--xl)", fontWeight:800, color:c }}>{v}</div>
            <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Bar chart */}
      <div style={{ marginBottom:"var(--s5)" }}>
        <div className="label" style={{ marginBottom:"var(--s3)" }}>Spend by Service — {MONTHS[monthIdx]}</div>
        <div style={{ display:"flex", flexDirection:"column", gap:"var(--s3)" }}>
          {monthData.map(s => {
            const pct     = (s.current / maxCost) * 100;
            const overBudget = s.current > s.budget;
            const change  = ((s.current - s.prev) / s.prev * 100).toFixed(1);
            return (
              <div key={s.name}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4, fontSize:"var(--xs)" }}>
                  <span style={{ color:"var(--t1)", fontWeight:600 }}>{s.name}</span>
                  <span style={{ display:"flex", gap:"var(--s3)" }}>
                    <span style={{ color: overBudget?"var(--err)":"var(--ok)", fontWeight:700 }}>
                      ${s.current.toLocaleString()}
                    </span>
                    <span style={{ color:"var(--t3)" }}>/ ${s.budget.toLocaleString()}</span>
                    <span style={{ color: +change>0?"var(--err)":"var(--ok)" }}>
                      {+change>0?"+":""}{change}%
                    </span>
                  </span>
                </div>
                <div style={{ height:10, background:"var(--glass2)", borderRadius:"var(--pill)", overflow:"hidden", position:"relative" }}>
                  <div style={{ height:"100%", width:`${pct}%`, background: overBudget?"var(--err)":s.color,
                    borderRadius:"var(--pill)", transition:"width .4s" }} />
                  {/* Budget line */}
                  <div style={{ position:"absolute", top:0, bottom:0, left:`${(s.budget/maxCost)*100}%`,
                    width:2, background:"rgba(255,255,255,.4)" }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"var(--sm)" }}>
          <thead>
            <tr style={{ borderBottom:"1px solid var(--gb)" }}>
              {["Service","Budget","This Month","Last Month","Change","Forecast"].map(h=>(
                <th key={h} style={{ padding:"var(--s2) var(--s3)", textAlign:"left", color:"var(--t3)", fontSize:"var(--xs)", fontWeight:600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {monthData.map(s => {
              const change = ((s.current-s.prev)/s.prev*100).toFixed(1);
              const over   = s.current > s.budget;
              return (
                <tr key={s.name} style={{ borderBottom:"1px solid var(--gb)",
                  background: over?"rgba(239,68,68,.05)":s.current>s.budget*0.9?"rgba(245,158,11,.05)":"transparent" }}>
                  <td style={{ padding:"var(--s2) var(--s3)", fontWeight:600, color:"var(--t1)" }}>
                    <span style={{ display:"inline-block", width:10, height:10, borderRadius:2,
                      background:s.color, marginRight:"var(--s2)" }}/>
                    {s.name}
                  </td>
                  <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t2)" }}>${s.budget.toLocaleString()}</td>
                  <td style={{ padding:"var(--s2) var(--s3)", fontWeight:700, color:over?"var(--err)":"var(--ok)" }}>${s.current.toLocaleString()}</td>
                  <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t2)" }}>${s.prev.toLocaleString()}</td>
                  <td style={{ padding:"var(--s2) var(--s3)", color:+change>0?"var(--err)":"var(--ok)", fontWeight:700 }}>
                    {+change>0?"+":""}{change}%
                  </td>
                  <td style={{ padding:"var(--s2) var(--s3)", color:"var(--warn)" }}>${s.forecast.toLocaleString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
