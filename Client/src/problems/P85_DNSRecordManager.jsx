/**
 * PROBLEM 85 — DNS Record Manager
 * Asked at: Palo Alto Networks, HP, Cloudflare
 */
import { useState, useMemo } from "react";

const TTL_LABELS = { 60:"1 min", 300:"5 min", 600:"10 min", 1800:"30 min", 3600:"1 hr", 86400:"24 hr" };
const RECORD_TYPES = ["A","AAAA","CNAME","MX","TXT","NS"];

const INIT_RECORDS = [
  { id:1, name:"@",           type:"A",     value:"203.0.113.10",          ttl:3600,  status:"Active"  },
  { id:2, name:"www",         type:"CNAME", value:"example.com",           ttl:3600,  status:"Active"  },
  { id:3, name:"mail",        type:"MX",    value:"10 mail.example.com",   ttl:3600,  status:"Active"  },
  { id:4, name:"@",           type:"TXT",   value:"v=spf1 include:sendgrid.net ~all", ttl:300, status:"Active" },
  { id:5, name:"api",         type:"A",     value:"203.0.113.20",          ttl:300,   status:"Active"  },
  { id:6, name:"staging",     type:"CNAME", value:"staging.example.com",   ttl:60,    status:"Inactive"},
  { id:7, name:"ipv6",        type:"AAAA",  value:"2001:db8::1",           ttl:3600,  status:"Active"  },
];

const validateRecord = (type, value) => {
  if (type === "A") return /^(\d{1,3}\.){3}\d{1,3}$/.test(value) ? "" : "Invalid IPv4 address";
  if (type === "AAAA") return /^[0-9a-fA-F:]+$/.test(value) ? "" : "Invalid IPv6 address";
  if (type === "CNAME") return value.includes(".") ? "" : "CNAME must be a domain";
  return "";
};

export default function DNSRecordManager() {
  const [records, setRecords]   = useState(INIT_RECORDS);
  const [filter, setFilter]     = useState("All");
  const [editId, setEditId]     = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState({ name:"", type:"A", value:"", ttl:3600 });
  const [formError, setFormError] = useState("");
  const [nextId, setNextId]     = useState(10);
  const [editForm, setEditForm] = useState({});

  const filtered = useMemo(() =>
    filter === "All" ? records : records.filter(r=>r.type===filter),
  [records, filter]);

  const saveNew = () => {
    const err = validateRecord(form.type, form.value);
    if (err) { setFormError(err); return; }
    if (!form.name.trim() || !form.value.trim()) { setFormError("Name and value are required"); return; }
    setRecords(rs=>[...rs,{ id:nextId, ...form, status:"Active" }]);
    setNextId(n=>n+1); setForm({ name:"", type:"A", value:"", ttl:3600 }); setFormError(""); setShowForm(false);
  };

  const saveEdit = (id) => {
    const err = validateRecord(editForm.type, editForm.value);
    if (err) { setFormError(err); return; }
    setRecords(rs=>rs.map(r=>r.id===id?{ ...r, ...editForm }:r));
    setEditId(null); setFormError("");
  };

  const deleteRecord = (id) => { setRecords(rs=>rs.filter(r=>r.id!==id)); setConfirmDel(null); };

  return (
    <div className="card">
      <h2 className="card-title">🌐 DNS Record Manager</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Palo Alto Networks, HP, Cloudflare.</strong> Manage DNS records with CRUD operations and TTL editor.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        <div style={{ display:"flex", gap:"var(--s2)", flexWrap:"wrap" }}>
          {["All",...RECORD_TYPES].map(t=>(
            <button key={t} className={`btn btn-sm ${filter===t?"btn-primary":"btn-ghost"}`}
              onClick={()=>setFilter(t)}>{t}</button>
          ))}
        </div>
        <button className="btn btn-primary btn-sm" style={{ marginLeft:"auto" }} onClick={()=>setShowForm(v=>!v)}>
          {showForm?"✕ Cancel":"+ Add Record"}
        </button>
      </div>

      {showForm && (
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
          padding:"var(--s4)", marginBottom:"var(--s4)" }}>
          <div style={{ display:"flex", gap:"var(--s3)", flexWrap:"wrap" }}>
            <input className="input" style={{ flex:1, minWidth:100 }} placeholder="Name (e.g. www)"
              value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
            <select className="select" style={{ flex:1, minWidth:80 }} value={form.type}
              onChange={e=>setForm(f=>({...f,type:e.target.value}))}>
              {RECORD_TYPES.map(t=><option key={t}>{t}</option>)}
            </select>
            <input className="input" style={{ flex:3, minWidth:160 }} placeholder="Value"
              value={form.value} onChange={e=>setForm(f=>({...f,value:e.target.value}))} />
            <select className="select" style={{ flex:1, minWidth:100 }} value={form.ttl}
              onChange={e=>setForm(f=>({...f,ttl:+e.target.value}))}>
              {Object.entries(TTL_LABELS).map(([v,l])=><option key={v} value={v}>{l}</option>)}
            </select>
            <button className="btn btn-primary btn-sm" onClick={saveNew}>Save</button>
          </div>
          {formError && <div style={{ color:"var(--err)", fontSize:"var(--xs)", marginTop:"var(--s2)" }}>⚠️ {formError}</div>}
        </div>
      )}

      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"var(--sm)" }}>
          <thead>
            <tr style={{ borderBottom:"1px solid var(--gb)" }}>
              {["Name","Type","Value","TTL","Status","Actions"].map(h=>(
                <th key={h} style={{ padding:"var(--s2) var(--s3)", textAlign:"left", color:"var(--t3)", fontSize:"var(--xs)", fontWeight:600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id} style={{ borderBottom:"1px solid var(--gb)" }}>
                {editId === r.id ? (
                  <>
                    <td style={{ padding:"var(--s2) var(--s3)" }}>
                      <input className="input" style={{ width:80, padding:"4px 8px", fontSize:"var(--xs)" }}
                        value={editForm.name} onChange={e=>setEditForm(f=>({...f,name:e.target.value}))} />
                    </td>
                    <td style={{ padding:"var(--s2) var(--s3)" }}>
                      <select className="select" style={{ fontSize:"var(--xs)", padding:"4px 6px" }}
                        value={editForm.type} onChange={e=>setEditForm(f=>({...f,type:e.target.value}))}>
                        {RECORD_TYPES.map(t=><option key={t}>{t}</option>)}
                      </select>
                    </td>
                    <td style={{ padding:"var(--s2) var(--s3)" }}>
                      <input className="input" style={{ width:200, padding:"4px 8px", fontSize:"var(--xs)" }}
                        value={editForm.value} onChange={e=>setEditForm(f=>({...f,value:e.target.value}))} />
                    </td>
                    <td style={{ padding:"var(--s2) var(--s3)" }}>
                      <select className="select" style={{ fontSize:"var(--xs)", padding:"4px 6px" }}
                        value={editForm.ttl} onChange={e=>setEditForm(f=>({...f,ttl:+e.target.value}))}>
                        {Object.entries(TTL_LABELS).map(([v,l])=><option key={v} value={v}>{l}</option>)}
                      </select>
                    </td>
                    <td colSpan={2} style={{ padding:"var(--s2) var(--s3)" }}>
                      <div style={{ display:"flex", gap:"var(--s2)" }}>
                        <button className="btn btn-primary btn-sm" style={{ fontSize:"var(--xs)" }} onClick={()=>saveEdit(r.id)}>Save</button>
                        <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }} onClick={()=>{setEditId(null);setFormError("");}}>Cancel</button>
                      </div>
                      {formError && <div style={{ color:"var(--err)", fontSize:"var(--xs)", marginTop:4 }}>{formError}</div>}
                    </td>
                  </>
                ) : (
                  <>
                    <td style={{ padding:"var(--s2) var(--s3)", fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--t1)", fontWeight:600 }}>{r.name}</td>
                    <td style={{ padding:"var(--s2) var(--s3)" }}>
                      <span style={{ fontSize:"var(--xs)", fontWeight:700, color:"var(--a2)",
                        border:"1px solid var(--a)", borderRadius:"var(--pill)", padding:"1px 7px" }}>{r.type}</span>
                    </td>
                    <td style={{ padding:"var(--s2) var(--s3)", fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--t2)",
                      maxWidth:200, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{r.value}</td>
                    <td style={{ padding:"var(--s2) var(--s3)", fontSize:"var(--xs)", color:"var(--t3)" }}>{TTL_LABELS[r.ttl]||`${r.ttl}s`}</td>
                    <td style={{ padding:"var(--s2) var(--s3)" }}>
                      <span style={{ fontSize:"var(--xs)", color:r.status==="Active"?"var(--ok)":"var(--t3)",
                        border:`1px solid ${r.status==="Active"?"var(--ok)":"var(--gb)"}`,
                        borderRadius:"var(--pill)", padding:"1px 7px" }}>{r.status}</span>
                    </td>
                    <td style={{ padding:"var(--s2) var(--s3)" }}>
                      {confirmDel===r.id ? (
                        <span style={{ display:"flex", gap:"var(--s2)" }}>
                          <button className="btn btn-sm" style={{ background:"var(--err)", color:"#fff", border:"none", fontSize:"var(--xs)" }}
                            onClick={()=>deleteRecord(r.id)}>Delete</button>
                          <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }} onClick={()=>setConfirmDel(null)}>Cancel</button>
                        </span>
                      ) : (
                        <span style={{ display:"flex", gap:"var(--s2)" }}>
                          <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }}
                            onClick={()=>{setEditId(r.id);setEditForm({name:r.name,type:r.type,value:r.value,ttl:r.ttl});}}>Edit</button>
                          <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)", color:"var(--err)" }}
                            onClick={()=>setConfirmDel(r.id)}>🗑</button>
                        </span>
                      )}
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
