/**
 * PROBLEM 114 — Performance Review Tool
 * Asked at: Workday, Google, ServiceNow
 */
import { useState, useMemo } from "react";

const COMPETENCIES = [
  "Technical Skills","Communication","Teamwork","Problem Solving",
  "Leadership","Delivery","Innovation","Customer Focus"
];

const EMPLOYEES = [
  { id:1, name:"Alice Chen",   title:"Sr. Engineer",    manager:"Frank Wilson",  dept:"Engineering" },
  { id:2, name:"Bob Patel",    title:"Product Manager", manager:"Grace Lee",     dept:"Product"     },
  { id:3, name:"Carol Davis",  title:"UX Designer",     manager:"Grace Lee",     dept:"Design"      },
  { id:4, name:"Dave Kim",     title:"DevOps Engineer", manager:"Frank Wilson",  dept:"Engineering" },
];

const RATING_LABELS = { 1:"Needs Improvement", 2:"Developing", 3:"Meeting Expectations", 4:"Exceeding", 5:"Outstanding" };
const RATING_COLORS = { 1:"var(--err)", 2:"var(--warn)", 3:"var(--info)", 4:"var(--ok)", 5:"#22c55e" };

export default function PerformanceReview() {
  const [selectedEmp, setSelectedEmp] = useState(1);
  const [ratings, setRatings]         = useState({});
  const [comments, setComments]       = useState({});
  const [goals, setGoals]             = useState([{ id:1, text:"Complete AWS certification", status:"In Progress" }]);
  const [newGoal, setNewGoal]         = useState("");
  const [submitted, setSubmitted]     = useState(new Set());
  const [tab, setTab]                 = useState("review"); // review | summary

  const emp = EMPLOYEES.find(e=>e.id===selectedEmp);
  const empKey = `emp-${selectedEmp}`;

  const setRating = (comp, val) => setRatings(r=>({ ...r, [`${empKey}-${comp}`]:val }));
  const getRating = (comp) => ratings[`${empKey}-${comp}`] || 0;
  const setComment = (comp, val) => setComments(c=>({ ...c, [`${empKey}-${comp}`]:val }));
  const getComment = (comp) => comments[`${empKey}-${comp}`] || "";

  const avgRating = useMemo(()=>{
    const vals = COMPETENCIES.map(c=>getRating(c)).filter(v=>v>0);
    return vals.length ? (vals.reduce((s,v)=>s+v,0)/vals.length).toFixed(1) : "—";
  },[ratings, selectedEmp]);

  const addGoal = () => {
    if (!newGoal.trim()) return;
    setGoals(gs=>[...gs,{ id:Date.now(), text:newGoal, status:"Not Started" }]);
    setNewGoal("");
  };

  const submitReview = () => {
    setSubmitted(s=>new Set([...s,selectedEmp]));
  };

  const isSubmitted = submitted.has(selectedEmp);

  return (
    <div className="card">
      <h2 className="card-title">📋 Performance Review Tool</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Workday, Google, ServiceNow.</strong> Employee performance review with competency ratings, comments, and goal tracking.
      </p>

      {/* Employee selector */}
      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap" }}>
        {EMPLOYEES.map(e=>(
          <button key={e.id} onClick={()=>{ setSelectedEmp(e.id); setTab("review"); }}
            style={{ padding:"var(--s2) var(--s4)", borderRadius:"var(--r2)", cursor:"pointer",
              border:`1px solid ${selectedEmp===e.id?"var(--a)":"var(--gb)"}`,
              background:selectedEmp===e.id?"var(--abg)":"transparent",
              fontFamily:"var(--font)", display:"flex", alignItems:"center", gap:"var(--s2)" }}>
            <span style={{ fontSize:"var(--sm)", color:selectedEmp===e.id?"var(--a2)":"var(--t1)", fontWeight:selectedEmp===e.id?700:400 }}>
              {e.name}
            </span>
            {submitted.has(e.id) && <span style={{ color:"var(--ok)", fontSize:12 }}>✓</span>}
          </button>
        ))}
      </div>

      {/* Employee header */}
      <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
        padding:"var(--s4)", marginBottom:"var(--s4)", display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        <div>
          <div style={{ fontWeight:700, color:"var(--t1)", marginBottom:"var(--s1)" }}>{emp?.name}</div>
          <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{emp?.title} · {emp?.dept}</div>
          <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Manager: {emp?.manager}</div>
        </div>
        <div style={{ marginLeft:"auto", textAlign:"right" }}>
          <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Overall Rating</div>
          <div style={{ fontSize:28, fontWeight:800, color:avgRating!=="—"?RATING_COLORS[Math.round(+avgRating)]:"var(--t3)" }}>
            {avgRating}
          </div>
          {avgRating!=="—" && <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{RATING_LABELS[Math.round(+avgRating)]}</div>}
        </div>
      </div>

      <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s4)" }}>
        <button className={`btn btn-sm ${tab==="review"?"btn-primary":"btn-ghost"}`} onClick={()=>setTab("review")}>Review</button>
        <button className={`btn btn-sm ${tab==="goals"?"btn-primary":"btn-ghost"}`} onClick={()=>setTab("goals")}>Goals</button>
        <button className={`btn btn-sm ${tab==="summary"?"btn-primary":"btn-ghost"}`} onClick={()=>setTab("summary")}>Summary</button>
      </div>

      {tab==="review" && (
        <div>
          {COMPETENCIES.map(comp=>{
            const rating = getRating(comp);
            return (
              <div key={comp} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
                borderRadius:"var(--r2)", padding:"var(--s4)", marginBottom:"var(--s3)" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"var(--s3)" }}>
                  <span style={{ fontWeight:600, color:"var(--t1)", fontSize:"var(--sm)" }}>{comp}</span>
                  {rating>0 && <span style={{ fontSize:"var(--xs)", color:RATING_COLORS[rating], fontWeight:700 }}>
                    {RATING_LABELS[rating]}
                  </span>}
                </div>
                <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s3)" }}>
                  {[1,2,3,4,5].map(n=>(
                    <button key={n} onClick={()=>!isSubmitted&&setRating(comp,n)}
                      style={{ flex:1, height:32, borderRadius:"var(--r1)", border:`1px solid ${rating>=n?RATING_COLORS[n]:"var(--gb)"}`,
                        background:rating>=n?`${RATING_COLORS[n]}22`:"transparent",
                        cursor:isSubmitted?"default":"pointer", fontWeight:700,
                        color:rating>=n?RATING_COLORS[n]:"var(--t3)", fontSize:"var(--sm)" }}>
                      {n}
                    </button>
                  ))}
                </div>
                <textarea className="textarea" style={{ minHeight:60, fontSize:"var(--xs)" }}
                  placeholder={`Comments on ${comp}...`} disabled={isSubmitted}
                  value={getComment(comp)} onChange={e=>setComment(comp,e.target.value)} />
              </div>
            );
          })}
          {!isSubmitted ? (
            <button className="btn btn-primary" style={{ width:"100%" }} onClick={submitReview}>
              Submit Review
            </button>
          ) : (
            <div style={{ textAlign:"center", padding:"var(--s4)", color:"var(--ok)", fontWeight:700 }}>
              ✅ Review submitted for {emp?.name}
            </div>
          )}
        </div>
      )}

      {tab==="goals" && (
        <div>
          <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)" }}>
            <input className="input" style={{ flex:1 }} placeholder="Add a goal..."
              value={newGoal} onChange={e=>setNewGoal(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&addGoal()} />
            <button className="btn btn-primary btn-sm" onClick={addGoal}>+ Add</button>
          </div>
          {goals.map(g=>(
            <div key={g.id} style={{ display:"flex", gap:"var(--s3)", alignItems:"center",
              background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
              padding:"var(--s3)", marginBottom:"var(--s2)" }}>
              <div style={{ flex:1, fontSize:"var(--sm)", color:"var(--t1)" }}>{g.text}</div>
              <select className="select" style={{ width:"auto", fontSize:"var(--xs)" }}
                value={g.status} onChange={e=>setGoals(gs=>gs.map(x=>x.id===g.id?{...x,status:e.target.value}:x))}>
                {["Not Started","In Progress","Completed","Cancelled"].map(s=><option key={s}>{s}</option>)}
              </select>
            </div>
          ))}
        </div>
      )}

      {tab==="summary" && (
        <div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:"var(--s3)" }}>
            {COMPETENCIES.map(comp=>{
              const r = getRating(comp);
              return (
                <div key={comp} style={{ background:"var(--glass2)", border:`1px solid ${r?RATING_COLORS[r]:"var(--gb)"}`,
                  borderRadius:"var(--r2)", padding:"var(--s3)", textAlign:"center" }}>
                  <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s2)" }}>{comp}</div>
                  <div style={{ fontSize:24, fontWeight:800, color:r?RATING_COLORS[r]:"var(--t3)" }}>
                    {r||"—"}
                  </div>
                  {r>0&&<div style={{ fontSize:"var(--xs)", color:RATING_COLORS[r] }}>{RATING_LABELS[r]}</div>}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
