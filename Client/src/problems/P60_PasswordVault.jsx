/**
 * PROBLEM 60 — Password Vault
 * Asked at: Palo Alto Networks, Google
 */
import { useState, useMemo } from "react";

const INIT_CREDS = [
  { id:1, site:"GitHub",       username:"alice@dev.com",   password:"Gh!tHub#2024",   category:"Dev"      },
  { id:2, site:"Gmail",        username:"alice@gmail.com", password:"Gm@il$ecure99",  category:"Personal" },
  { id:3, site:"AWS Console",  username:"alice-aws",       password:"Aws!Pr0d#Key",   category:"Work"     },
  { id:4, site:"Figma",        username:"alice@design.io", password:"F!gm@Des1gn",    category:"Work"     },
  { id:5, site:"Netflix",      username:"alice@gmail.com", password:"N3tfl!xWatch",   category:"Personal" },
];

const CHARS = { upper:"ABCDEFGHIJKLMNOPQRSTUVWXYZ", lower:"abcdefghijklmnopqrstuvwxyz",
  numbers:"0123456789", symbols:"!@#$%^&*()_+-=[]{}|;:,.<>?" };

const genPassword = (len, useUpper, useNumbers, useSymbols) => {
  let pool = CHARS.lower;
  if (useUpper)   pool += CHARS.upper;
  if (useNumbers) pool += CHARS.numbers;
  if (useSymbols) pool += CHARS.symbols;
  return Array.from({length:len}, () => pool[Math.floor(Math.random()*pool.length)]).join("");
};

export default function PasswordVault() {
  const [creds, setCreds]       = useState(INIT_CREDS);
  const [visible, setVisible]   = useState(new Set());
  const [copied, setCopied]     = useState(null);
  const [search, setSearch]     = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState({ site:"", username:"", password:"", category:"Work" });
  const [nextId, setNextId]     = useState(10);
  // Generator
  const [genLen, setGenLen]     = useState(16);
  const [genUpper, setGenUpper] = useState(true);
  const [genNums, setGenNums]   = useState(true);
  const [genSyms, setGenSyms]   = useState(true);
  const [generated, setGenerated] = useState("");

  const toggleVisible = (id) => setVisible(v => { const n=new Set(v); n.has(id)?n.delete(id):n.add(id); return n; });

  const copyPwd = (id, pwd) => {
    navigator.clipboard?.writeText(pwd).catch(()=>{});
    setCopied(id); setTimeout(()=>setCopied(null), 2000);
  };

  const addCred = () => {
    if (!form.site.trim()) return;
    setCreds(cs => [...cs, { id:nextId, ...form }]);
    setNextId(n=>n+1); setForm({ site:"", username:"", password:"", category:"Work" }); setShowForm(false);
  };

  const filtered = useMemo(() => creds.filter(c =>
    c.site.toLowerCase().includes(search.toLowerCase()) ||
    c.username.toLowerCase().includes(search.toLowerCase())
  ), [creds, search]);

  return (
    <div className="card">
      <h2 className="card-title">🔐 Password Vault</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Palo Alto Networks, Google.</strong> Local credential vault with masked passwords, clipboard copy, and generator.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap" }}>
        <input className="input" style={{ flex:1 }} placeholder="Search by site or username..."
          value={search} onChange={e=>setSearch(e.target.value)} />
        <button className="btn btn-primary btn-sm" onClick={()=>setShowForm(v=>!v)}>
          {showForm?"✕ Cancel":"+ Add Entry"}
        </button>
      </div>

      {showForm && (
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
          padding:"var(--s4)", marginBottom:"var(--s4)", display:"flex", gap:"var(--s3)", flexWrap:"wrap" }}>
          {[["site","Site name",1],["username","Username",1],["password","Password",1]].map(([k,ph,flex])=>(
            <input key={k} className="input" style={{ flex, minWidth:120 }} placeholder={ph}
              value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} />
          ))}
          <select className="select" style={{ flex:1, minWidth:100 }} value={form.category}
            onChange={e=>setForm(f=>({...f,category:e.target.value}))}>
            {["Work","Personal","Dev","Finance"].map(c=><option key={c}>{c}</option>)}
          </select>
          <button className="btn btn-primary btn-sm" onClick={addCred}>Save</button>
        </div>
      )}

      {/* Generator */}
      <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
        padding:"var(--s4)", marginBottom:"var(--s5)" }}>
        <div className="label" style={{ marginBottom:"var(--s3)" }}>🎲 Password Generator</div>
        <div style={{ display:"flex", gap:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
          <label style={{ fontSize:"var(--xs)", color:"var(--t2)" }}>
            Length: <strong>{genLen}</strong>
            <input type="range" min={8} max={32} value={genLen} onChange={e=>setGenLen(+e.target.value)}
              style={{ marginLeft:"var(--s2)", width:80 }} />
          </label>
          {[["Uppercase",genUpper,setGenUpper],["Numbers",genNums,setGenNums],["Symbols",genSyms,setGenSyms]].map(([l,v,s])=>(
            <label key={l} style={{ display:"flex", alignItems:"center", gap:"var(--s1)", fontSize:"var(--xs)", color:"var(--t2)", cursor:"pointer" }}>
              <input type="checkbox" checked={v} onChange={e=>s(e.target.checked)} /> {l}
            </label>
          ))}
          <button className="btn btn-primary btn-sm" onClick={()=>setGenerated(genPassword(genLen,genUpper,genNums,genSyms))}>
            Generate
          </button>
        </div>
        {generated && (
          <div style={{ marginTop:"var(--s3)", display:"flex", gap:"var(--s3)", alignItems:"center" }}>
            <code style={{ flex:1, background:"var(--glass)", padding:"var(--s2) var(--s3)",
              borderRadius:"var(--r1)", fontSize:"var(--sm)", color:"var(--ok)", wordBreak:"break-all" }}>
              {generated}
            </code>
            <button className="btn btn-ghost btn-sm" onClick={()=>copyPwd("gen",generated)}>
              {copied==="gen"?"✓ Copied!":"Copy"}
            </button>
          </div>
        )}
      </div>

      {/* Credentials */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:"var(--s3)" }}>
        {filtered.map(c => (
          <div key={c.id} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
            borderRadius:"var(--r2)", padding:"var(--s4)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s2)" }}>
              <span style={{ fontWeight:700, color:"var(--t1)" }}>{c.site}</span>
              <span style={{ fontSize:"var(--xs)", color:"var(--a2)", border:"1px solid var(--a)",
                borderRadius:"var(--pill)", padding:"1px 7px" }}>{c.category}</span>
            </div>
            <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s2)" }}>👤 {c.username}</div>
            <div style={{ display:"flex", gap:"var(--s2)", alignItems:"center" }}>
              <code style={{ flex:1, fontSize:"var(--xs)", color:"var(--t2)", letterSpacing:visible.has(c.id)?0:2 }}>
                {visible.has(c.id) ? c.password : "•".repeat(Math.min(c.password.length,16))}
              </code>
              <button className="btn btn-ghost btn-sm" onClick={()=>toggleVisible(c.id)} title="Toggle visibility">
                {visible.has(c.id)?"🙈":"👁"}
              </button>
              <button className="btn btn-ghost btn-sm" onClick={()=>copyPwd(c.id,c.password)}>
                {copied===c.id?"✓":"Copy"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
