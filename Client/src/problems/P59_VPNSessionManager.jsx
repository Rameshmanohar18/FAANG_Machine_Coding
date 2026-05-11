/**
 * PROBLEM 59 — VPN Session Manager
 * Asked at: Palo Alto Networks, HP
 */
import { useState, useEffect, useRef } from "react";

const INIT_SESSIONS = [
  { id:1, user:"alice@corp.com",  ip:"203.0.113.10", location:"New York, US",    connectedAt: Date.now()-9*3600000, bytesIn:1024*1024*120, bytesOut:1024*1024*45  },
  { id:2, user:"bob@corp.com",    ip:"198.51.100.5",  location:"London, UK",      connectedAt: Date.now()-2*3600000, bytesIn:1024*1024*30,  bytesOut:1024*1024*12  },
  { id:3, user:"carol@corp.com",  ip:"192.0.2.88",    location:"Singapore, SG",   connectedAt: Date.now()-0.5*3600000, bytesIn:1024*512,    bytesOut:1024*256      },
  { id:4, user:"dave@corp.com",   ip:"203.0.113.77",  location:"Mumbai, IN",      connectedAt: Date.now()-5*3600000, bytesIn:1024*1024*80,  bytesOut:1024*1024*20  },
  { id:5, user:"eve@corp.com",    ip:"198.51.100.99", location:"Toronto, CA",     connectedAt: Date.now()-1*3600000, bytesIn:1024*1024*15,  bytesOut:1024*1024*5   },
];

const fmt = (bytes) => bytes >= 1024*1024 ? `${(bytes/1024/1024).toFixed(1)} MB` : `${(bytes/1024).toFixed(0)} KB`;
const fmtDur = (ms) => {
  const h = Math.floor(ms/3600000); const m = Math.floor((ms%3600000)/60000); const s = Math.floor((ms%60000)/1000);
  return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
};

export default function VPNSessionManager() {
  const [sessions, setSessions] = useState(INIT_SESSIONS);
  const [now, setNow]           = useState(Date.now());
  const [toast, setToast]       = useState(null);
  const [sortKey, setSortKey]   = useState("user");
  const [sortAsc, setSortAsc]   = useState(true);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const terminate = (id, user) => {
    setSessions(ss => ss.filter(s => s.id !== id));
    setToast(`Session terminated: ${user}`);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSort = (key) => {
    if (sortKey===key) setSortAsc(a=>!a); else { setSortKey(key); setSortAsc(true); }
  };

  const sorted = [...sessions].sort((a,b) => {
    const va = a[sortKey]; const vb = b[sortKey];
    if (typeof va === "number") return sortAsc ? va-vb : vb-va;
    return sortAsc ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va));
  });

  const totalData = sessions.reduce((s,x)=>s+x.bytesIn+x.bytesOut,0);

  const SortIcon = ({k}) => <span style={{ color:"var(--t3)", fontSize:9, marginLeft:2 }}>
    {sortKey===k?(sortAsc?"▲":"▼"):"⇅"}
  </span>;

  return (
    <div className="card">
      <h2 className="card-title">🔒 VPN Session Manager</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Palo Alto Networks, HP.</strong> Monitor and terminate active VPN sessions with live duration timers.
      </p>

      {toast && (
        <div style={{ background:"var(--ok-bg,rgba(34,197,94,.1))", border:"1px solid var(--ok)",
          borderRadius:"var(--r2)", padding:"var(--s3)", marginBottom:"var(--s4)", color:"var(--ok)", fontWeight:600 }}>
          ✅ {toast}
        </div>
      )}

      {/* Summary bar */}
      <div style={{ display:"flex", gap:"var(--s4)", marginBottom:"var(--s5)", flexWrap:"wrap" }}>
        {[["Active Sessions",sessions.length,"var(--a)"],["Total Data",fmt(totalData),"var(--ok)"],["Peak Concurrent","5","var(--info)"]].map(([l,v,c])=>(
          <div key={l} style={{ background:"var(--glass2)", border:`1px solid ${c}`, borderRadius:"var(--r2)",
            padding:"var(--s3) var(--s4)", flex:1, minWidth:120, textAlign:"center" }}>
            <div style={{ fontSize:"var(--lg)", fontWeight:800, color:c }}>{v}</div>
            <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{l}</div>
          </div>
        ))}
      </div>

      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"var(--sm)" }}>
          <thead>
            <tr style={{ borderBottom:"1px solid var(--gb)" }}>
              {[["user","User"],["ip","IP Address"],["location","Location"],["connectedAt","Duration"],["bytesIn","Bytes In"],["bytesOut","Bytes Out"]].map(([k,h])=>(
                <th key={k} onClick={()=>handleSort(k)}
                  style={{ padding:"var(--s2) var(--s3)", textAlign:"left", cursor:"pointer",
                    color:"var(--t3)", fontWeight:600, fontSize:"var(--xs)", userSelect:"none" }}>
                  {h}<SortIcon k={k} />
                </th>
              ))}
              <th style={{ padding:"var(--s2) var(--s3)", color:"var(--t3)", fontSize:"var(--xs)" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map(s => {
              const dur = now - s.connectedAt;
              const over8h = dur > 8*3600000;
              return (
                <tr key={s.id} style={{ borderBottom:"1px solid var(--gb)" }}>
                  <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t1)", fontWeight:500 }}>{s.user}</td>
                  <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t2)", fontFamily:"var(--mono)", fontSize:"var(--xs)" }}>{s.ip}</td>
                  <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t2)", fontSize:"var(--xs)" }}>{s.location}</td>
                  <td style={{ padding:"var(--s2) var(--s3)" }}>
                    <span style={{ fontFamily:"var(--mono)", fontSize:"var(--xs)", color: over8h?"var(--warn)":"var(--t2)" }}>
                      {fmtDur(dur)}
                    </span>
                    {over8h && <span style={{ marginLeft:"var(--s2)", fontSize:"var(--xs)", color:"var(--warn)",
                      border:"1px solid var(--warn)", borderRadius:"var(--pill)", padding:"1px 6px" }}>Long</span>}
                  </td>
                  <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t2)", fontSize:"var(--xs)" }}>{fmt(s.bytesIn)}</td>
                  <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t2)", fontSize:"var(--xs)" }}>{fmt(s.bytesOut)}</td>
                  <td style={{ padding:"var(--s2) var(--s3)" }}>
                    <button className="btn btn-sm" style={{ background:"var(--err)", color:"#fff", border:"none", fontSize:"var(--xs)" }}
                      onClick={()=>terminate(s.id, s.user)}>Terminate</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
