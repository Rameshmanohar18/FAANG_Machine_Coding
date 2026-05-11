/**
 * PROBLEM 96 — Gantt Chart / Project Timeline
 * Asked at: Atlassian, Microsoft, Google
 */
import { useState, useMemo } from "react";

const COLORS = ["#6366f1","#22c55e","#f59e0b","#06b6d4","#ef4444","#8b5cf6","#ec4899","#14b8a6"];

const INIT_TASKS = [
  { id:1, name:"Requirements Gathering", start:1,  end:5,  progress:100, color:COLORS[0], deps:[]  },
  { id:2, name:"System Design",          start:4,  end:9,  progress:80,  color:COLORS[1], deps:[1] },
  { id:3, name:"Database Schema",        start:6,  end:10, progress:60,  color:COLORS[2], deps:[2] },
  { id:4, name:"Backend API",            start:8,  end:16, progress:40,  color:COLORS[3], deps:[3] },
  { id:5, name:"Frontend Development",   start:10, end:18, progress:30,  color:COLORS[4], deps:[2] },
  { id:6, name:"Integration Testing",    start:16, end:20, progress:10,  color:COLORS[5], deps:[4,5] },
  { id:7, name:"UAT",                    start:19, end:22, progress:0,   color:COLORS[6], deps:[6] },
  { id:8, name:"Deployment",             start:22, end:24, progress:0,   color:COLORS[7], deps:[7] },
];

const TOTAL_WEEKS = 24;

export default function GanttChart() {
  const [tasks, setTasks] = useState(INIT_TASKS);
  const [selected, setSelected] = useState(null);

  const updateProgress = (id, val) => {
    setTasks(ts=>ts.map(t=>t.id===id?{...t,progress:+val}:t));
  };

  // Critical path: longest path through deps
  const criticalPath = useMemo(() => {
    const endTimes = {};
    const sorted = [...tasks].sort((a,b)=>a.start-b.start);
    sorted.forEach(t => { endTimes[t.id] = t.end; });
    const maxEnd = Math.max(...Object.values(endTimes));
    // Simple: tasks that end at max or are on the longest chain
    const critical = new Set();
    const findCritical = (id) => {
      critical.add(id);
      const t = tasks.find(x=>x.id===id);
      t?.deps.forEach(d => findCritical(d));
    };
    tasks.filter(t=>t.end===maxEnd).forEach(t=>findCritical(t.id));
    return critical;
  }, [tasks]);

  const weeks = Array.from({length:TOTAL_WEEKS},(_,i)=>i+1);

  return (
    <div className="card">
      <h2 className="card-title">📅 Gantt Chart / Project Timeline</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Atlassian, Microsoft, Google.</strong> Horizontal Gantt chart with task bars, dependencies, and progress tracking.
      </p>

      <div style={{ overflowX:"auto" }}>
        <div style={{ minWidth:800 }}>
          {/* Header */}
          <div style={{ display:"flex", marginBottom:"var(--s2)" }}>
            <div style={{ width:200, flexShrink:0 }} />
            <div style={{ flex:1, display:"flex" }}>
              {weeks.map(w=>(
                <div key={w} style={{ flex:1, textAlign:"center", fontSize:"var(--xs)", color:"var(--t3)",
                  borderLeft:"1px solid var(--gb)", padding:"var(--s1) 0" }}>
                  W{w}
                </div>
              ))}
            </div>
          </div>

          {/* Tasks */}
          {tasks.map(task => {
            const isCritical = criticalPath.has(task.id);
            const barLeft  = ((task.start-1)/TOTAL_WEEKS)*100;
            const barWidth = ((task.end-task.start)/TOTAL_WEEKS)*100;
            return (
              <div key={task.id} style={{ display:"flex", alignItems:"center", marginBottom:"var(--s2)",
                height:36 }}>
                {/* Task name */}
                <div style={{ width:200, flexShrink:0, paddingRight:"var(--s3)", display:"flex",
                  alignItems:"center", gap:"var(--s2)" }}>
                  {isCritical && <span style={{ color:"var(--err)", fontSize:10 }}>●</span>}
                  <span style={{ fontSize:"var(--xs)", color:"var(--t1)", fontWeight:500,
                    overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                    {task.name}
                  </span>
                </div>

                {/* Bar area */}
                <div style={{ flex:1, position:"relative", height:"100%",
                  background:"var(--glass2)", borderRadius:"var(--r1)" }}
                  onClick={()=>setSelected(selected===task.id?null:task.id)}>
                  {/* Grid lines */}
                  {weeks.map(w=>(
                    <div key={w} style={{ position:"absolute", left:`${((w-1)/TOTAL_WEEKS)*100}%`,
                      top:0, bottom:0, width:1, background:"rgba(255,255,255,.04)" }} />
                  ))}

                  {/* Task bar */}
                  <div style={{ position:"absolute", left:`${barLeft}%`, width:`${barWidth}%`,
                    top:4, bottom:4, borderRadius:"var(--r1)", cursor:"pointer",
                    background: isCritical ? "var(--err)" : task.color,
                    border:`1px solid ${selected===task.id?"#fff":"transparent"}`,
                    overflow:"hidden", transition:"all .2s" }}>
                    {/* Progress fill */}
                    <div style={{ position:"absolute", left:0, top:0, bottom:0,
                      width:`${task.progress}%`, background:"rgba(255,255,255,.25)",
                      transition:"width .3s" }} />
                    <span style={{ position:"absolute", inset:0, display:"flex", alignItems:"center",
                      justifyContent:"center", fontSize:"var(--xs)", color:"#fff", fontWeight:700,
                      textShadow:"0 1px 2px rgba(0,0,0,.5)" }}>
                      {task.progress}%
                    </span>
                  </div>

                  {/* Dependency arrows (simplified) */}
                  {task.deps.map(depId => {
                    const dep = tasks.find(t=>t.id===depId);
                    if (!dep) return null;
                    const depEndPct = (dep.end/TOTAL_WEEKS)*100;
                    return (
                      <div key={depId} style={{ position:"absolute", left:`${depEndPct}%`,
                        top:"50%", width:`${barLeft-depEndPct}%`, height:1,
                        background:"rgba(255,255,255,.2)", transform:"translateY(-50%)" }}>
                        <div style={{ position:"absolute", right:0, top:-3, width:0, height:0,
                          borderTop:"4px solid transparent", borderBottom:"4px solid transparent",
                          borderLeft:"6px solid rgba(255,255,255,.3)" }} />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected task editor */}
      {selected && (
        <div style={{ marginTop:"var(--s4)", background:"var(--glass2)", border:"1px solid var(--gb)",
          borderRadius:"var(--r2)", padding:"var(--s4)" }}>
          {(() => {
            const task = tasks.find(t=>t.id===selected);
            if (!task) return null;
            return (
              <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap", alignItems:"center" }}>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:700, color:"var(--t1)", marginBottom:"var(--s2)" }}>{task.name}</div>
                  <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
                    Week {task.start} → Week {task.end} · {task.end-task.start} weeks
                    {criticalPath.has(task.id) && <span style={{ color:"var(--err)", marginLeft:"var(--s2)" }}>● Critical Path</span>}
                  </div>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:"var(--s3)" }}>
                  <label style={{ fontSize:"var(--xs)", color:"var(--t2)" }}>Progress: <strong>{task.progress}%</strong></label>
                  <input type="range" min={0} max={100} value={task.progress}
                    onChange={e=>updateProgress(task.id,e.target.value)} style={{ width:120 }} />
                </div>
              </div>
            );
          })()}
        </div>
      )}

      <div style={{ display:"flex", gap:"var(--s4)", marginTop:"var(--s3)", fontSize:"var(--xs)", color:"var(--t3)" }}>
        <span><span style={{ color:"var(--err)" }}>●</span> Critical path</span>
        <span>Click a bar to edit progress</span>
      </div>
    </div>
  );
}
