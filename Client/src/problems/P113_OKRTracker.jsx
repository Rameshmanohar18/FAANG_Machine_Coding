/**
 * PROBLEM 113 — OKR Tracker
 * Asked at: Google, Workday, Atlassian
 */
import { useState, useMemo } from "react";

const INIT_OKRS = [
  {
    id:1, objective:"Grow user base to 1M MAU", owner:"Alice", quarter:"Q2 2026",
    keyResults:[
      { id:11, text:"Launch referral program",          target:100, current:65, unit:"%" },
      { id:12, text:"Reduce churn rate to < 5%",        target:5,   current:7.2,unit:"%" },
      { id:13, text:"Increase DAU/MAU ratio to 40%",    target:40,  current:32, unit:"%" },
    ]
  },
  {
    id:2, objective:"Achieve 99.9% platform uptime", owner:"Bob", quarter:"Q2 2026",
    keyResults:[
      { id:21, text:"Deploy auto-scaling infrastructure",target:100, current:80, unit:"%" },
      { id:22, text:"Reduce P1 incidents to < 2/month", target:2,   current:4,  unit:"incidents" },
      { id:23, text:"Achieve < 200ms API response time", target:200, current:245,unit:"ms" },
    ]
  },
  {
    id:3, objective:"Improve developer productivity", owner:"Carol", quarter:"Q2 2026",
    keyResults:[
      { id:31, text:"Increase test coverage to 85%",    target:85,  current:72, unit:"%" },
      { id:32, text:"Reduce deploy time to < 10 min",   target:10,  current:18, unit:"min" },
      { id:33, text:"Ship 15 features this quarter",    target:15,  current:9,  unit:"features" },
    ]
  },
];

const progressColor = (pct) => pct >= 70 ? "var(--ok)" : pct >= 40 ? "var(--warn)" : "var(--err)";

export default function OKRTracker() {
  const [okrs, setOkrs]         = useState(INIT_OKRS);
  const [expanded, setExpanded] = useState(new Set([1,2,3]));
  const [editing, setEditing]   = useState(null);
  const [editVal, setEditVal]   = useState("");

  const toggleExpand = (id) => setExpanded(e=>{ const n=new Set(e); n.has(id)?n.delete(id):n.add(id); return n; });

  const startEdit = (krId, current) => { setEditing(krId); setEditVal(String(current)); };

  const commitEdit = (objId, krId) => {
    setOkrs(os=>os.map(o=>o.id===objId?{
      ...o, keyResults:o.keyResults.map(kr=>kr.id===krId?{...kr,current:parseFloat(editVal)||0}:kr)
    }:o));
    setEditing(null);
  };

  const objProgress = (obj) => {
    const krs = obj.keyResults;
    const avg = krs.reduce((s,kr)=>{
      const isLower = kr.unit==="ms"||kr.unit==="incidents"||kr.unit==="min";
      const pct = isLower
        ? Math.max(0, Math.min(100, ((kr.target*2-kr.current)/kr.target)*100))
        : Math.min(100, (kr.current/kr.target)*100);
      return s+pct;
    },0)/krs.length;
    return Math.round(avg);
  };

  const krProgress = (kr) => {
    const isLower = kr.unit==="ms"||kr.unit==="incidents"||kr.unit==="min";
    return isLower
      ? Math.max(0, Math.min(100, Math.round(((kr.target*2-kr.current)/kr.target)*100)))
      : Math.min(100, Math.round((kr.current/kr.target)*100));
  };

  const overall = useMemo(()=>Math.round(okrs.reduce((s,o)=>s+objProgress(o),0)/okrs.length),[okrs]);

  return (
    <div className="card">
      <h2 className="card-title">🎯 OKR Tracker</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Workday, Atlassian.</strong> Objectives and Key Results tracker with progress visualization and inline editing.
      </p>

      {/* Overall progress */}
      <div style={{ background:"var(--glass2)", border:`1px solid ${progressColor(overall)}`,
        borderRadius:"var(--r2)", padding:"var(--s4)", marginBottom:"var(--s5)",
        display:"flex", gap:"var(--s5)", alignItems:"center", flexWrap:"wrap" }}>
        <div>
          <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s1)" }}>Overall Progress</div>
          <div style={{ fontSize:36, fontWeight:800, color:progressColor(overall) }}>{overall}%</div>
        </div>
        <div style={{ flex:1, minWidth:200 }}>
          <div style={{ height:12, background:"var(--glass)", borderRadius:"var(--pill)", overflow:"hidden" }}>
            <div style={{ height:"100%", width:`${overall}%`, background:progressColor(overall),
              borderRadius:"var(--pill)", transition:"width .5s" }} />
          </div>
          <div style={{ display:"flex", justifyContent:"space-between", marginTop:"var(--s2)",
            fontSize:"var(--xs)", color:"var(--t3)" }}>
            <span>{okrs.length} Objectives</span>
            <span>{okrs.reduce((s,o)=>s+o.keyResults.length,0)} Key Results</span>
          </div>
        </div>
      </div>

      {/* OKRs */}
      {okrs.map(obj=>{
        const prog = objProgress(obj);
        return (
          <div key={obj.id} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
            borderRadius:"var(--r2)", marginBottom:"var(--s4)", overflow:"hidden" }}>
            {/* Objective header */}
            <div style={{ padding:"var(--s4)", cursor:"pointer", display:"flex", gap:"var(--s4)",
              alignItems:"center" }} onClick={()=>toggleExpand(obj.id)}>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, color:"var(--t1)", marginBottom:"var(--s1)" }}>{obj.objective}</div>
                <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
                  👤 {obj.owner} · {obj.quarter}
                </div>
              </div>
              <div style={{ textAlign:"right", flexShrink:0 }}>
                <div style={{ fontSize:"var(--lg)", fontWeight:800, color:progressColor(prog) }}>{prog}%</div>
                <div style={{ width:80, height:6, background:"var(--glass)", borderRadius:"var(--pill)",
                  overflow:"hidden", marginTop:"var(--s1)" }}>
                  <div style={{ height:"100%", width:`${prog}%`, background:progressColor(prog),
                    borderRadius:"var(--pill)", transition:"width .4s" }} />
                </div>
              </div>
              <span style={{ color:"var(--t3)", fontSize:12 }}>{expanded.has(obj.id)?"▼":"▶"}</span>
            </div>

            {/* Key Results */}
            {expanded.has(obj.id) && (
              <div style={{ borderTop:"1px solid var(--gb)" }}>
                {obj.keyResults.map(kr=>{
                  const pct = krProgress(kr);
                  const isLower = kr.unit==="ms"||kr.unit==="incidents"||kr.unit==="min";
                  return (
                    <div key={kr.id} style={{ padding:"var(--s3) var(--s4)",
                      borderBottom:"1px solid var(--gb)", display:"flex", gap:"var(--s4)",
                      alignItems:"center", flexWrap:"wrap" }}>
                      <div style={{ flex:2, minWidth:200 }}>
                        <div style={{ fontSize:"var(--sm)", color:"var(--t2)", marginBottom:"var(--s2)" }}>
                          {kr.text}
                        </div>
                        <div style={{ height:6, background:"var(--glass)", borderRadius:"var(--pill)",
                          overflow:"hidden" }}>
                          <div style={{ height:"100%", width:`${pct}%`, background:progressColor(pct),
                            borderRadius:"var(--pill)", transition:"width .4s" }} />
                        </div>
                      </div>
                      <div style={{ display:"flex", gap:"var(--s3)", alignItems:"center", flexShrink:0 }}>
                        <div style={{ textAlign:"center" }}>
                          <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Current</div>
                          {editing===kr.id ? (
                            <input type="number" className="input"
                              style={{ width:70, textAlign:"center", padding:"2px 6px", fontSize:"var(--sm)" }}
                              value={editVal} onChange={e=>setEditVal(e.target.value)}
                              onBlur={()=>commitEdit(obj.id,kr.id)}
                              onKeyDown={e=>e.key==="Enter"&&commitEdit(obj.id,kr.id)} autoFocus />
                          ) : (
                            <div style={{ fontWeight:700, color:progressColor(pct), cursor:"pointer",
                              fontSize:"var(--sm)" }} onClick={()=>startEdit(kr.id,kr.current)}>
                              {kr.current}{kr.unit}
                            </div>
                          )}
                        </div>
                        <div style={{ textAlign:"center" }}>
                          <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Target</div>
                          <div style={{ fontWeight:700, color:"var(--t2)", fontSize:"var(--sm)" }}>
                            {isLower?"<":""}{kr.target}{kr.unit}
                          </div>
                        </div>
                        <div style={{ textAlign:"center" }}>
                          <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Progress</div>
                          <div style={{ fontWeight:800, color:progressColor(pct), fontSize:"var(--sm)" }}>{pct}%</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
      <p style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>💡 Click a current value to edit it inline.</p>
    </div>
  );
}
