/**
 * PROBLEM 86 — Security Audit Log
 * Asked at: Palo Alto Networks, Google, ServiceNow
 */
import { useState, useMemo } from "react";

const INIT_LOGS = [
  { id:1,  ts:"2026-05-08 09:01:22", user:"alice@corp.com",  action:"LOGIN",          resource:"/dashboard",       ip:"203.0.113.10", severity:"Info"     },
  { id:2,  ts:"2026-05-08 09:05:11", user:"bob@corp.com",    action:"EXPORT_DATA",    resource:"/api/users/export", ip:"198.51.100.5",  severity:"High"     },
  { id:3,  ts:"2026-05-08 09:12:44", user:"unknown",         action:"FAILED_LOGIN",   resource:"/auth/login",      ip:"192.0.2.99",    severity:"Critical" },
  { id:4,  ts:"2026-05-08 09:15:03", user:"carol@corp.com",  action:"DELETE_RECORD",  resource:"/api/records/42",  ip:"203.0.113.15",  severity:"High"     },
  { id:5,  ts:"2026-05-08 09:18:30", user:"unknown",         action:"FAILED_LOGIN",   resource:"/auth/login",      ip:"192.0.2.99",    severity:"Critical" },
  { id:6,  ts:"2026-05-08 09:22:15", user:"dave@corp.com",   action:"CONFIG_CHANGE",  resource:"/admin/settings",  ip:"10.0.0.5",      severity:"Medium"   },
  { id:7,  ts:"2026-05-08 09:30:00", user:"alice@corp.com",  action:"PERMISSION_GRANT",resource:"/admin/roles",    ip:"203.0.113.10",  severity:"High"     },
  { id:8,  ts:"2026-05-08 09:45:12", user:"system",          action:"BACKUP_COMPLETE",resource:"/backup/db",       ip:"10.0.0.1",      severity:"Info"     },
  { id:9,  ts:"2026-05-08 10:01:55", user:"unknown",         action:"BRUTE_FORCE",    resource:"/auth/login",      ip:"192.0.2.99",    severity:"Critical" },
  { id:10, ts:"2026-05-08 10:15:22", user:"eve@corp.com",    action:"DATA_ACCESS",    resource:"/api/pii/users",   ip:"198.51.100.20", severity:"Medium"   },
  { id:11, ts:"2026-05-08 10:30:44", user:"frank@corp.com",  action:"LOGOUT",         resource:"/auth/logout",     ip:"203.0.113.22",  severity:"Info"     },
  { id:12, ts:"2026-05-08 10:45:01", user:"alice@corp.com",  action:"ROLE_CHANGE",    resource:"/admin/users/5",   ip:"203.0.113.10",  severity:"High"     },
  { id:13, ts:"2026-05-08 11:00:33", user:"system",          action:"CERT_EXPIRY",    resource:"/ssl/prod.crt",    ip:"10.0.0.1",      severity:"High"     },
  { id:14, ts:"2026-05-08 11:15:00", user:"bob@corp.com",    action:"API_KEY_CREATE", resource:"/api/keys",        ip:"198.51.100.5",  severity:"Medium"   },
  { id:15, ts:"2026-05-08 11:30:22", user:"unknown",         action:"SQL_INJECTION",  resource:"/api/search",      ip:"192.0.2.200",   severity:"Critical" },
  { id:16, ts:"2026-05-08 11:45:10", user:"carol@corp.com",  action:"FILE_DOWNLOAD",  resource:"/files/report.pdf",ip:"203.0.113.15",  severity:"Low"      },
  { id:17, ts:"2026-05-08 12:00:00", user:"system",          action:"HEALTH_CHECK",   resource:"/health",          ip:"10.0.0.1",      severity:"Info"     },
  { id:18, ts:"2026-05-08 12:15:44", user:"dave@corp.com",   action:"PASSWORD_RESET", resource:"/auth/reset",      ip:"10.0.0.5",      severity:"Medium"   },
  { id:19, ts:"2026-05-08 12:30:11", user:"unknown",         action:"XSS_ATTEMPT",    resource:"/api/comments",    ip:"192.0.2.201",   severity:"Critical" },
  { id:20, ts:"2026-05-08 12:45:00", user:"alice@corp.com",  action:"REPORT_GENERATE",resource:"/reports/q2",      ip:"203.0.113.10",  severity:"Info"     },
];

const SEVERITY_COLOR = { Critical:"var(--err)", High:"var(--warn)", Medium:"var(--info)", Low:"var(--ok)", Info:"var(--t3)" };
const SEVERITIES = ["All","Critical","High","Medium","Low","Info"];
const PAGE_SIZE = 10;

export default function SecurityAuditLog() {
  const [search, setSearch]     = useState("");
  const [severity, setSeverity] = useState("All");
  const [page, setPage]         = useState(1);

  const filtered = useMemo(() => INIT_LOGS.filter(l => {
    const q = search.toLowerCase();
    const matchSearch = !q || l.user.toLowerCase().includes(q) || l.resource.toLowerCase().includes(q) || l.action.toLowerCase().includes(q);
    const matchSev    = severity==="All" || l.severity===severity;
    return matchSearch && matchSev;
  }), [search, severity]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated  = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  const exportCSV = () => {
    const rows = [["Timestamp","User","Action","Resource","IP","Severity"],
      ...filtered.map(l=>[l.ts,l.user,l.action,l.resource,l.ip,l.severity])];
    const csv  = rows.map(r=>r.join(",")).join("\n");
    const blob = new Blob([csv],{type:"text/csv"});
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a"); a.href=url; a.download="audit_log.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="card">
      <h2 className="card-title">🔐 Security Audit Log</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Palo Alto Networks, Google, ServiceNow.</strong> Immutable audit log viewer with severity filtering, search, and export.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        <input className="input" style={{ flex:1 }} placeholder="Search by user, action, or resource..."
          value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}} />
        <select className="select" style={{ width:"auto" }} value={severity}
          onChange={e=>{setSeverity(e.target.value);setPage(1);}}>
          {SEVERITIES.map(s=><option key={s}>{s}</option>)}
        </select>
        <button className="btn btn-ghost btn-sm" onClick={exportCSV}>📥 Export CSV</button>
      </div>

      <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s3)" }}>
        {filtered.length} records · Page {page} of {totalPages}
      </div>

      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"var(--sm)" }}>
          <thead>
            <tr style={{ borderBottom:"1px solid var(--gb)" }}>
              {["Timestamp","User","Action","Resource","IP","Severity"].map(h=>(
                <th key={h} style={{ padding:"var(--s2) var(--s3)", textAlign:"left", color:"var(--t3)", fontSize:"var(--xs)", fontWeight:600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginated.map(l => (
              <tr key={l.id} style={{ borderBottom:"1px solid var(--gb)",
                background: l.severity==="Critical"?"rgba(239,68,68,.06)":"transparent" }}>
                <td style={{ padding:"var(--s2) var(--s3)", fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--t3)", whiteSpace:"nowrap" }}>{l.ts}</td>
                <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t2)", fontSize:"var(--xs)" }}>{l.user}</td>
                <td style={{ padding:"var(--s2) var(--s3)", fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--a2)", fontWeight:600 }}>{l.action}</td>
                <td style={{ padding:"var(--s2) var(--s3)", fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--t2)",
                  maxWidth:160, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{l.resource}</td>
                <td style={{ padding:"var(--s2) var(--s3)", fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--t3)" }}>{l.ip}</td>
                <td style={{ padding:"var(--s2) var(--s3)" }}>
                  <span style={{ fontSize:"var(--xs)", fontWeight:700, color:SEVERITY_COLOR[l.severity],
                    border:`1px solid ${SEVERITY_COLOR[l.severity]}`, borderRadius:"var(--pill)", padding:"1px 7px" }}>
                    {l.severity}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{ display:"flex", gap:"var(--s2)", marginTop:"var(--s4)", justifyContent:"center" }}>
        <button className="btn btn-ghost btn-sm" onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}>← Prev</button>
        {Array.from({length:totalPages},(_,i)=>i+1).map(p=>(
          <button key={p} className={`btn btn-sm ${page===p?"btn-primary":"btn-ghost"}`}
            onClick={()=>setPage(p)}>{p}</button>
        ))}
        <button className="btn btn-ghost btn-sm" onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages}>Next →</button>
      </div>
    </div>
  );
}
