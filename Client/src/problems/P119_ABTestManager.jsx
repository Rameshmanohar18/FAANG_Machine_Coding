/**
 * PROBLEM 119 — A/B Test Manager
 * Asked at: Google, Intuit, Atlassian
 */
import { useState, useMemo } from "react";

const INIT_EXPERIMENTS = [
  { id:1, name:"Checkout Button Color",  hypothesis:"Green button increases conversions",
    status:"running",  startDate:"2026-05-01", winner:null,
    variants:[
      { name:"Control (Blue)",  traffic:50, conversions:234, visitors:1200, color:"#3b82f6" },
      { name:"Variant (Green)", traffic:50, conversions:289, visitors:1180, color:"#22c55e" },
    ]},
  { id:2, name:"Homepage Hero Text",     hypothesis:"Shorter headline improves engagement",
    status:"concluded",startDate:"2026-04-15", winner:"Variant B",
    variants:[
      { name:"Control (Long)",  traffic:50, conversions:156, visitors:2000, color:"#6366f1" },
      { name:"Variant B (Short)",traffic:50,conversions:198, visitors:1980, color:"#f59e0b" },
    ]},
  { id:3, name:"Pricing Page Layout",    hypothesis:"3-column layout increases plan upgrades",
    status:"paused",   startDate:"2026-04-28", winner:null,
    variants:[
      { name:"Control (2-col)", traffic:50, conversions:89,  visitors:800,  color:"#8b5cf6" },
      { name:"Variant (3-col)", traffic:50, conversions:102, visitors:790,  color:"#ec4899" },
    ]},
];

const STATUS_COLOR = { running:"var(--ok)", concluded:"var(--info)", paused:"var(--warn)" };

export default function ABTestManager() {
  const [experiments, setExperiments] = useState(INIT_EXPERIMENTS);
  const [showForm, setShowForm]       = useState(false);
  const [form, setForm]               = useState({ name:"", hypothesis:"", variantA:"Control", variantB:"Variant B", split:50 });
  const [nextId, setNextId]           = useState(10);

  const createExperiment = () => {
    if (!form.name.trim()) return;
    const exp = { id:nextId, name:form.name, hypothesis:form.hypothesis,
      status:"running", startDate:new Date().toISOString().slice(0,10), winner:null,
      variants:[
        { name:form.variantA, traffic:form.split,    conversions:0, visitors:0, color:"#6366f1" },
        { name:form.variantB, traffic:100-form.split,conversions:0, visitors:0, color:"#22c55e" },
      ]};
    setExperiments(es=>[...es,exp]);
    setNextId(n=>n+1); setForm({ name:"", hypothesis:"", variantA:"Control", variantB:"Variant B", split:50 }); setShowForm(false);
  };

  const declareWinner = (id, variantName) => {
    setExperiments(es=>es.map(e=>e.id===id?{...e,status:"concluded",winner:variantName}:e));
  };

  const toggleStatus = (id) => {
    setExperiments(es=>es.map(e=>e.id===id?{...e,status:e.status==="running"?"paused":"running"}:e));
  };

  const convRate = (v) => v.visitors>0?((v.conversions/v.visitors)*100).toFixed(1):"0.0";
  const uplift   = (control,variant) => {
    const c=+convRate(control), v=+convRate(variant);
    return c>0?(((v-c)/c)*100).toFixed(1):"0.0";
  };
  const confidence = (v) => Math.min(99, Math.round(50 + (v.conversions/Math.max(v.visitors,1))*100));

  return (
    <div className="card">
      <h2 className="card-title">🧪 A/B Test Manager</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Intuit, Atlassian.</strong> Create and monitor A/B experiments with variant traffic allocation and results.
      </p>

      <div style={{ marginBottom:"var(--s4)" }}>
        <button className="btn btn-primary btn-sm" onClick={()=>setShowForm(v=>!v)}>
          {showForm?"✕ Cancel":"+ Create Experiment"}
        </button>
      </div>

      {showForm && (
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
          padding:"var(--s4)", marginBottom:"var(--s4)" }}>
          <div style={{ display:"flex", flexDirection:"column", gap:"var(--s3)" }}>
            <input className="input" placeholder="Experiment name" value={form.name}
              onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
            <input className="input" placeholder="Hypothesis" value={form.hypothesis}
              onChange={e=>setForm(f=>({...f,hypothesis:e.target.value}))} />
            <div style={{ display:"flex", gap:"var(--s3)" }}>
              <input className="input" style={{ flex:1 }} placeholder="Variant A name" value={form.variantA}
                onChange={e=>setForm(f=>({...f,variantA:e.target.value}))} />
              <input className="input" style={{ flex:1 }} placeholder="Variant B name" value={form.variantB}
                onChange={e=>setForm(f=>({...f,variantB:e.target.value}))} />
            </div>
            <div>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s2)",
                fontSize:"var(--xs)", color:"var(--t2)" }}>
                <span>Traffic Split: {form.split}% / {100-form.split}%</span>
                {form.split!==50&&<span style={{ color:"var(--warn)" }}>⚠️ Unequal split</span>}
              </div>
              <input type="range" min={10} max={90} value={form.split}
                onChange={e=>setForm(f=>({...f,split:+e.target.value}))} style={{ width:"100%" }} />
            </div>
            <button className="btn btn-primary btn-sm" onClick={createExperiment}>Create</button>
          </div>
        </div>
      )}

      {experiments.map(exp=>{
        const [ctrl,...variants] = exp.variants;
        return (
          <div key={exp.id} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
            borderRadius:"var(--r2)", padding:"var(--s4)", marginBottom:"var(--s4)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"var(--s3)" }}>
              <div>
                <div style={{ fontWeight:700, color:"var(--t1)", marginBottom:"var(--s1)" }}>{exp.name}</div>
                <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{exp.hypothesis}</div>
                <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginTop:"var(--s1)" }}>
                  Started: {exp.startDate}
                  {exp.winner && <span style={{ color:"var(--ok)", marginLeft:"var(--s3)", fontWeight:700 }}>
                    🏆 Winner: {exp.winner}
                  </span>}
                </div>
              </div>
              <div style={{ display:"flex", gap:"var(--s2)", alignItems:"center" }}>
                <span style={{ fontSize:"var(--xs)", fontWeight:700, color:STATUS_COLOR[exp.status],
                  border:`1px solid ${STATUS_COLOR[exp.status]}`, borderRadius:"var(--pill)", padding:"1px 8px",
                  textTransform:"capitalize" }}>{exp.status}</span>
                {exp.status!=="concluded" && (
                  <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }}
                    onClick={()=>toggleStatus(exp.id)}>
                    {exp.status==="running"?"⏸ Pause":"▶ Resume"}
                  </button>
                )}
              </div>
            </div>

            {/* Variants */}
            <div style={{ display:"flex", gap:"var(--s3)", flexWrap:"wrap" }}>
              {exp.variants.map((v,i)=>{
                const cr = convRate(v);
                const up = i>0 ? uplift(exp.variants[0],v) : null;
                const conf = confidence(v);
                const isWinner = exp.winner===v.name;
                return (
                  <div key={v.name} style={{ flex:1, minWidth:160, background:"var(--glass)",
                    border:`2px solid ${isWinner?"var(--ok)":v.color+"44"}`,
                    borderRadius:"var(--r2)", padding:"var(--s3)" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s2)" }}>
                      <span style={{ fontSize:"var(--xs)", fontWeight:700, color:v.color }}>{v.name}</span>
                      {isWinner && <span style={{ fontSize:12 }}>🏆</span>}
                    </div>
                    <div style={{ display:"flex", gap:"var(--s3)", flexWrap:"wrap", marginBottom:"var(--s2)" }}>
                      <div>
                        <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Conv. Rate</div>
                        <div style={{ fontWeight:800, color:v.color }}>{cr}%</div>
                      </div>
                      <div>
                        <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Visitors</div>
                        <div style={{ fontWeight:700, color:"var(--t1)" }}>{v.visitors.toLocaleString()}</div>
                      </div>
                      {up!==null && (
                        <div>
                          <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Uplift</div>
                          <div style={{ fontWeight:700, color:+up>0?"var(--ok)":"var(--err)" }}>
                            {+up>0?"+":""}{up}%
                          </div>
                        </div>
                      )}
                    </div>
                    <div style={{ height:4, background:"var(--glass2)", borderRadius:"var(--pill)", overflow:"hidden", marginBottom:"var(--s2)" }}>
                      <div style={{ height:"100%", width:`${v.traffic}%`, background:v.color, borderRadius:"var(--pill)" }} />
                    </div>
                    <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
                      {v.traffic}% traffic · {conf}% confidence
                    </div>
                    {exp.status==="running" && i>0 && (
                      <button className="btn btn-primary btn-sm" style={{ width:"100%", marginTop:"var(--s2)", fontSize:"var(--xs)" }}
                        onClick={()=>declareWinner(exp.id,v.name)}>
                        🏆 Declare Winner
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
