/**
 * PROBLEM 53 — Incident Timeline
 * Asked at: ServiceNow, Palo Alto Networks
 */
import { useState } from "react";

const TYPE_COLOR = { Detection:"var(--err)", Acknowledgement:"var(--warn)", Update:"var(--info)", Resolution:"var(--ok)" };
const TYPE_ICON  = { Detection:"🚨", Acknowledgement:"👀", Update:"📝", Resolution:"✅" };

const INIT_EVENTS = [
  { id:1, time:"09:00", actor:"Monitoring Bot", type:"Detection",       desc:"CPU spike > 95% on prod-web-01" },
  { id:2, time:"09:03", actor:"Alice (SRE)",    type:"Acknowledgement", desc:"Incident acknowledged, investigating" },
  { id:3, time:"09:15", actor:"Bob (DBA)",      type:"Update",          desc:"Identified runaway query on orders table" },
  { id:4, time:"09:28", actor:"Alice (SRE)",    type:"Update",          desc:"Query killed, monitoring recovery" },
];

const INCIDENT = { severity:"P1 - Critical", service:"Orders API", startTime:"09:00", status:"Active" };

export default function IncidentTimeline() {
  const [events, setEvents]       = useState(INIT_EVENTS);
  const [filter, setFilter]       = useState("All");
  const [desc, setDesc]           = useState("");
  const [type, setType]           = useState("Update");
  const [actor, setActor]         = useState("");
  const [resolved, setResolved]   = useState(false);
  const [nextId, setNextId]       = useState(10);

  const addEvent = () => {
    if (!desc.trim()) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
    const newEvent = { id:nextId, time, actor:actor||"You", type, desc };
    setEvents(ev => [...ev, newEvent]);
    setNextId(n => n + 1);
    if (type === "Resolution") setResolved(true);
    setDesc(""); setActor("");
  };

  const visible = filter === "All" ? events : events.filter(e => e.type === filter);

  const startTime = events[0]?.time ?? "—";
  const endTime   = resolved ? events[events.length-1]?.time : null;

  return (
    <div className="card">
      <h2 className="card-title">🚨 Incident Timeline</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at ServiceNow, Palo Alto Networks.</strong> Chronological timeline for incident event tracking during outages.
      </p>

      {/* Incident header */}
      <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
        padding:"var(--s4)", marginBottom:"var(--s5)", display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        <div><div className="label">Severity</div><span style={{ color:"var(--err)", fontWeight:700 }}>{INCIDENT.severity}</span></div>
        <div><div className="label">Service</div><span style={{ color:"var(--t1)" }}>{INCIDENT.service}</span></div>
        <div><div className="label">Started</div><span style={{ color:"var(--t2)" }}>{startTime}</span></div>
        <div><div className="label">Status</div>
          <span style={{ color: resolved ? "var(--ok)" : "var(--err)", fontWeight:700 }}>
            {resolved ? "Resolved" : "Active"}
          </span>
        </div>
      </div>

      {resolved && (
        <div style={{ background:"var(--ok-bg,rgba(34,197,94,.1))", border:"1px solid var(--ok)",
          borderRadius:"var(--r2)", padding:"var(--s3)", marginBottom:"var(--s4)", color:"var(--ok)", fontWeight:700 }}>
          ✅ Incident Resolved — Duration: {startTime} → {endTime}
        </div>
      )}

      {/* Filters */}
      <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s4)", flexWrap:"wrap" }}>
        {["All","Detection","Acknowledgement","Update","Resolution"].map(f => (
          <button key={f} className={`btn btn-sm ${filter===f?"btn-primary":"btn-ghost"}`}
            onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      {/* Timeline */}
      <div style={{ position:"relative", paddingLeft:"var(--s6)", marginBottom:"var(--s5)" }}>
        <div style={{ position:"absolute", left:12, top:0, bottom:0, width:2, background:"var(--gb)" }} />
        {visible.map(ev => (
          <div key={ev.id} style={{ position:"relative", marginBottom:"var(--s4)" }}>
            <div style={{ position:"absolute", left:-20, top:2, width:20, height:20, borderRadius:"50%",
              background:TYPE_COLOR[ev.type], display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:10 }}>{TYPE_ICON[ev.type]}</div>
            <div style={{ background:"var(--glass2)", border:`1px solid ${TYPE_COLOR[ev.type]}`,
              borderRadius:"var(--r2)", padding:"var(--s3)" }}>
              <div style={{ display:"flex", gap:"var(--s3)", alignItems:"center", marginBottom:"var(--s1)" }}>
                <span style={{ fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--t3)" }}>{ev.time}</span>
                <span style={{ fontSize:"var(--xs)", fontWeight:700, color:TYPE_COLOR[ev.type] }}>{ev.type}</span>
                <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>— {ev.actor}</span>
              </div>
              <div style={{ fontSize:"var(--sm)", color:"var(--t1)" }}>{ev.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Add update */}
      <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)", padding:"var(--s4)" }}>
        <div className="label" style={{ marginBottom:"var(--s3)" }}>+ Add Update</div>
        <div style={{ display:"flex", gap:"var(--s3)", flexWrap:"wrap" }}>
          <select className="select" style={{ width:"auto" }} value={type}
            onChange={e => setType(e.target.value)}>
            {Object.keys(TYPE_COLOR).map(t => <option key={t}>{t}</option>)}
          </select>
          <input className="input" style={{ flex:1, minWidth:120 }} placeholder="Your name (optional)"
            value={actor} onChange={e => setActor(e.target.value)} />
          <input className="input" style={{ flex:3, minWidth:200 }} placeholder="Describe the update..."
            value={desc} onChange={e => setDesc(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addEvent()} />
          <button className="btn btn-primary btn-sm" onClick={addEvent}>Add</button>
        </div>
      </div>
    </div>
  );
}
