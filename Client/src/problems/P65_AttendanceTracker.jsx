/**
 * PROBLEM 65 — Attendance Tracker
 * Asked at: PowerSchool, Servion
 */
import { useState, useMemo } from "react";

const ROSTER = ["Alice Chen","Bob Patel","Carol Davis","Dave Kim","Eve Nguyen",
  "Frank Wilson","Grace Lee","Henry Brown","Iris Tanaka","Jack Morris"];

const STATUS_OPTIONS = ["Present","Late","Absent"];
const STATUS_COLOR   = { Present:"var(--ok)", Late:"var(--warn)", Absent:"var(--err)" };

const today = new Date().toISOString().slice(0,10);

export default function AttendanceTracker() {
  const [date, setDate]       = useState(today);
  const [records, setRecords] = useState(() => {
    const r = {};
    r[today] = {};
    ROSTER.forEach(name => { r[today][name] = "Present"; });
    return r;
  });

  const ensureDate = (d) => {
    if (!records[d]) {
      setRecords(r => {
        const nr = { ...r, [d]:{} };
        ROSTER.forEach(name => { nr[d][name] = "Present"; });
        return nr;
      });
    }
  };

  const changeDate = (d) => { setDate(d); ensureDate(d); };

  const setStatus = (name, status) => {
    setRecords(r => ({ ...r, [date]:{ ...r[date], [name]:status } }));
  };

  const dayRecords = records[date] || {};

  const summary = useMemo(() => {
    const counts = { Present:0, Late:0, Absent:0 };
    ROSTER.forEach(name => { counts[dayRecords[name]||"Present"]++; });
    return counts;
  }, [dayRecords]);

  const exportCSV = () => {
    const rows = [["Name","Status","Date"],...ROSTER.map(n=>[n,dayRecords[n]||"Present",date])];
    const csv  = rows.map(r=>r.join(",")).join("\n");
    const blob = new Blob([csv],{type:"text/csv"});
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a"); a.href=url; a.download=`attendance_${date}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="card">
      <h2 className="card-title">✅ Attendance Tracker</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at PowerSchool, Servion.</strong> Daily attendance marking with historical navigation and CSV export.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        <input className="input" type="date" style={{ width:"auto" }} value={date}
          onChange={e=>changeDate(e.target.value)} />
        <button className="btn btn-ghost btn-sm" onClick={exportCSV}>📥 Export CSV</button>
      </div>

      {/* Summary */}
      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s5)" }}>
        {STATUS_OPTIONS.map(s => (
          <div key={s} style={{ flex:1, background:"var(--glass2)", border:`1px solid ${STATUS_COLOR[s]}`,
            borderRadius:"var(--r2)", padding:"var(--s3)", textAlign:"center" }}>
            <div style={{ fontSize:"var(--xl)", fontWeight:800, color:STATUS_COLOR[s] }}>{summary[s]}</div>
            <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
              {s} ({Math.round(summary[s]/ROSTER.length*100)}%)
            </div>
          </div>
        ))}
      </div>

      {/* Roster */}
      <div style={{ display:"flex", flexDirection:"column", gap:"var(--s2)" }}>
        {ROSTER.map(name => {
          const status = dayRecords[name] || "Present";
          return (
            <div key={name} style={{ display:"flex", alignItems:"center", gap:"var(--s3)",
              background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
              padding:"var(--s3) var(--s4)" }}>
              <div style={{ width:36, height:36, borderRadius:"50%", background:"var(--a)",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontWeight:800, color:"#fff", fontSize:"var(--xs)", flexShrink:0 }}>
                {name.split(" ").map(n=>n[0]).join("")}
              </div>
              <span style={{ flex:1, fontWeight:500, color:"var(--t1)", fontSize:"var(--sm)" }}>{name}</span>
              <div style={{ display:"flex", gap:"var(--s2)" }}>
                {STATUS_OPTIONS.map(s => (
                  <button key={s} onClick={()=>setStatus(name,s)}
                    style={{ padding:"4px 12px", borderRadius:"var(--pill)", border:`1px solid ${STATUS_COLOR[s]}`,
                      background: status===s ? STATUS_COLOR[s] : "transparent",
                      color: status===s ? "#fff" : STATUS_COLOR[s],
                      cursor:"pointer", fontSize:"var(--xs)", fontWeight:700, transition:"all var(--tr)" }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
