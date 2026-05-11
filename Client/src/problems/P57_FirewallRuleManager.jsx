/**
 * PROBLEM 57 — Firewall Rule Manager
 * Asked at: Palo Alto Networks
 */
import { useState } from "react";

const INIT_RULES = [
  { id:1, name:"Allow HTTP",      src:"Any",         dst:"10.0.0.0/8",  port:"80/TCP",  action:"Allow", enabled:true  },
  { id:2, name:"Allow HTTPS",     src:"Any",         dst:"10.0.0.0/8",  port:"443/TCP", action:"Allow", enabled:true  },
  { id:3, name:"Block Telnet",    src:"Any",         dst:"Any",         port:"23/TCP",  action:"Deny",  enabled:true  },
  { id:4, name:"Allow SSH Admin", src:"192.168.1.0", dst:"10.0.0.1",    port:"22/TCP",  action:"Allow", enabled:true  },
  { id:5, name:"Block FTP",       src:"Any",         dst:"Any",         port:"21/TCP",  action:"Deny",  enabled:false },
  { id:6, name:"Allow DNS",       src:"Any",         dst:"8.8.8.8",     port:"53/UDP",  action:"Allow", enabled:true  },
];

const EMPTY_FORM = { name:"", src:"", dst:"", port:"", action:"Allow" };

export default function FirewallRuleManager() {
  const [rules, setRules]     = useState(INIT_RULES);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]       = useState(EMPTY_FORM);
  const [nextId, setNextId]   = useState(10);

  const moveUp   = (i) => { if(i===0) return; const r=[...rules]; [r[i-1],r[i]]=[r[i],r[i-1]]; setRules(r); };
  const moveDown = (i) => { if(i===rules.length-1) return; const r=[...rules]; [r[i],r[i+1]]=[r[i+1],r[i]]; setRules(r); };
  const toggle   = (id) => setRules(rs => rs.map(r => r.id===id ? { ...r, enabled:!r.enabled } : r));

  const addRule = () => {
    if (!form.name.trim()) return;
    setRules(rs => [...rs, { id:nextId, ...form, enabled:true }]);
    setNextId(n=>n+1); setForm(EMPTY_FORM); setShowForm(false);
  };

  const enabled  = rules.filter(r=>r.enabled).length;
  const disabled = rules.length - enabled;

  return (
    <div className="card">
      <h2 className="card-title">🔥 Firewall Rule Manager</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Palo Alto Networks.</strong> Create, reorder, and toggle firewall rules in a visual policy table.
      </p>

      <div style={{ display:"flex", gap:"var(--s4)", marginBottom:"var(--s4)", alignItems:"center", flexWrap:"wrap" }}>
        <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
          {rules.length} rules · <span style={{ color:"var(--ok)" }}>{enabled} enabled</span> · <span style={{ color:"var(--err)" }}>{disabled} disabled</span>
        </span>
        <button className="btn btn-primary btn-sm" style={{ marginLeft:"auto" }} onClick={() => setShowForm(v=>!v)}>
          {showForm ? "✕ Cancel" : "+ Add Rule"}
        </button>
      </div>

      {showForm && (
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
          padding:"var(--s4)", marginBottom:"var(--s4)", display:"flex", gap:"var(--s3)", flexWrap:"wrap" }}>
          {[["name","Rule Name",2],["src","Source",1],["dst","Destination",1],["port","Port/Protocol",1]].map(([k,ph,flex]) => (
            <input key={k} className="input" style={{ flex, minWidth:100 }} placeholder={ph}
              value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} />
          ))}
          <select className="select" style={{ flex:1, minWidth:100 }} value={form.action}
            onChange={e=>setForm(f=>({...f,action:e.target.value}))}>
            <option>Allow</option><option>Deny</option>
          </select>
          <button className="btn btn-primary btn-sm" onClick={addRule}>Add</button>
        </div>
      )}

      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"var(--sm)" }}>
          <thead>
            <tr style={{ borderBottom:"1px solid var(--gb)" }}>
              {["#","Name","Source","Destination","Port/Protocol","Action","Enabled","Reorder"].map(h=>(
                <th key={h} style={{ padding:"var(--s2) var(--s3)", textAlign:"left",
                  color:"var(--t3)", fontWeight:600, fontSize:"var(--xs)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rules.map((r,i) => (
              <tr key={r.id} style={{ borderBottom:"1px solid var(--gb)",
                opacity: r.enabled ? 1 : 0.4, transition:"opacity .2s" }}>
                <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t3)", fontFamily:"var(--mono)", fontSize:"var(--xs)" }}>{i+1}</td>
                <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t1)", fontWeight:500 }}>{r.name}</td>
                <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t2)", fontFamily:"var(--mono)", fontSize:"var(--xs)" }}>{r.src}</td>
                <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t2)", fontFamily:"var(--mono)", fontSize:"var(--xs)" }}>{r.dst}</td>
                <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t2)", fontFamily:"var(--mono)", fontSize:"var(--xs)" }}>{r.port}</td>
                <td style={{ padding:"var(--s2) var(--s3)" }}>
                  <span style={{ fontWeight:700, fontSize:"var(--xs)",
                    color: r.action==="Allow"?"var(--ok)":"var(--err)",
                    border:`1px solid ${r.action==="Allow"?"var(--ok)":"var(--err)"}`,
                    borderRadius:"var(--pill)", padding:"1px 8px" }}>{r.action}</span>
                </td>
                <td style={{ padding:"var(--s2) var(--s3)" }}>
                  <button onClick={()=>toggle(r.id)}
                    style={{ width:40, height:22, borderRadius:"var(--pill)", border:"none", cursor:"pointer",
                      background: r.enabled?"var(--ok)":"var(--glass2)",
                      transition:"background .2s", position:"relative" }}>
                    <span style={{ position:"absolute", top:3, left:r.enabled?20:3, width:16, height:16,
                      borderRadius:"50%", background:"#fff", transition:"left .2s" }} />
                  </button>
                </td>
                <td style={{ padding:"var(--s2) var(--s3)" }}>
                  <span style={{ display:"flex", gap:4 }}>
                    <button className="btn btn-ghost btn-sm" onClick={()=>moveUp(i)} disabled={i===0}>▲</button>
                    <button className="btn btn-ghost btn-sm" onClick={()=>moveDown(i)} disabled={i===rules.length-1}>▼</button>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
