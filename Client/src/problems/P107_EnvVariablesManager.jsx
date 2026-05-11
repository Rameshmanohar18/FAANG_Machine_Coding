/**
 * PROBLEM 107 — Environment Variables Manager
 * Asked at: Vercel, Netlify, Google
 */
import { useState, useMemo } from "react";

const ENVS = ["development","preview","production"];

const INIT_VARS = [
  { id:1, key:"DATABASE_URL",      value:"postgresql://localhost:5432/mydb", envs:["development"],                  secret:true  },
  { id:2, key:"DATABASE_URL",      value:"postgresql://prod-db:5432/mydb",   envs:["production"],                   secret:true  },
  { id:3, key:"NEXT_PUBLIC_API_URL",value:"http://localhost:3000/api",        envs:["development"],                  secret:false },
  { id:4, key:"NEXT_PUBLIC_API_URL",value:"https://api.myapp.com",            envs:["preview","production"],         secret:false },
  { id:5, key:"JWT_SECRET",        value:"dev-secret-key-123",               envs:["development"],                  secret:true  },
  { id:6, key:"JWT_SECRET",        value:"prod-super-secret-key-xyz",        envs:["preview","production"],         secret:true  },
  { id:7, key:"STRIPE_KEY",        value:"sk_test_abc123",                   envs:["development","preview"],        secret:true  },
  { id:8, key:"STRIPE_KEY",        value:"sk_live_xyz789",                   envs:["production"],                   secret:true  },
  { id:9, key:"FEATURE_FLAGS",     value:"new-dashboard,beta-api",           envs:["development","preview","production"],secret:false },
];

export default function EnvVariablesManager() {
  const [vars, setVars]         = useState(INIT_VARS);
  const [activeEnv, setActiveEnv] = useState("development");
  const [visible, setVisible]   = useState(new Set());
  const [confirmDel, setConfirmDel] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState({ key:"", value:"", envs:new Set(["development"]), secret:false });
  const [bulkInput, setBulkInput] = useState("");
  const [showBulk, setShowBulk] = useState(false);
  const [nextId, setNextId]     = useState(20);

  const envVars = useMemo(()=>vars.filter(v=>v.envs.includes(activeEnv)),[vars,activeEnv]);

  const toggleVisible = (id) => setVisible(v=>{ const n=new Set(v); n.has(id)?n.delete(id):n.add(id); return n; });

  const deleteVar = (id) => { setVars(vs=>vs.filter(v=>v.id!==id)); setConfirmDel(null); };

  const addVar = () => {
    if (!form.key.trim() || !form.value.trim()) return;
    setVars(vs=>[...vs,{ id:nextId, key:form.key.trim(), value:form.value, envs:[...form.envs], secret:form.secret }]);
    setNextId(n=>n+1); setForm({ key:"", value:"", envs:new Set(["development"]), secret:false }); setShowForm(false);
  };

  const parseBulk = () => {
    const lines = bulkInput.split("\n").filter(l=>l.includes("="));
    lines.forEach(line=>{
      const [k,...rest] = line.split("=");
      const v = rest.join("=").trim();
      if (k.trim()) {
        setVars(vs=>[...vs,{ id:nextId+Math.random(), key:k.trim(), value:v, envs:[activeEnv], secret:v.length>20 }]);
      }
    });
    setBulkInput(""); setShowBulk(false);
  };

  const exportEnv = () => {
    const lines = envVars.filter(v=>!v.secret).map(v=>`${v.key}=${v.value}`).join("\n");
    const blob = new Blob([lines],{type:"text/plain"});
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a"); a.href=url; a.download=`.env.${activeEnv}`; a.click();
    URL.revokeObjectURL(url);
  };

  const toggleFormEnv = (env) => setForm(f=>{
    const e=new Set(f.envs); e.has(env)?e.delete(env):e.add(env); return {...f,envs:e};
  });

  return (
    <div className="card">
      <h2 className="card-title">⚙️ Environment Variables Manager</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Vercel, Netlify, Google.</strong> Manage env vars per environment with secret masking and bulk import.
      </p>

      {/* Env tabs */}
      <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        {ENVS.map(env=>(
          <button key={env} className={`btn btn-sm ${activeEnv===env?"btn-primary":"btn-ghost"}`}
            onClick={()=>setActiveEnv(env)} style={{ textTransform:"capitalize" }}>
            {env} ({vars.filter(v=>v.envs.includes(env)).length})
          </button>
        ))}
        <div style={{ marginLeft:"auto", display:"flex", gap:"var(--s2)" }}>
          <button className="btn btn-ghost btn-sm" onClick={()=>setShowBulk(v=>!v)}>📋 Bulk Import</button>
          <button className="btn btn-ghost btn-sm" onClick={exportEnv}>📥 Export .env</button>
          <button className="btn btn-primary btn-sm" onClick={()=>setShowForm(v=>!v)}>
            {showForm?"✕ Cancel":"+ Add Variable"}
          </button>
        </div>
      </div>

      {showBulk && (
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
          padding:"var(--s4)", marginBottom:"var(--s4)" }}>
          <div className="label" style={{ marginBottom:"var(--s2)" }}>Paste KEY=VALUE lines</div>
          <textarea className="textarea" style={{ minHeight:100, fontFamily:"var(--mono)", fontSize:12 }}
            placeholder={"API_KEY=abc123\nDB_URL=postgresql://..."} value={bulkInput}
            onChange={e=>setBulkInput(e.target.value)} />
          <button className="btn btn-primary btn-sm" style={{ marginTop:"var(--s3)" }} onClick={parseBulk}>
            Import
          </button>
        </div>
      )}

      {showForm && (
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
          padding:"var(--s4)", marginBottom:"var(--s4)" }}>
          <div style={{ display:"flex", gap:"var(--s3)", flexWrap:"wrap", marginBottom:"var(--s3)" }}>
            <input className="input" style={{ flex:1, minWidth:140, fontFamily:"var(--mono)", fontSize:"var(--xs)" }}
              placeholder="VARIABLE_NAME" value={form.key} onChange={e=>setForm(f=>({...f,key:e.target.value.toUpperCase()}))} />
            <input className="input" style={{ flex:2, minWidth:180, fontFamily:"var(--mono)", fontSize:"var(--xs)" }}
              placeholder="value" value={form.value} onChange={e=>setForm(f=>({...f,value:e.target.value}))} />
          </div>
          <div style={{ display:"flex", gap:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
            <div style={{ display:"flex", gap:"var(--s2)" }}>
              {ENVS.map(env=>(
                <label key={env} style={{ display:"flex", alignItems:"center", gap:"var(--s1)",
                  cursor:"pointer", fontSize:"var(--xs)", color:"var(--t2)" }}>
                  <input type="checkbox" checked={form.envs.has(env)} onChange={()=>toggleFormEnv(env)} />
                  {env}
                </label>
              ))}
            </div>
            <label style={{ display:"flex", alignItems:"center", gap:"var(--s2)", cursor:"pointer",
              fontSize:"var(--xs)", color:"var(--t2)" }}>
              <input type="checkbox" checked={form.secret} onChange={e=>setForm(f=>({...f,secret:e.target.checked}))} />
              Secret (masked)
            </label>
            <button className="btn btn-primary btn-sm" onClick={addVar}>Add</button>
          </div>
        </div>
      )}

      {/* Variables table */}
      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"var(--sm)" }}>
          <thead>
            <tr style={{ borderBottom:"1px solid var(--gb)" }}>
              {["Key","Value","Environments",""].map(h=>(
                <th key={h} style={{ padding:"var(--s2) var(--s3)", textAlign:"left", color:"var(--t3)", fontSize:"var(--xs)", fontWeight:600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {envVars.map(v=>(
              <tr key={v.id} style={{ borderBottom:"1px solid var(--gb)" }}>
                <td style={{ padding:"var(--s2) var(--s3)", fontFamily:"var(--mono)", fontSize:"var(--xs)",
                  color:"var(--a2)", fontWeight:700 }}>
                  {v.secret && <span style={{ color:"var(--warn)", marginRight:"var(--s1)" }}>🔒</span>}
                  {v.key}
                </td>
                <td style={{ padding:"var(--s2) var(--s3)", fontFamily:"var(--mono)", fontSize:"var(--xs)",
                  color:"var(--t2)", maxWidth:200 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:"var(--s2)" }}>
                    <span style={{ overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", flex:1 }}>
                      {v.secret && !visible.has(v.id) ? "•".repeat(Math.min(v.value.length,20)) : v.value}
                    </span>
                    {v.secret && (
                      <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)", padding:"1px 6px", flexShrink:0 }}
                        onClick={()=>toggleVisible(v.id)}>{visible.has(v.id)?"🙈":"👁"}</button>
                    )}
                  </div>
                </td>
                <td style={{ padding:"var(--s2) var(--s3)" }}>
                  <div style={{ display:"flex", gap:"var(--s1)", flexWrap:"wrap" }}>
                    {v.envs.map(env=>(
                      <span key={env} style={{ fontSize:"var(--xs)", color:"var(--a2)", border:"1px solid var(--a)",
                        borderRadius:"var(--pill)", padding:"1px 6px" }}>{env}</span>
                    ))}
                  </div>
                </td>
                <td style={{ padding:"var(--s2) var(--s3)" }}>
                  {confirmDel===v.id ? (
                    <span style={{ display:"flex", gap:"var(--s2)" }}>
                      <button className="btn btn-sm" style={{ background:"var(--err)", color:"#fff", border:"none", fontSize:"var(--xs)" }}
                        onClick={()=>deleteVar(v.id)}>Delete</button>
                      <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }}
                        onClick={()=>setConfirmDel(null)}>Cancel</button>
                    </span>
                  ) : (
                    <button className="btn btn-ghost btn-sm" style={{ color:"var(--err)", fontSize:"var(--xs)" }}
                      onClick={()=>setConfirmDel(v.id)}>🗑</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {envVars.length === 0 && (
          <div style={{ textAlign:"center", padding:"var(--s6)", color:"var(--t3)", fontSize:"var(--sm)" }}>
            No variables for {activeEnv} environment
          </div>
        )}
      </div>
    </div>
  );
}
