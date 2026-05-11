/**
 * PROBLEM 73 — Log Viewer with Search & Highlight
 * Asked at: Palo Alto Networks, Google, HP
 */
import { useState, useEffect, useRef } from "react";

const LEVEL_COLOR = { ERROR:"var(--err)", WARN:"var(--warn)", INFO:"var(--info)", DEBUG:"var(--t3)" };

const LOG_TEMPLATES = [
  { level:"INFO",  msgs:["Server started on port 3000","Request GET /api/users 200 OK","Cache hit for key user:123","Health check passed","Connected to database"] },
  { level:"WARN",  msgs:["High memory usage: 78%","Slow query detected: 2.3s","Rate limit approaching for IP 10.0.0.1","Deprecated API endpoint called","Retry attempt 2/3"] },
  { level:"ERROR", msgs:["Unhandled exception in worker","Database connection timeout","Failed to parse JSON body","Authentication token expired","Disk write error: /var/log"] },
  { level:"DEBUG", msgs:["Entering function processOrder","Variable x = 42","Cache miss for key session:abc","SQL: SELECT * FROM users WHERE id=5","Response serialized in 12ms"] },
];

let logId = 1;
const makeLog = () => {
  const t = LOG_TEMPLATES[Math.floor(Math.random() * LOG_TEMPLATES.length)];
  const msg = t.msgs[Math.floor(Math.random() * t.msgs.length)];
  const now = new Date();
  const ts  = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}:${String(now.getSeconds()).padStart(2,"0")}.${String(now.getMilliseconds()).padStart(3,"0")}`;
  return { id: logId++, ts, level: t.level, msg };
};

const INIT_LOGS = Array.from({ length: 20 }, makeLog);

function highlight(text, term) {
  if (!term) return <span>{text}</span>;
  const idx = text.toLowerCase().indexOf(term.toLowerCase());
  if (idx === -1) return <span>{text}</span>;
  return (
    <span>
      {text.slice(0, idx)}
      <mark style={{ background:"rgba(245,158,11,.35)", color:"var(--warn)", borderRadius:2, padding:"0 1px" }}>
        {text.slice(idx, idx + term.length)}
      </mark>
      {text.slice(idx + term.length)}
    </span>
  );
}

export default function LogViewer() {
  const [logs, setLogs]       = useState(INIT_LOGS);
  const [search, setSearch]   = useState("");
  const [streaming, setStreaming] = useState(false);
  const [levels, setLevels]   = useState({ ERROR:true, WARN:true, INFO:true, DEBUG:true });
  const intervalRef           = useRef(null);
  const bottomRef             = useRef(null);

  useEffect(() => {
    if (streaming) {
      intervalRef.current = setInterval(() => {
        setLogs(ls => [...ls.slice(-500), makeLog()]);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [streaming]);

  useEffect(() => {
    if (streaming) bottomRef.current?.scrollIntoView({ behavior:"smooth" });
  }, [logs, streaming]);

  const toggleLevel = (l) => setLevels(lv => ({ ...lv, [l]: !lv[l] }));

  const visible = logs.filter(log => {
    if (!levels[log.level]) return false;
    if (search && !log.msg.toLowerCase().includes(search.toLowerCase()) &&
        !log.level.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="card">
      <h2 className="card-title">📋 Log Viewer</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Palo Alto Networks, Google, HP.</strong> Scrollable log viewer with term highlighting, streaming, and level filters.
      </p>

      {/* Controls */}
      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s3)", flexWrap:"wrap", alignItems:"center" }}>
        <input className="input" style={{ flex:1 }} placeholder="Search logs..."
          value={search} onChange={e=>setSearch(e.target.value)} />
        <button className={`btn btn-sm ${streaming?"btn-ghost":"btn-primary"}`}
          onClick={()=>setStreaming(s=>!s)}>
          {streaming ? "⏸ Pause" : "▶ Stream Logs"}
        </button>
        <button className="btn btn-ghost btn-sm" onClick={()=>setLogs([])}>🗑 Clear</button>
      </div>

      {/* Level filters */}
      <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s3)", flexWrap:"wrap" }}>
        {Object.keys(LEVEL_COLOR).map(l => (
          <label key={l} style={{ display:"flex", alignItems:"center", gap:"var(--s1)", cursor:"pointer",
            fontSize:"var(--xs)", color: levels[l] ? LEVEL_COLOR[l] : "var(--t3)" }}>
            <input type="checkbox" checked={levels[l]} onChange={()=>toggleLevel(l)} />
            {l} ({logs.filter(log=>log.level===l).length})
          </label>
        ))}
        <span style={{ marginLeft:"auto", fontSize:"var(--xs)", color:"var(--t3)" }}>
          {visible.length} / {logs.length} lines
        </span>
      </div>

      {/* Log output */}
      <div style={{ background:"#0a0c1a", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
        padding:"var(--s3)", height:400, overflowY:"auto", fontFamily:"var(--mono)", fontSize:12 }}>
        {visible.length === 0 ? (
          <div style={{ color:"var(--t3)", textAlign:"center", padding:"var(--s6)" }}>No logs to display</div>
        ) : visible.map(log => (
          <div key={log.id} style={{ display:"flex", gap:"var(--s3)", padding:"2px 0",
            borderBottom:"1px solid rgba(255,255,255,.03)" }}>
            <span style={{ color:"var(--t3)", flexShrink:0, fontSize:11 }}>{log.ts}</span>
            <span style={{ color:LEVEL_COLOR[log.level], fontWeight:700, flexShrink:0, minWidth:44 }}>{log.level}</span>
            <span style={{ color:"#c9d1d9", flex:1, wordBreak:"break-all" }}>
              {highlight(log.msg, search)}
            </span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
