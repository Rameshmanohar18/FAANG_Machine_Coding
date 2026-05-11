/**
 * PROBLEM 77 — Sprint Planner
 * Asked at: Atlassian, Google, Microsoft
 */
import { useState, useMemo } from "react";

const BACKLOG = [
  { id:1,  title:"User authentication flow",    points:8,  priority:"High"   },
  { id:2,  title:"Dashboard redesign",          points:13, priority:"High"   },
  { id:3,  title:"API rate limiting",           points:5,  priority:"Medium" },
  { id:4,  title:"Email notification service",  points:8,  priority:"Medium" },
  { id:5,  title:"Mobile responsive layout",    points:5,  priority:"Low"    },
  { id:6,  title:"Search functionality",        points:13, priority:"High"   },
  { id:7,  title:"Export to CSV feature",       points:3,  priority:"Low"    },
  { id:8,  title:"Performance optimisation",    points:8,  priority:"Medium" },
  { id:9,  title:"Unit test coverage 80%",      points:5,  priority:"Medium" },
  { id:10, title:"CI/CD pipeline setup",        points:8,  priority:"High"   },
  { id:11, title:"Dark mode support",           points:3,  priority:"Low"    },
  { id:12, title:"Accessibility audit fixes",   points:5,  priority:"Medium" },
];

const VELOCITY_DATA = [
  { sprint:"Sprint 1", completed:28 },
  { sprint:"Sprint 2", completed:34 },
  { sprint:"Sprint 3", completed:31 },
  { sprint:"Sprint 4", completed:38 },
];

const TEAM_CAPACITY = 40;
const PRIORITY_COLOR = { High:"var(--err)", Medium:"var(--warn)", Low:"var(--ok)" };

export default function SprintPlanner() {
  const [backlog, setBacklog]   = useState(BACKLOG);
  const [sprint, setSprint]     = useState([]);
  const [goal, setGoal]         = useState("");
  const [startDate, setStartDate] = useState("2026-05-20");
  const [endDate, setEndDate]   = useState("2026-06-03");
  const [dragging, setDragging] = useState(null);
  const [dragTarget, setDragTarget] = useState(null);

  const committed = useMemo(() => sprint.reduce((s,i)=>s+i.points,0), [sprint]);
  const avgVelocity = Math.round(VELOCITY_DATA.reduce((s,d)=>s+d.completed,0)/VELOCITY_DATA.length);
  const overCapacity = committed > TEAM_CAPACITY;

  const moveToSprint = (item) => {
    setBacklog(b => b.filter(x=>x.id!==item.id));
    setSprint(s => [...s, item]);
  };

  const moveToBacklog = (item) => {
    setSprint(s => s.filter(x=>x.id!==item.id));
    setBacklog(b => [...b, item].sort((a,b)=>a.id-b.id));
  };

  const onDragStart = (item, from) => setDragging({ item, from });
  const onDrop = (to) => {
    if (!dragging) return;
    if (dragging.from === "backlog" && to === "sprint") moveToSprint(dragging.item);
    if (dragging.from === "sprint"  && to === "backlog") moveToBacklog(dragging.item);
    setDragging(null); setDragTarget(null);
  };

  const maxVel = Math.max(...VELOCITY_DATA.map(d=>d.completed), TEAM_CAPACITY);

  return (
    <div className="card">
      <h2 className="card-title">🏃 Sprint Planner</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Atlassian, Google, Microsoft.</strong> Drag stories into sprint from backlog with velocity tracking and capacity planning.
      </p>

      {/* Sprint meta */}
      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap" }}>
        <input className="input" style={{ flex:2, minWidth:200 }} placeholder="Sprint goal..."
          value={goal} onChange={e=>setGoal(e.target.value)} />
        <input className="input" type="date" style={{ flex:1, minWidth:130 }} value={startDate}
          onChange={e=>setStartDate(e.target.value)} />
        <input className="input" type="date" style={{ flex:1, minWidth:130 }} value={endDate}
          onChange={e=>setEndDate(e.target.value)} />
      </div>

      {/* Capacity bar */}
      <div style={{ background:"var(--glass2)", border:`1px solid ${overCapacity?"var(--err)":"var(--gb)"}`,
        borderRadius:"var(--r2)", padding:"var(--s4)", marginBottom:"var(--s5)" }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s2)" }}>
          <span style={{ fontSize:"var(--sm)", fontWeight:700, color: overCapacity?"var(--err)":"var(--t1)" }}>
            {overCapacity ? "⚠️ Over Capacity!" : "Sprint Capacity"}
          </span>
          <span style={{ fontSize:"var(--sm)", color: overCapacity?"var(--err)":"var(--ok)", fontWeight:700 }}>
            {committed} / {TEAM_CAPACITY} pts
          </span>
        </div>
        <div style={{ height:10, background:"var(--glass)", borderRadius:"var(--pill)", overflow:"hidden" }}>
          <div style={{ height:"100%", width:`${Math.min((committed/TEAM_CAPACITY)*100,100)}%`,
            background: overCapacity?"var(--err)":"var(--ok)", borderRadius:"var(--pill)", transition:"width .3s" }} />
        </div>
        <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginTop:"var(--s2)" }}>
          Avg velocity: {avgVelocity} pts/sprint
        </div>
      </div>

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        {/* Backlog */}
        <div style={{ flex:1, minWidth:260 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>📋 Backlog ({backlog.length} items)</div>
          <div onDragOver={e=>{e.preventDefault();setDragTarget("backlog");}}
            onDragLeave={()=>setDragTarget(null)} onDrop={()=>onDrop("backlog")}
            style={{ minHeight:200, padding:"var(--s2)", borderRadius:"var(--r2)",
              border:`2px dashed ${dragTarget==="backlog"?"var(--a)":"var(--gb)"}`,
              background: dragTarget==="backlog"?"var(--abg)":"transparent",
              display:"flex", flexDirection:"column", gap:"var(--s2)", transition:"all .2s" }}>
            {backlog.map(item => (
              <div key={item.id} draggable onDragStart={()=>onDragStart(item,"backlog")}
                style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
                  padding:"var(--s3)", cursor:"grab", display:"flex", gap:"var(--s3)", alignItems:"center" }}>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:"var(--sm)", color:"var(--t1)", fontWeight:500 }}>{item.title}</div>
                  <span style={{ fontSize:"var(--xs)", color:PRIORITY_COLOR[item.priority] }}>{item.priority}</span>
                </div>
                <span style={{ background:"var(--a)", color:"#fff", borderRadius:"var(--pill)",
                  fontSize:"var(--xs)", fontWeight:800, padding:"2px 8px", flexShrink:0 }}>{item.points}pt</span>
                <button className="btn btn-primary btn-sm" style={{ fontSize:"var(--xs)", padding:"2px 8px", flexShrink:0 }}
                  onClick={()=>moveToSprint(item)}>→</button>
              </div>
            ))}
          </div>
        </div>

        {/* Sprint */}
        <div style={{ flex:1, minWidth:260 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>🚀 Sprint ({sprint.length} items · {committed}pts)</div>
          <div onDragOver={e=>{e.preventDefault();setDragTarget("sprint");}}
            onDragLeave={()=>setDragTarget(null)} onDrop={()=>onDrop("sprint")}
            style={{ minHeight:200, padding:"var(--s2)", borderRadius:"var(--r2)",
              border:`2px dashed ${dragTarget==="sprint"?"var(--a)":"var(--gb)"}`,
              background: dragTarget==="sprint"?"var(--abg)":"transparent",
              display:"flex", flexDirection:"column", gap:"var(--s2)", transition:"all .2s" }}>
            {sprint.length === 0 && (
              <div style={{ color:"var(--t3)", fontSize:"var(--xs)", textAlign:"center", padding:"var(--s6)" }}>
                Drag stories here or click →
              </div>
            )}
            {sprint.map(item => (
              <div key={item.id} draggable onDragStart={()=>onDragStart(item,"sprint")}
                style={{ background:"var(--glass2)", border:"1px solid var(--a)", borderRadius:"var(--r2)",
                  padding:"var(--s3)", cursor:"grab", display:"flex", gap:"var(--s3)", alignItems:"center" }}>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:"var(--sm)", color:"var(--t1)", fontWeight:500 }}>{item.title}</div>
                  <span style={{ fontSize:"var(--xs)", color:PRIORITY_COLOR[item.priority] }}>{item.priority}</span>
                </div>
                <span style={{ background:"var(--ok)", color:"#fff", borderRadius:"var(--pill)",
                  fontSize:"var(--xs)", fontWeight:800, padding:"2px 8px", flexShrink:0 }}>{item.points}pt</span>
                <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)", padding:"2px 8px", flexShrink:0 }}
                  onClick={()=>moveToBacklog(item)}>←</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Velocity chart */}
      <div style={{ marginTop:"var(--s5)" }}>
        <div className="label" style={{ marginBottom:"var(--s3)" }}>📈 Velocity History</div>
        <div style={{ display:"flex", gap:"var(--s3)", alignItems:"flex-end", height:80 }}>
          {VELOCITY_DATA.map(d => (
            <div key={d.sprint} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:"var(--s1)" }}>
              <span style={{ fontSize:"var(--xs)", color:"var(--ok)", fontWeight:700 }}>{d.completed}</span>
              <div style={{ width:"100%", background:"var(--ok)", borderRadius:"var(--r1) var(--r1) 0 0",
                height:`${(d.completed/maxVel)*60}px`, transition:"height .3s" }} />
              <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{d.sprint.replace("Sprint ","S")}</span>
            </div>
          ))}
          <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:"var(--s1)" }}>
            <span style={{ fontSize:"var(--xs)", color: overCapacity?"var(--err)":"var(--a2)", fontWeight:700 }}>{committed}</span>
            <div style={{ width:"100%", background: overCapacity?"var(--err)":"var(--a)", borderRadius:"var(--r1) var(--r1) 0 0",
              height:`${(committed/maxVel)*60}px`, transition:"height .3s", opacity:.7 }} />
            <span style={{ fontSize:"var(--xs)", color:"var(--a2)" }}>Current</span>
          </div>
        </div>
      </div>
    </div>
  );
}
