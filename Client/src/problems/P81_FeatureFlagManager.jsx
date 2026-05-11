/**
 * PROBLEM 81 — Feature Flag Manager
 * Asked at: Google, LaunchDarkly, Atlassian
 */
import { useState, useMemo } from "react";

const ENVS = ["dev","staging","prod"];

const INIT_FLAGS = [
  { id:1, name:"new-dashboard",      desc:"Redesigned analytics dashboard",    tags:["ui","beta"],    dev:true,  staging:true,  prod:false, rollout:25 },
  { id:2, name:"ai-suggestions",     desc:"AI-powered code suggestions",       tags:["ai","premium"], dev:true,  staging:false, prod:false, rollout:0  },
  { id:3, name:"dark-mode",          desc:"Dark mode theme support",           tags:["ui"],           dev:true,  staging:true,  prod:true,  rollout:100},
  { id:4, name:"payment-v2",         desc:"New payment processing flow",       tags:["payments"],     dev:true,  staging:true,  prod:false, rollout:10 },
  { id:5, name:"multi-tenant",       desc:"Multi-tenant organisation support", tags:["enterprise"],   dev:false, staging:false, prod:false, rollout:0  },
  { id:6, name:"export-csv",         desc:"Export data as CSV",                tags:["data"],         dev:true,  staging:true,  prod:true,  rollout:100},
];

export default function FeatureFlagManager() {
  const [flags, setFlags]     = useState(INIT_FLAGS);
  const [search, setSearch]   = useState("");
  const [tagFilter, setTagFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]       = useState({ name:"", desc:"", tags:"" });
  const [nextId, setNextId]   = useState(10);
  const [auditLog, setAuditLog] = useState([
    { ts:"09:00:01", actor:"alice", action:"Enabled dark-mode in prod" },
    { ts:"09:15:22", actor:"bob",   action:"Set payment-v2 rollout to 10%" },
    { ts:"10:02:45", actor:"alice", action:"Created flag ai-suggestions" },
  ]);

  const allTags = ["All", ...new Set(flags.flatMap(f=>f.tags))];

  const filtered = useMemo(() => flags.filter(f => {
    const q = search.toLowerCase();
    const matchSearch = !q || f.name.includes(q) || f.desc.toLowerCase().includes(q);
    const matchTag    = tagFilter==="All" || f.tags.includes(tagFilter);
    return matchSearch && matchTag;
  }), [flags, search, tagFilter]);

  const toggleEnv = (id, env) => {
    const flag = flags.find(f=>f.id===id);
    const newVal = !flag[env];
    setFlags(fs => fs.map(f => f.id===id ? { ...f, [env]:newVal } : f));
    addAudit(`${newVal?"Enabled":"Disabled"} ${flag.name} in ${env}`);
  };

  const setRollout = (id, val) => {
    setFlags(fs => fs.map(f => f.id===id ? { ...f, rollout:Number(val) } : f));
  };

  const addAudit = (action) => {
    const ts = new Date().toLocaleTimeString();
    setAuditLog(al => [{ ts, actor:"you", action }, ...al].slice(0,20));
  };

  const addFlag = () => {
    if (!form.name.trim()) return;
    const newFlag = { id:nextId, name:form.name.trim().toLowerCase().replace(/\s+/g,"-"),
      desc:form.desc, tags:form.tags.split(",").map(t=>t.trim()).filter(Boolean),
      dev:false, staging:false, prod:false, rollout:0 };
    setFlags(fs=>[...fs,newFlag]);
    setNextId(n=>n+1); setForm({ name:"", desc:"", tags:"" }); setShowForm(false);
    addAudit(`Created flag ${newFlag.name}`);
  };

  const Toggle = ({ on, onClick }) => (
    <button onClick={onClick}
      style={{ width:36, height:20, borderRadius:"var(--pill)", border:"none", cursor:"pointer",
        background:on?"var(--ok)":"var(--glass2)", position:"relative", transition:"background .2s" }}>
      <span style={{ position:"absolute", top:2, left:on?18:2, width:16, height:16,
        borderRadius:"50%", background:"#fff", transition:"left .2s" }} />
    </button>
  );

  return (
    <div className="card">
      <h2 className="card-title">🚩 Feature Flag Manager</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, LaunchDarkly, Atlassian.</strong> Toggle feature flags per environment with targeting rules and audit log.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap" }}>
        <input className="input" style={{ flex:1 }} placeholder="Search flags..."
          value={search} onChange={e=>setSearch(e.target.value)} />
        <select className="select" style={{ width:"auto" }} value={tagFilter} onChange={e=>setTagFilter(e.target.value)}>
          {allTags.map(t=><option key={t}>{t}</option>)}
        </select>
        <button className="btn btn-primary btn-sm" onClick={()=>setShowForm(v=>!v)}>
          {showForm?"✕ Cancel":"+ New Flag"}
        </button>
      </div>

      {showForm && (
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
          padding:"var(--s4)", marginBottom:"var(--s4)", display:"flex", gap:"var(--s3)", flexWrap:"wrap" }}>
          <input className="input" style={{ flex:2, minWidth:140 }} placeholder="flag-name"
            value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
          <input className="input" style={{ flex:3, minWidth:180 }} placeholder="Description"
            value={form.desc} onChange={e=>setForm(f=>({...f,desc:e.target.value}))} />
          <input className="input" style={{ flex:2, minWidth:140 }} placeholder="Tags (comma-separated)"
            value={form.tags} onChange={e=>setForm(f=>({...f,tags:e.target.value}))} />
          <button className="btn btn-primary btn-sm" onClick={addFlag}>Create</button>
        </div>
      )}

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        {/* Flags table */}
        <div style={{ flex:2, minWidth:300, overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"var(--sm)" }}>
            <thead>
              <tr style={{ borderBottom:"1px solid var(--gb)" }}>
                <th style={{ padding:"var(--s2) var(--s3)", textAlign:"left", color:"var(--t3)", fontSize:"var(--xs)", fontWeight:600 }}>Flag</th>
                {ENVS.map(e=>(
                  <th key={e} style={{ padding:"var(--s2) var(--s3)", textAlign:"center", color:"var(--t3)", fontSize:"var(--xs)", fontWeight:600, textTransform:"uppercase" }}>{e}</th>
                ))}
                <th style={{ padding:"var(--s2) var(--s3)", textAlign:"center", color:"var(--t3)", fontSize:"var(--xs)", fontWeight:600 }}>Rollout %</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(flag => (
                <tr key={flag.id} style={{ borderBottom:"1px solid var(--gb)" }}>
                  <td style={{ padding:"var(--s3)" }}>
                    <div style={{ fontWeight:600, color:"var(--t1)", fontFamily:"var(--mono)", fontSize:"var(--xs)" }}>{flag.name}</div>
                    <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginTop:2 }}>{flag.desc}</div>
                    <div style={{ display:"flex", gap:4, marginTop:4, flexWrap:"wrap" }}>
                      {flag.tags.map(t=>(
                        <span key={t} style={{ fontSize:10, color:"var(--a2)", border:"1px solid var(--a)",
                          borderRadius:"var(--pill)", padding:"0 5px" }}>{t}</span>
                      ))}
                    </div>
                  </td>
                  {ENVS.map(env=>(
                    <td key={env} style={{ padding:"var(--s3)", textAlign:"center" }}>
                      <Toggle on={flag[env]} onClick={()=>toggleEnv(flag.id,env)} />
                    </td>
                  ))}
                  <td style={{ padding:"var(--s3)", textAlign:"center" }}>
                    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
                      <span style={{ fontSize:"var(--xs)", fontWeight:700, color:"var(--ok)" }}>{flag.rollout}%</span>
                      <input type="range" min={0} max={100} value={flag.rollout}
                        onChange={e=>setRollout(flag.id,e.target.value)}
                        style={{ width:80 }} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Audit log */}
        <div style={{ flex:1, minWidth:220 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>📋 Audit Log</div>
          <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
            padding:"var(--s3)", maxHeight:300, overflowY:"auto" }}>
            {auditLog.map((entry,i) => (
              <div key={i} style={{ padding:"var(--s2) 0", borderBottom:"1px solid var(--gb)" }}>
                <div style={{ display:"flex", gap:"var(--s2)", marginBottom:2 }}>
                  <span style={{ fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--t3)" }}>{entry.ts}</span>
                  <span style={{ fontSize:"var(--xs)", color:"var(--a2)", fontWeight:700 }}>{entry.actor}</span>
                </div>
                <div style={{ fontSize:"var(--xs)", color:"var(--t2)" }}>{entry.action}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
