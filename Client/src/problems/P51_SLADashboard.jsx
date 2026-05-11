/**
 * PROBLEM 51 — SLA Dashboard
 * Asked at: ServiceNow, Servion
 */
import { useState, useMemo } from "react";

const INIT_TICKETS = [
  { id:"TKT-001", title:"Login page broken",       priority:"Critical", assignee:"Alice",  hoursLeft:1.5,  status:"Open",        sla:95  },
  { id:"TKT-002", title:"Email notifications fail", priority:"High",     assignee:"Bob",    hoursLeft:3,    status:"In Progress", sla:80  },
  { id:"TKT-003", title:"Report export timeout",   priority:"Medium",   assignee:"Carol",  hoursLeft:8,    status:"Open",        sla:60  },
  { id:"TKT-004", title:"Dashboard slow load",     priority:"Low",      assignee:"Dave",   hoursLeft:-2,   status:"Open",        sla:-10 },
  { id:"TKT-005", title:"API rate limit errors",   priority:"High",     assignee:"Eve",    hoursLeft:0.5,  status:"In Progress", sla:98  },
  { id:"TKT-006", title:"Password reset broken",   priority:"Critical", assignee:"Frank",  hoursLeft:5,    status:"Resolved",    sla:100 },
];

const PRIORITY_COLOR = { Critical:"var(--err)", High:"var(--warn)", Medium:"var(--info)", Low:"var(--ok)" };

export default function SLADashboard() {
  const [tickets, setTickets] = useState(INIT_TICKETS);
  const [filterPriority, setFilterPriority] = useState("All");
  const [filterStatus,   setFilterStatus]   = useState("All");

  const simulateTick = () => {
    setTickets(ts => ts.map(t => {
      const newHours = t.hoursLeft - 0.5;
      const newSla   = Math.round(t.sla - (t.sla > 0 ? 5 : 2));
      return { ...t, hoursLeft: newHours, sla: newSla };
    }));
  };

  const filtered = useMemo(() => tickets.filter(t => {
    if (filterPriority !== "All" && t.priority !== filterPriority) return false;
    if (filterStatus   !== "All" && t.status   !== filterStatus)   return false;
    return true;
  }), [tickets, filterPriority, filterStatus]);

  const total    = tickets.length;
  const metSla   = tickets.filter(t => t.sla >= 100).length;
  const atRisk   = tickets.filter(t => t.hoursLeft > 0 && t.hoursLeft < 2).length;
  const breached = tickets.filter(t => t.sla < 0).length;

  const kpis = [
    { label:"Total Tickets", value:total,    color:"var(--a)"    },
    { label:"Met SLA",       value:metSla,   color:"var(--ok)"   },
    { label:"At Risk",       value:atRisk,   color:"var(--warn)" },
    { label:"Breached",      value:breached, color:"var(--err)"  },
  ];

  const rowBg = (t) => {
    if (t.sla < 0)                          return "var(--err-bg,rgba(239,68,68,.08))";
    if (t.hoursLeft > 0 && t.hoursLeft < 2) return "var(--warn-bg,rgba(245,158,11,.08))";
    return "transparent";
  };

  return (
    <div className="card">
      <h2 className="card-title">📊 SLA Dashboard</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at ServiceNow, Servion.</strong> Monitor SLA compliance across open tickets with at-risk highlighting.
      </p>

      {/* KPI tiles */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"var(--s3)", marginBottom:"var(--s5)" }}>
        {kpis.map(k => (
          <div key={k.label} style={{ background:"var(--glass2)", border:`1px solid ${k.color}`,
            borderRadius:"var(--r2)", padding:"var(--s4)", textAlign:"center" }}>
            <div style={{ fontSize:"var(--xl)", fontWeight:800, color:k.color }}>{k.value}</div>
            <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginTop:"var(--s1)" }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Filters + Simulate */}
      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        <select className="select" style={{ width:"auto" }} value={filterPriority}
          onChange={e => setFilterPriority(e.target.value)}>
          {["All","Critical","High","Medium","Low"].map(p => <option key={p}>{p}</option>)}
        </select>
        <select className="select" style={{ width:"auto" }} value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}>
          {["All","Open","In Progress","Resolved"].map(s => <option key={s}>{s}</option>)}
        </select>
        <button className="btn btn-primary btn-sm" onClick={simulateTick}>⏱ Simulate Tick (−30 min)</button>
      </div>

      {/* Table */}
      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"var(--sm)" }}>
          <thead>
            <tr style={{ borderBottom:"1px solid var(--gb)" }}>
              {["ID","Title","Priority","Assignee","Due In (h)","Status","SLA %"].map(h => (
                <th key={h} style={{ padding:"var(--s2) var(--s3)", textAlign:"left",
                  color:"var(--t3)", fontWeight:600, fontSize:"var(--xs)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(t => (
              <tr key={t.id} style={{ background:rowBg(t), borderBottom:"1px solid var(--gb)" }}>
                <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t3)", fontFamily:"var(--mono)", fontSize:"var(--xs)" }}>{t.id}</td>
                <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t1)", fontWeight:500 }}>{t.title}</td>
                <td style={{ padding:"var(--s2) var(--s3)" }}>
                  <span style={{ color:PRIORITY_COLOR[t.priority], fontWeight:700, fontSize:"var(--xs)" }}>{t.priority}</span>
                </td>
                <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t2)" }}>{t.assignee}</td>
                <td style={{ padding:"var(--s2) var(--s3)", color: t.hoursLeft < 0 ? "var(--err)" : t.hoursLeft < 2 ? "var(--warn)" : "var(--t2)", fontWeight:700 }}>
                  {t.hoursLeft.toFixed(1)}h
                </td>
                <td style={{ padding:"var(--s2) var(--s3)" }}>
                  <span style={{ fontSize:"var(--xs)", padding:"2px 8px", borderRadius:"var(--pill)",
                    background:"var(--glass2)", color:"var(--t2)" }}>{t.status}</span>
                </td>
                <td style={{ padding:"var(--s2) var(--s3)", fontWeight:700,
                  color: t.sla < 0 ? "var(--err)" : t.sla < 80 ? "var(--warn)" : "var(--ok)" }}>
                  {t.sla}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
