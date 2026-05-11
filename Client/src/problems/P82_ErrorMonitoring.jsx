/**
 * PROBLEM 82 — Error Monitoring Dashboard
 * Asked at: Google, Sentry, Palo Alto Networks
 */
import { useState, useEffect, useRef } from "react";

const INIT_ERRORS = [
  { id:1, message:"TypeError: Cannot read property 'id' of undefined", level:"Error",   count:142, firstSeen:"2h ago", lastSeen:"2m ago", users:23, status:"open",     stack:"at UserProfile.render (UserProfile.jsx:45)\n  at processChild (react-dom.js:3990)" },
  { id:2, message:"ChunkLoadError: Loading chunk 12 failed",           level:"Error",   count:89,  firstSeen:"5h ago", lastSeen:"8m ago", users:67, status:"open",     stack:"at HTMLScriptElement.onScriptComplete (webpack.js:1)\n  at HTMLScriptElement.dispatch" },
  { id:3, message:"Warning: Each child in a list should have a unique key", level:"Warning", count:34, firstSeen:"1d ago", lastSeen:"1h ago", users:0, status:"ignored", stack:"at List (List.jsx:12)\n  at App" },
  { id:4, message:"NetworkError: Failed to fetch /api/users",          level:"Error",   count:56,  firstSeen:"3h ago", lastSeen:"5m ago", users:12, status:"resolved", stack:"at fetch (native)\n  at UserService.getUsers (api.js:23)" },
  { id:5, message:"RangeError: Maximum call stack size exceeded",      level:"Error",   count:7,   firstSeen:"30m ago",lastSeen:"28m ago",users:3,  status:"open",     stack:"at recursiveFunction (utils.js:89)\n  at recursiveFunction (utils.js:89)" },
];

const LEVEL_COLOR = { Error:"var(--err)", Warning:"var(--warn)", Info:"var(--info)" };
const STATUS_COLOR = { open:"var(--err)", resolved:"var(--ok)", ignored:"var(--t3)" };

let errorIdCounter = 10;
const ERROR_TEMPLATES = [
  { message:"UnhandledPromiseRejection: Promise rejected with reason", level:"Error" },
  { message:"Warning: componentWillMount is deprecated",               level:"Warning" },
  { message:"SyntaxError: Unexpected token in JSON",                   level:"Error" },
  { message:"Info: Cache invalidated for key user:session",            level:"Info" },
];

export default function ErrorMonitoring() {
  const [errors, setErrors]     = useState(INIT_ERRORS);
  const [selected, setSelected] = useState(null);
  const [levelFilter, setLevelFilter] = useState("All");
  const [streaming, setStreaming] = useState(false);
  const intervalRef             = useRef(null);

  useEffect(() => {
    if (streaming) {
      intervalRef.current = setInterval(() => {
        const tmpl = ERROR_TEMPLATES[Math.floor(Math.random()*ERROR_TEMPLATES.length)];
        setErrors(es => {
          const existing = es.find(e=>e.message===tmpl.message);
          if (existing) return es.map(e=>e.message===tmpl.message ? { ...e, count:e.count+1, lastSeen:"just now" } : e);
          return [...es, { id:errorIdCounter++, ...tmpl, count:1, firstSeen:"just now", lastSeen:"just now",
            users:Math.floor(Math.random()*10), status:"open", stack:"at anonymous (app.js:1)" }];
        });
      }, 5000);
    } else clearInterval(intervalRef.current);
    return () => clearInterval(intervalRef.current);
  }, [streaming]);

  const updateStatus = (id, status) => {
    setErrors(es => es.map(e => e.id===id ? { ...e, status } : e));
    if (selected?.id===id) setSelected(s=>({ ...s, status }));
  };

  const filtered = levelFilter==="All" ? errors : errors.filter(e=>e.level===levelFilter);

  // Group by message
  const grouped = filtered.reduce((acc, e) => {
    const key = e.message;
    if (!acc[key]) acc[key] = { ...e };
    else acc[key] = { ...acc[key], count: acc[key].count + e.count };
    return acc;
  }, {});
  const groupedList = Object.values(grouped);

  return (
    <div className="card">
      <h2 className="card-title">🚨 Error Monitoring Dashboard</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Sentry, Palo Alto Networks.</strong> Live error stream with grouping, severity, and resolution workflow.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        {["All","Error","Warning","Info"].map(l=>(
          <button key={l} className={`btn btn-sm ${levelFilter===l?"btn-primary":"btn-ghost"}`}
            onClick={()=>setLevelFilter(l)}>{l}</button>
        ))}
        <button className={`btn btn-sm ${streaming?"btn-ghost":"btn-primary"}`} style={{ marginLeft:"auto" }}
          onClick={()=>setStreaming(s=>!s)}>
          {streaming ? "⏸ Pause" : "▶ Live Stream"}
        </button>
        {streaming && <span className="spinner" style={{ width:12,height:12,borderWidth:1.5 }} />}
      </div>

      <div style={{ display:"flex", gap:"var(--s4)", flexWrap:"wrap" }}>
        {/* Error list */}
        <div style={{ flex:2, minWidth:300 }}>
          {groupedList.map(err => (
            <div key={err.id} onClick={()=>setSelected(err)}
              style={{ background:"var(--glass2)", border:`1px solid ${selected?.id===err.id?"var(--a)":"var(--gb)"}`,
                borderRadius:"var(--r2)", padding:"var(--s4)", marginBottom:"var(--s3)", cursor:"pointer",
                opacity: err.status==="ignored"?0.5:1 }}>
              <div style={{ display:"flex", gap:"var(--s3)", alignItems:"flex-start", marginBottom:"var(--s2)" }}>
                <span style={{ fontSize:"var(--xs)", fontWeight:700, color:LEVEL_COLOR[err.level],
                  border:`1px solid ${LEVEL_COLOR[err.level]}`, borderRadius:"var(--pill)",
                  padding:"1px 7px", flexShrink:0 }}>{err.level}</span>
                <span style={{ fontSize:"var(--xs)", fontWeight:700, color:STATUS_COLOR[err.status],
                  border:`1px solid ${STATUS_COLOR[err.status]}`, borderRadius:"var(--pill)",
                  padding:"1px 7px", flexShrink:0 }}>{err.status}</span>
                <span style={{ marginLeft:"auto", background:"var(--err)", color:"#fff", borderRadius:"var(--pill)",
                  fontSize:"var(--xs)", fontWeight:800, padding:"1px 8px", flexShrink:0 }}>×{err.count}</span>
              </div>
              <div style={{ fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--t1)",
                marginBottom:"var(--s2)", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                {err.message}
              </div>
              <div style={{ display:"flex", gap:"var(--s4)", fontSize:"var(--xs)", color:"var(--t3)" }}>
                <span>First: {err.firstSeen}</span>
                <span>Last: {err.lastSeen}</span>
                <span>👤 {err.users} users</span>
              </div>
              {err.status==="open" && (
                <div style={{ display:"flex", gap:"var(--s2)", marginTop:"var(--s3)" }}>
                  <button className="btn btn-sm" style={{ background:"var(--ok)", color:"#fff", border:"none", fontSize:"var(--xs)" }}
                    onClick={e=>{e.stopPropagation();updateStatus(err.id,"resolved");}}>✓ Resolve</button>
                  <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }}
                    onClick={e=>{e.stopPropagation();updateStatus(err.id,"ignored");}}>Ignore</button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Stack trace panel */}
        {selected && (
          <div style={{ flex:1, minWidth:240 }}>
            <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
              padding:"var(--s4)", position:"sticky", top:0 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s3)" }}>
                <div className="label">Stack Trace</div>
                <button className="btn btn-ghost btn-sm" onClick={()=>setSelected(null)}>✕</button>
              </div>
              <div style={{ fontFamily:"var(--mono)", fontSize:11, color:"var(--t2)", background:"#0a0c1a",
                padding:"var(--s3)", borderRadius:"var(--r1)", whiteSpace:"pre-wrap", marginBottom:"var(--s3)" }}>
                {selected.stack}
              </div>
              <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s3)" }}>
                <div>Count: <strong style={{ color:"var(--err)" }}>{selected.count}</strong></div>
                <div>Users affected: <strong style={{ color:"var(--warn)" }}>{selected.users}</strong></div>
                <div>Status: <strong style={{ color:STATUS_COLOR[selected.status] }}>{selected.status}</strong></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
