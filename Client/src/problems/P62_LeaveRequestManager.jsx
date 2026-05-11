/**
 * PROBLEM 62 — Leave Request Manager
 * Asked at: Servion, Workday, Altimetrik
 */
import { useState, useMemo } from "react";

const LEAVE_TYPES = ["Annual","Sick","Casual"];
const INIT_BALANCE = { Annual:18, Sick:10, Casual:6 };

const INIT_REQUESTS = [
  { id:1, type:"Annual", start:"2026-05-20", end:"2026-05-22", reason:"Family vacation", status:"Approved" },
  { id:2, type:"Sick",   start:"2026-05-05", end:"2026-05-06", reason:"Fever",           status:"Approved" },
];

const STATUS_COLOR = { Approved:"var(--ok)", Pending:"var(--warn)", Rejected:"var(--err)" };

const daysBetween = (start, end) => {
  const s = new Date(start); const e = new Date(end);
  return Math.max(1, Math.round((e-s)/(1000*60*60*24))+1);
};

const MONTH_NAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

export default function LeaveRequestManager() {
  const [requests, setRequests] = useState(INIT_REQUESTS);
  const [balance, setBalance]   = useState(INIT_BALANCE);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState({ type:"Annual", start:"", end:"", reason:"" });
  const [error, setError]       = useState("");
  const [nextId, setNextId]     = useState(10);
  const [viewMonth]             = useState(4); // May (0-indexed)
  const [viewYear]              = useState(2026);

  const submitRequest = () => {
    if (!form.start || !form.end) { setError("Please select start and end dates."); return; }
    const days = daysBetween(form.start, form.end);
    if (days > balance[form.type]) {
      setError(`Insufficient ${form.type} leave balance. Available: ${balance[form.type]} days, Requested: ${days} days.`);
      return;
    }
    setRequests(rs => [...rs, { id:nextId, ...form, status:"Pending" }]);
    setNextId(n=>n+1); setForm({ type:"Annual", start:"", end:"", reason:"" });
    setError(""); setShowForm(false);
  };

  const updateStatus = (id, status) => {
    const req = requests.find(r=>r.id===id);
    if (!req) return;
    if (status==="Approved") {
      const days = daysBetween(req.start, req.end);
      setBalance(b => ({ ...b, [req.type]: b[req.type]-days }));
    }
    setRequests(rs => rs.map(r => r.id===id ? { ...r, status } : r));
  };

  // Build calendar days for the month
  const daysInMonth = new Date(viewYear, viewMonth+1, 0).getDate();
  const firstDay    = new Date(viewYear, viewMonth, 1).getDay();

  const leaveDays = useMemo(() => {
    const map = {};
    requests.forEach(r => {
      if (r.status === "Rejected") return;
      const s = new Date(r.start); const e = new Date(r.end);
      for (let d = new Date(s); d <= e; d.setDate(d.getDate()+1)) {
        if (d.getMonth()===viewMonth && d.getFullYear()===viewYear) {
          map[d.getDate()] = r.status;
        }
      }
    });
    return map;
  }, [requests, viewMonth, viewYear]);

  const dayColor = (status) => status==="Approved"?"var(--ok)":status==="Pending"?"var(--warn)":"var(--err)";

  return (
    <div className="card">
      <h2 className="card-title">🗓️ Leave Request Manager</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Servion, Workday, Altimetrik.</strong> Monthly calendar leave tracker with approval workflow and balance management.
      </p>

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        {/* Calendar */}
        <div style={{ flex:2, minWidth:280 }}>
          <div style={{ fontWeight:700, color:"var(--t1)", marginBottom:"var(--s3)" }}>
            {MONTH_NAMES[viewMonth]} {viewYear}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:4, marginBottom:"var(--s5)" }}>
            {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d=>(
              <div key={d} style={{ textAlign:"center", fontSize:"var(--xs)", color:"var(--t3)", fontWeight:700, padding:"var(--s1)" }}>{d}</div>
            ))}
            {Array.from({length:firstDay}).map((_,i)=><div key={`e${i}`}/>)}
            {Array.from({length:daysInMonth},(_,i)=>i+1).map(day=>{
              const status = leaveDays[day];
              return (
                <div key={day} style={{ textAlign:"center", padding:"var(--s2)", borderRadius:"var(--r1)",
                  background: status ? `${dayColor(status)}22` : "transparent",
                  border: status ? `1px solid ${dayColor(status)}` : "1px solid transparent",
                  fontSize:"var(--xs)", color: status ? dayColor(status) : "var(--t2)", fontWeight: status?700:400 }}>
                  {day}
                </div>
              );
            })}
          </div>

          <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)" }}>
            {[["Approved","var(--ok)"],["Pending","var(--warn)"],["Rejected","var(--err)"]].map(([l,c])=>(
              <span key={l} style={{ display:"flex", alignItems:"center", gap:"var(--s1)", fontSize:"var(--xs)", color:"var(--t3)" }}>
                <span style={{ width:10, height:10, borderRadius:2, background:c, display:"inline-block" }}/>
                {l}
              </span>
            ))}
          </div>

          <button className="btn btn-primary btn-sm" onClick={()=>setShowForm(v=>!v)}>
            {showForm?"✕ Cancel":"+ Request Leave"}
          </button>

          {showForm && (
            <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
              padding:"var(--s4)", marginTop:"var(--s3)" }}>
              <div style={{ display:"flex", flexDirection:"column", gap:"var(--s3)" }}>
                <div className="form-row">
                  <label className="label">Leave Type</label>
                  <select className="select" value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))}>
                    {LEAVE_TYPES.map(t=><option key={t}>{t}</option>)}
                  </select>
                </div>
                <div style={{ display:"flex", gap:"var(--s3)" }}>
                  <div className="form-row" style={{ flex:1 }}>
                    <label className="label">Start Date</label>
                    <input className="input" type="date" value={form.start} onChange={e=>setForm(f=>({...f,start:e.target.value}))} />
                  </div>
                  <div className="form-row" style={{ flex:1 }}>
                    <label className="label">End Date</label>
                    <input className="input" type="date" value={form.end} onChange={e=>setForm(f=>({...f,end:e.target.value}))} />
                  </div>
                </div>
                <div className="form-row">
                  <label className="label">Reason</label>
                  <input className="input" placeholder="Reason for leave" value={form.reason}
                    onChange={e=>setForm(f=>({...f,reason:e.target.value}))} />
                </div>
                {error && <div style={{ color:"var(--err)", fontSize:"var(--xs)" }}>⚠️ {error}</div>}
                <button className="btn btn-primary btn-sm" onClick={submitRequest}>Submit Request</button>
              </div>
            </div>
          )}
        </div>

        {/* Balance + Requests */}
        <div style={{ flex:1, minWidth:220 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Leave Balance</div>
          {LEAVE_TYPES.map(t=>(
            <div key={t} style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
              padding:"var(--s3)", marginBottom:"var(--s2)" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s1)" }}>
                <span style={{ fontSize:"var(--sm)", color:"var(--t1)" }}>{t}</span>
                <span style={{ fontWeight:700, color:"var(--ok)" }}>{balance[t]} days</span>
              </div>
              <div style={{ height:4, background:"var(--glass)", borderRadius:"var(--pill)", overflow:"hidden" }}>
                <div style={{ height:"100%", width:`${(balance[t]/INIT_BALANCE[t])*100}%`,
                  background:"var(--ok)", borderRadius:"var(--pill)" }} />
              </div>
            </div>
          ))}

          <div className="label" style={{ margin:"var(--s4) 0 var(--s3)" }}>Requests</div>
          {requests.map(r=>(
            <div key={r.id} style={{ background:"var(--glass2)", border:`1px solid ${STATUS_COLOR[r.status]}`,
              borderRadius:"var(--r2)", padding:"var(--s3)", marginBottom:"var(--s2)" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s1)" }}>
                <span style={{ fontSize:"var(--xs)", fontWeight:700, color:"var(--t1)" }}>{r.type}</span>
                <span style={{ fontSize:"var(--xs)", color:STATUS_COLOR[r.status], fontWeight:700 }}>{r.status}</span>
              </div>
              <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{r.start} → {r.end}</div>
              {r.status==="Pending" && (
                <div style={{ display:"flex", gap:"var(--s2)", marginTop:"var(--s2)" }}>
                  <button className="btn btn-sm" style={{ flex:1, background:"var(--ok)", color:"#fff", border:"none", fontSize:"var(--xs)" }}
                    onClick={()=>updateStatus(r.id,"Approved")}>Approve</button>
                  <button className="btn btn-sm" style={{ flex:1, background:"var(--err)", color:"#fff", border:"none", fontSize:"var(--xs)" }}
                    onClick={()=>updateStatus(r.id,"Rejected")}>Reject</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
