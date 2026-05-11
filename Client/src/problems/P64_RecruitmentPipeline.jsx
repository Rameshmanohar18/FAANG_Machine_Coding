/**
 * PROBLEM 64 — Recruitment Pipeline
 * Asked at: Servion, Altimetrik, Google
 */
import { useState } from "react";

const STAGES = ["Applied","Screening","Interview","Offer","Hired","Rejected"];
const REJECT_REASONS = ["Not a fit","Overqualified","Underqualified","Failed assessment","Withdrew","Position closed"];

const INIT_CANDIDATES = [
  { id:1, name:"Priya Sharma",   role:"Frontend Engineer",  exp:"3 yrs", date:"2026-05-01", stage:"Applied"   },
  { id:2, name:"Rahul Gupta",    role:"Backend Engineer",   exp:"5 yrs", date:"2026-05-02", stage:"Screening" },
  { id:3, name:"Anita Patel",    role:"Product Manager",    exp:"7 yrs", date:"2026-04-28", stage:"Interview" },
  { id:4, name:"Vikram Singh",   role:"DevOps Engineer",    exp:"4 yrs", date:"2026-04-25", stage:"Offer"     },
  { id:5, name:"Meera Nair",     role:"Data Scientist",     exp:"2 yrs", date:"2026-05-03", stage:"Applied"   },
  { id:6, name:"Arjun Reddy",    role:"QA Engineer",        exp:"3 yrs", date:"2026-04-20", stage:"Hired"     },
  { id:7, name:"Sunita Joshi",   role:"UX Designer",        exp:"6 yrs", date:"2026-04-15", stage:"Rejected"  },
];

export default function RecruitmentPipeline() {
  const [candidates, setCandidates] = useState(INIT_CANDIDATES);
  const [showForm, setShowForm]     = useState(false);
  const [form, setForm]             = useState({ name:"", role:"", exp:"", date:"" });
  const [rejectId, setRejectId]     = useState(null);
  const [rejectReason, setRejectReason] = useState(REJECT_REASONS[0]);
  const [nextId, setNextId]         = useState(10);

  const moveNext = (id) => {
    setCandidates(cs => cs.map(c => {
      if (c.id !== id) return c;
      const idx = STAGES.indexOf(c.stage);
      if (idx >= STAGES.length-2) return c; // don't auto-move to Rejected
      return { ...c, stage: STAGES[idx+1] };
    }));
  };

  const reject = (id) => {
    setCandidates(cs => cs.map(c => c.id===id ? { ...c, stage:"Rejected", rejectReason } : c));
    setRejectId(null);
  };

  const addCandidate = () => {
    if (!form.name.trim()) return;
    setCandidates(cs => [...cs, { id:nextId, ...form, date:form.date||new Date().toISOString().slice(0,10), stage:"Applied" }]);
    setNextId(n=>n+1); setForm({ name:"", role:"", exp:"", date:"" }); setShowForm(false);
  };

  return (
    <div className="card">
      <h2 className="card-title">🧑‍💼 Recruitment Pipeline</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Servion, Altimetrik, Google.</strong> Kanban hiring pipeline from Applied to Hired with rejection workflow.
      </p>

      {/* Summary bar */}
      <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s4)", flexWrap:"wrap" }}>
        {STAGES.map(s => {
          const count = candidates.filter(c=>c.stage===s).length;
          return (
            <div key={s} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
              borderRadius:"var(--r2)", padding:"var(--s2) var(--s3)", textAlign:"center", flex:1, minWidth:70 }}>
              <div style={{ fontWeight:800, color: s==="Hired"?"var(--ok)":s==="Rejected"?"var(--err)":"var(--a2)" }}>{count}</div>
              <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{s}</div>
            </div>
          );
        })}
      </div>

      <div style={{ marginBottom:"var(--s4)" }}>
        <button className="btn btn-primary btn-sm" onClick={()=>setShowForm(v=>!v)}>
          {showForm?"✕ Cancel":"+ Add Candidate"}
        </button>
      </div>

      {showForm && (
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
          padding:"var(--s4)", marginBottom:"var(--s4)", display:"flex", gap:"var(--s3)", flexWrap:"wrap" }}>
          {[["name","Full Name",2],["role","Role Applied",2],["exp","Experience",1]].map(([k,ph,flex])=>(
            <input key={k} className="input" style={{ flex, minWidth:100 }} placeholder={ph}
              value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} />
          ))}
          <input className="input" type="date" style={{ flex:1, minWidth:120 }}
            value={form.date} onChange={e=>setForm(f=>({...f,date:e.target.value}))} />
          <button className="btn btn-primary btn-sm" onClick={addCandidate}>Add</button>
        </div>
      )}

      <div style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", gap:"var(--s3)", overflowX:"auto", minWidth:700 }}>
        {STAGES.map(stage => {
          const stageCandidates = candidates.filter(c=>c.stage===stage);
          return (
            <div key={stage} style={{ minWidth:140 }}>
              <div style={{ padding:"var(--s2) var(--s3)", background:"var(--glass2)", borderRadius:"var(--r1)",
                marginBottom:"var(--s3)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontSize:"var(--xs)", fontWeight:700,
                  color: stage==="Hired"?"var(--ok)":stage==="Rejected"?"var(--err)":"var(--t1)" }}>{stage}</span>
                <span style={{ background:"var(--a)", color:"#fff", borderRadius:"var(--pill)",
                  fontSize:"var(--xs)", fontWeight:700, padding:"1px 7px" }}>{stageCandidates.length}</span>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:"var(--s2)" }}>
                {stageCandidates.map(c => (
                  <div key={c.id} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
                    borderRadius:"var(--r2)", padding:"var(--s3)" }}>
                    <div style={{ fontWeight:600, fontSize:"var(--xs)", color:"var(--t1)", marginBottom:2 }}>{c.name}</div>
                    <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:2 }}>{c.role}</div>
                    <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s2)" }}>
                      {c.exp} · {c.date}
                    </div>
                    {c.rejectReason && (
                      <div style={{ fontSize:"var(--xs)", color:"var(--err)", marginBottom:"var(--s2)" }}>
                        {c.rejectReason}
                      </div>
                    )}
                    {stage !== "Hired" && stage !== "Rejected" && (
                      <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
                        <button className="btn btn-primary btn-sm" style={{ fontSize:"var(--xs)", padding:"2px 6px" }}
                          onClick={()=>moveNext(c.id)}>Move →</button>
                        {rejectId===c.id ? (
                          <div>
                            <select className="select" style={{ width:"100%", fontSize:"var(--xs)", marginBottom:4 }}
                              value={rejectReason} onChange={e=>setRejectReason(e.target.value)}>
                              {REJECT_REASONS.map(r=><option key={r}>{r}</option>)}
                            </select>
                            <div style={{ display:"flex", gap:4 }}>
                              <button className="btn btn-sm" style={{ flex:1, background:"var(--err)", color:"#fff", border:"none", fontSize:"var(--xs)" }}
                                onClick={()=>reject(c.id)}>Confirm</button>
                              <button className="btn btn-ghost btn-sm" style={{ flex:1, fontSize:"var(--xs)" }}
                                onClick={()=>setRejectId(null)}>Cancel</button>
                            </div>
                          </div>
                        ) : (
                          <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)", padding:"2px 6px", color:"var(--err)" }}
                            onClick={()=>setRejectId(c.id)}>Reject</button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
