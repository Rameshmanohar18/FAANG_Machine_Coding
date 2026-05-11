/**
 * PROBLEM 89 — API Key Manager
 * Asked at: Google, Palo Alto Networks, Atlassian
 */
import { useState } from "react";

const SCOPES_ALL = ["read","write","admin","webhooks","analytics"];

const INIT_KEYS = [
  { id:1, name:"Production App",   prefix:"pk_live_a1b2", scopes:["read","write"],         created:"2026-01-15", lastUsed:"2026-05-08", usage:1842, status:"active"  },
  { id:2, name:"Analytics Service",prefix:"pk_live_c3d4", scopes:["read","analytics"],     created:"2026-02-20", lastUsed:"2026-05-07", usage:567,  status:"active"  },
  { id:3, name:"Webhook Handler",  prefix:"pk_live_e5f6", scopes:["webhooks"],             created:"2026-03-10", lastUsed:"2026-04-30", usage:234,  status:"rotated" },
  { id:4, name:"Dev Testing",      prefix:"pk_test_g7h8", scopes:["read","write","admin"], created:"2026-04-01", lastUsed:"2026-05-06", usage:89,   status:"active"  },
];

const genKey = () => "pk_live_" + Array.from({length:32},()=>"abcdefghijklmnopqrstuvwxyz0123456789"[Math.floor(Math.random()*36)]).join("");

export default function APIKeyManager() {
  const [keys, setKeys]         = useState(INIT_KEYS);
  const [showNew, setShowNew]   = useState(false);
  const [newKey, setNewKey]     = useState(null); // shown once after creation
  const [form, setForm]         = useState({ name:"", scopes:new Set(["read"]) });
  const [confirmRevoke, setConfirmRevoke] = useState(null);
  const [nextId, setNextId]     = useState(10);

  const toggleScope = (s) => setForm(f => {
    const sc = new Set(f.scopes);
    sc.has(s) ? sc.delete(s) : sc.add(s);
    return { ...f, scopes:sc };
  });

  const createKey = () => {
    if (!form.name.trim()) return;
    const full = genKey();
    const prefix = full.slice(0,12);
    const k = { id:nextId, name:form.name, prefix, scopes:[...form.scopes],
      created:new Date().toISOString().slice(0,10), lastUsed:"Never", usage:0, status:"active" };
    setKeys(ks=>[...ks,k]);
    setNextId(n=>n+1);
    setNewKey(full);
    setForm({ name:"", scopes:new Set(["read"]) });
    setShowNew(false);
  };

  const rotateKey = (id) => {
    const full = genKey();
    setKeys(ks=>ks.map(k=>k.id===id?{ ...k, prefix:full.slice(0,12), status:"active", lastUsed:"Never", usage:0 }:k));
    setNewKey(full);
  };

  const revokeKey = (id) => {
    setKeys(ks=>ks.map(k=>k.id===id?{ ...k, status:"revoked" }:k));
    setConfirmRevoke(null);
  };

  const STATUS_COLOR = { active:"var(--ok)", rotated:"var(--warn)", revoked:"var(--err)" };

  return (
    <div className="card">
      <h2 className="card-title">🔑 API Key Manager</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Palo Alto Networks, Atlassian.</strong> Create, rotate, and revoke API keys with usage stats and scope assignment.
      </p>

      {newKey && (
        <div style={{ background:"rgba(34,197,94,.1)", border:"1px solid var(--ok)", borderRadius:"var(--r2)",
          padding:"var(--s4)", marginBottom:"var(--s4)" }}>
          <div style={{ fontWeight:700, color:"var(--ok)", marginBottom:"var(--s2)" }}>
            ✅ Key created — copy it now, it won't be shown again!
          </div>
          <div style={{ display:"flex", gap:"var(--s3)", alignItems:"center" }}>
            <code style={{ flex:1, background:"var(--glass)", padding:"var(--s2) var(--s3)",
              borderRadius:"var(--r1)", fontSize:"var(--xs)", color:"var(--ok)", wordBreak:"break-all" }}>
              {newKey}
            </code>
            <button className="btn btn-ghost btn-sm" onClick={()=>{navigator.clipboard?.writeText(newKey).catch(()=>{});setNewKey(null);}}>
              Copy & Close
            </button>
          </div>
        </div>
      )}

      <div style={{ marginBottom:"var(--s4)" }}>
        <button className="btn btn-primary btn-sm" onClick={()=>setShowNew(v=>!v)}>
          {showNew?"✕ Cancel":"+ Create API Key"}
        </button>
      </div>

      {showNew && (
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
          padding:"var(--s4)", marginBottom:"var(--s4)" }}>
          <div className="form-row" style={{ marginBottom:"var(--s3)" }}>
            <label className="label">Key Name</label>
            <input className="input" placeholder="e.g. Production App"
              value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
          </div>
          <div className="label" style={{ marginBottom:"var(--s2)" }}>Scopes</div>
          <div style={{ display:"flex", gap:"var(--s2)", flexWrap:"wrap", marginBottom:"var(--s4)" }}>
            {SCOPES_ALL.map(s=>(
              <button key={s} onClick={()=>toggleScope(s)}
                style={{ padding:"var(--s1) var(--s3)", borderRadius:"var(--pill)", cursor:"pointer",
                  border:`1px solid ${form.scopes.has(s)?"var(--ok)":"var(--gb)"}`,
                  background:form.scopes.has(s)?"rgba(34,197,94,.12)":"transparent",
                  color:form.scopes.has(s)?"var(--ok)":"var(--t3)",
                  fontSize:"var(--xs)", fontFamily:"var(--mono)" }}>
                {form.scopes.has(s)?"✓ ":""}{s}
              </button>
            ))}
          </div>
          <button className="btn btn-primary btn-sm" onClick={createKey} disabled={!form.name.trim()}>
            Generate Key
          </button>
        </div>
      )}

      <div style={{ display:"flex", flexDirection:"column", gap:"var(--s3)" }}>
        {keys.map(k=>(
          <div key={k.id} style={{ background:"var(--glass2)", border:`1px solid ${k.status==="revoked"?"var(--err)":"var(--gb)"}`,
            borderRadius:"var(--r2)", padding:"var(--s4)", opacity:k.status==="revoked"?0.6:1 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"var(--s3)" }}>
              <div>
                <div style={{ fontWeight:700, color:"var(--t1)", marginBottom:"var(--s1)" }}>{k.name}</div>
                <code style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{k.prefix}••••••••••••••••••••</code>
              </div>
              <div style={{ display:"flex", gap:"var(--s2)", alignItems:"center" }}>
                <span style={{ fontSize:"var(--xs)", fontWeight:700, color:STATUS_COLOR[k.status],
                  border:`1px solid ${STATUS_COLOR[k.status]}`, borderRadius:"var(--pill)", padding:"1px 8px",
                  textTransform:"capitalize" }}>{k.status}</span>
                <span style={{ background:"var(--a)", color:"#fff", borderRadius:"var(--pill)",
                  fontSize:"var(--xs)", fontWeight:700, padding:"1px 8px" }}>
                  {k.usage.toLocaleString()} calls
                </span>
              </div>
            </div>
            <div style={{ display:"flex", gap:"var(--s2)", flexWrap:"wrap", marginBottom:"var(--s3)" }}>
              {k.scopes.map(s=>(
                <span key={s} style={{ fontSize:"var(--xs)", color:"var(--a2)", border:"1px solid var(--a)",
                  borderRadius:"var(--pill)", padding:"1px 7px", fontFamily:"var(--mono)" }}>{s}</span>
              ))}
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
                Created {k.created} · Last used {k.lastUsed}
              </div>
              {k.status !== "revoked" && (
                <div style={{ display:"flex", gap:"var(--s2)" }}>
                  <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }}
                    onClick={()=>rotateKey(k.id)}>🔄 Rotate</button>
                  {confirmRevoke===k.id ? (
                    <>
                      <button className="btn btn-sm" style={{ background:"var(--err)", color:"#fff", border:"none", fontSize:"var(--xs)" }}
                        onClick={()=>revokeKey(k.id)}>Confirm Revoke</button>
                      <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }}
                        onClick={()=>setConfirmRevoke(null)}>Cancel</button>
                    </>
                  ) : (
                    <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)", color:"var(--err)" }}
                      onClick={()=>setConfirmRevoke(k.id)}>Revoke</button>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
