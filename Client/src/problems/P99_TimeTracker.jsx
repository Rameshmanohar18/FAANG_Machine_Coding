/**
 * PROBLEM 99 — Time Tracking Tool
 * Asked at: Intuit, Workday, Atlassian
 */
import { useState, useEffect, useRef, useMemo } from "react";

const PROJECTS = ["Frontend","Backend","DevOps","Design","Meetings","Admin"];
const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const TARGET_HOURS = 40;

const INIT_ENTRIES = [
  { id:1, project:"Frontend", task:"Dashboard redesign",    hours:3.5, day:"Mon", date:"2026-05-04" },
  { id:2, project:"Backend",  task:"API authentication",    hours:4.0, day:"Tue", date:"2026-05-05" },
  { id:3, project:"Meetings", task:"Sprint planning",       hours:2.0, day:"Mon", date:"2026-05-04" },
  { id:4, project:"Frontend", task:"Mobile responsive",     hours:3.0, day:"Wed", date:"2026-05-06" },
  { id:5, project:"Design",   task:"Wireframes review",     hours:1.5, day:"Thu", date:"2026-05-07" },
  { id:6, project:"Backend",  task:"Database optimisation", hours:5.0, day:"Fri", date:"2026-05-08" },
];

export default function TimeTracker() {
  const [entries, setEntries]   = useState(INIT_ENTRIES);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerSecs, setTimerSecs]       = useState(0);
  const [timerProject, setTimerProject] = useState("Frontend");
  const [form, setForm]         = useState({ project:"Frontend", task:"", hours:"", day:"Mon", date:"" });
  const [nextId, setNextId]     = useState(10);
  const [editId, setEditId]     = useState(null);
  const intervalRef             = useRef(null);

  useEffect(() => {
    if (timerRunning) {
      intervalRef.current = setInterval(()=>setTimerSecs(s=>s+1), 1000);
    } else clearInterval(intervalRef.current);
    return () => clearInterval(intervalRef.current);
  }, [timerRunning]);

  const stopTimer = () => {
    setTimerRunning(false);
    const hours = +(timerSecs/3600).toFixed(2);
    if (hours > 0) {
      const today = new Date().toISOString().slice(0,10);
      const dow   = DAYS[new Date().getDay()-1] || "Mon";
      setEntries(es=>[...es,{ id:nextId, project:timerProject, task:"Timer entry", hours, day:dow, date:today }]);
      setNextId(n=>n+1);
    }
    setTimerSecs(0);
  };

  const addEntry = () => {
    if (!form.task.trim() || !form.hours) return;
    setEntries(es=>[...es,{ id:nextId, ...form, hours:+form.hours }]);
    setNextId(n=>n+1); setForm({ project:"Frontend", task:"", hours:"", day:"Mon", date:"" });
  };

  const deleteEntry = (id) => setEntries(es=>es.filter(e=>e.id!==id));

  const totalHours = useMemo(()=>entries.reduce((s,e)=>s+e.hours,0),[entries]);

  const byDay = useMemo(()=>{
    const map = {};
    DAYS.forEach(d=>{ map[d]=0; });
    entries.forEach(e=>{ map[e.day]=(map[e.day]||0)+e.hours; });
    return map;
  },[entries]);

  const byProject = useMemo(()=>{
    const map = {};
    entries.forEach(e=>{ map[e.project]=(map[e.project]||0)+e.hours; });
    return map;
  },[entries]);

  const fmtTimer = (s) => `${String(Math.floor(s/3600)).padStart(2,"0")}:${String(Math.floor((s%3600)/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;

  const exportCSV = () => {
    const rows=[["Project","Task","Hours","Day","Date"],...entries.map(e=>[e.project,e.task,e.hours,e.day,e.date])];
    const csv=rows.map(r=>r.join(",")).join("\n");
    const blob=new Blob([csv],{type:"text/csv"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");a.href=url;a.download="timesheet.csv";a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="card">
      <h2 className="card-title">⏱️ Time Tracking Tool</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Intuit, Workday, Atlassian.</strong> Daily time logger with project allocation, timer, and weekly summary.
      </p>

      {/* Timer */}
      <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
        padding:"var(--s4)", marginBottom:"var(--s5)", display:"flex", gap:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        <div style={{ fontFamily:"var(--mono)", fontSize:32, fontWeight:800,
          color:timerRunning?"var(--ok)":"var(--t1)" }}>{fmtTimer(timerSecs)}</div>
        <select className="select" style={{ width:"auto" }} value={timerProject}
          onChange={e=>setTimerProject(e.target.value)}>
          {PROJECTS.map(p=><option key={p}>{p}</option>)}
        </select>
        {timerRunning ? (
          <button className="btn btn-sm" style={{ background:"var(--err)", color:"#fff", border:"none" }}
            onClick={stopTimer}>⏹ Stop & Save</button>
        ) : (
          <button className="btn btn-primary btn-sm" onClick={()=>setTimerRunning(true)}>▶ Start Timer</button>
        )}
        {timerRunning && <span className="spinner" style={{ width:14,height:14,borderWidth:2 }} />}
      </div>

      {/* Weekly progress */}
      <div style={{ marginBottom:"var(--s5)" }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s2)" }}>
          <div className="label">Weekly Progress</div>
          <span style={{ fontSize:"var(--sm)", fontWeight:700,
            color:totalHours>=TARGET_HOURS?"var(--ok)":"var(--warn)" }}>
            {totalHours.toFixed(1)} / {TARGET_HOURS}h
          </span>
        </div>
        <div style={{ height:10, background:"var(--glass2)", borderRadius:"var(--pill)", overflow:"hidden", marginBottom:"var(--s4)" }}>
          <div style={{ height:"100%", width:`${Math.min((totalHours/TARGET_HOURS)*100,100)}%`,
            background:totalHours>=TARGET_HOURS?"var(--ok)":"var(--a)", borderRadius:"var(--pill)", transition:"width .3s" }} />
        </div>

        {/* Day bars */}
        <div style={{ display:"flex", gap:"var(--s2)", alignItems:"flex-end", height:60 }}>
          {DAYS.map(d=>{
            const h = byDay[d]||0;
            const pct = (h/10)*100;
            return (
              <div key={d} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:"var(--s1)" }}>
                <span style={{ fontSize:"var(--xs)", color:"var(--ok)", fontWeight:700 }}>{h>0?h.toFixed(1):""}</span>
                <div style={{ width:"100%", background:h>0?"var(--a)":"var(--glass2)",
                  borderRadius:"var(--r1) var(--r1) 0 0", height:`${Math.max(pct,4)}%`, transition:"height .3s" }} />
                <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{d}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Manual entry */}
      <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
        padding:"var(--s4)", marginBottom:"var(--s4)" }}>
        <div className="label" style={{ marginBottom:"var(--s3)" }}>Manual Entry</div>
        <div style={{ display:"flex", gap:"var(--s3)", flexWrap:"wrap" }}>
          <select className="select" style={{ flex:1, minWidth:110 }} value={form.project}
            onChange={e=>setForm(f=>({...f,project:e.target.value}))}>
            {PROJECTS.map(p=><option key={p}>{p}</option>)}
          </select>
          <input className="input" style={{ flex:3, minWidth:160 }} placeholder="Task description"
            value={form.task} onChange={e=>setForm(f=>({...f,task:e.target.value}))} />
          <input className="input" type="number" style={{ flex:1, minWidth:80 }} placeholder="Hours"
            min="0.25" max="24" step="0.25" value={form.hours}
            onChange={e=>setForm(f=>({...f,hours:e.target.value}))} />
          <select className="select" style={{ flex:1, minWidth:80 }} value={form.day}
            onChange={e=>setForm(f=>({...f,day:e.target.value}))}>
            {DAYS.map(d=><option key={d}>{d}</option>)}
          </select>
          <button className="btn btn-primary btn-sm" onClick={addEntry}>Add</button>
        </div>
      </div>

      {/* Entries table */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"var(--s3)" }}>
        <div className="label">Time Entries</div>
        <button className="btn btn-ghost btn-sm" onClick={exportCSV}>📥 Export CSV</button>
      </div>
      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"var(--sm)" }}>
          <thead>
            <tr style={{ borderBottom:"1px solid var(--gb)" }}>
              {["Project","Task","Hours","Day",""].map(h=>(
                <th key={h} style={{ padding:"var(--s2) var(--s3)", textAlign:"left", color:"var(--t3)", fontSize:"var(--xs)", fontWeight:600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {entries.map(e=>(
              <tr key={e.id} style={{ borderBottom:"1px solid var(--gb)" }}>
                <td style={{ padding:"var(--s2) var(--s3)" }}>
                  <span style={{ fontSize:"var(--xs)", color:"var(--a2)", border:"1px solid var(--a)",
                    borderRadius:"var(--pill)", padding:"1px 7px" }}>{e.project}</span>
                </td>
                <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t1)" }}>{e.task}</td>
                <td style={{ padding:"var(--s2) var(--s3)", fontWeight:700, color:"var(--ok)" }}>{e.hours}h</td>
                <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t3)" }}>{e.day}</td>
                <td style={{ padding:"var(--s2) var(--s3)" }}>
                  <button className="btn btn-ghost btn-sm" style={{ color:"var(--err)", fontSize:"var(--xs)" }}
                    onClick={()=>deleteEntry(e.id)}>✕</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
