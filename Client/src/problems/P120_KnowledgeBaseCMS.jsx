/**
 * PROBLEM 120 — Knowledge Base CMS
 * Asked at: ServiceNow, Google, Atlassian
 */
import { useState, useMemo } from "react";

const CATEGORIES = ["Getting Started","API Reference","Troubleshooting","Best Practices","Release Notes"];

const INIT_ARTICLES = [
  { id:1, title:"Quick Start Guide",              category:"Getting Started",  views:1240, helpful:89, notHelpful:5,  status:"published", content:"Welcome to our platform! This guide will help you get started in minutes.\n\n## Step 1: Create an Account\nSign up at app.example.com\n\n## Step 2: Install the SDK\n```\nnpm install @example/sdk\n```\n\n## Step 3: Initialize\nImport and configure the SDK with your API key." },
  { id:2, title:"Authentication & API Keys",      category:"API Reference",    views:890,  helpful:72, notHelpful:8,  status:"published", content:"## Authentication\nAll API requests require an API key in the Authorization header.\n\n```\nAuthorization: Bearer YOUR_API_KEY\n```\n\n## Generating Keys\nGo to Settings > API Keys to generate a new key." },
  { id:3, title:"Common Error Codes",             category:"Troubleshooting",  views:2100, helpful:156,notHelpful:12, status:"published", content:"## 401 Unauthorized\nYour API key is invalid or expired.\n\n## 429 Rate Limited\nYou've exceeded the rate limit. Wait before retrying.\n\n## 500 Server Error\nContact support if this persists." },
  { id:4, title:"Performance Best Practices",     category:"Best Practices",   views:560,  helpful:45, notHelpful:3,  status:"published", content:"## Caching\nCache responses where possible to reduce API calls.\n\n## Pagination\nAlways paginate large result sets.\n\n## Batch Requests\nUse batch endpoints to reduce round trips." },
  { id:5, title:"v2.4 Release Notes",             category:"Release Notes",    views:340,  helpful:28, notHelpful:2,  status:"published", content:"## New Features\n- Dark mode support\n- Improved search\n- New dashboard widgets\n\n## Bug Fixes\n- Fixed login redirect issue\n- Resolved CSV export encoding" },
  { id:6, title:"Webhook Integration Guide",      category:"API Reference",    views:420,  helpful:38, notHelpful:4,  status:"draft",     content:"## Setting Up Webhooks\nWebhooks allow real-time event notifications.\n\n## Endpoint Requirements\nYour endpoint must return 200 within 5 seconds." },
];

export default function KnowledgeBaseCMS() {
  const [articles, setArticles] = useState(INIT_ARTICLES);
  const [search, setSearch]     = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState(null);
  const [editing, setEditing]   = useState(false);
  const [editForm, setEditForm] = useState({});
  const [showNew, setShowNew]   = useState(false);
  const [newForm, setNewForm]   = useState({ title:"", category:"Getting Started", content:"" });
  const [nextId, setNextId]     = useState(10);
  const [voted, setVoted]       = useState(new Set());

  const filtered = useMemo(()=>articles.filter(a=>{
    const q=search.toLowerCase();
    const matchSearch=!q||a.title.toLowerCase().includes(q)||a.content.toLowerCase().includes(q);
    const matchCat=category==="All"||a.category===category;
    return matchSearch&&matchCat;
  }),[articles,search,category]);

  const vote = (id, type) => {
    if (voted.has(`${id}-${type}`)) return;
    setArticles(as=>as.map(a=>a.id===id?{...a,[type]:a[type]+1}:a));
    setVoted(v=>new Set([...v,`${id}-${type}`]));
    if (selected?.id===id) setSelected(s=>({...s,[type]:s[type]+1}));
  };

  const saveEdit = () => {
    setArticles(as=>as.map(a=>a.id===selected.id?{...a,...editForm}:a));
    setSelected(s=>({...s,...editForm}));
    setEditing(false);
  };

  const createArticle = () => {
    if (!newForm.title.trim()) return;
    const art = { id:nextId, ...newForm, views:0, helpful:0, notHelpful:0, status:"draft" };
    setArticles(as=>[...as,art]);
    setNextId(n=>n+1); setNewForm({ title:"", category:"Getting Started", content:"" }); setShowNew(false);
  };

  const toggleStatus = (id) => {
    setArticles(as=>as.map(a=>a.id===id?{...a,status:a.status==="published"?"draft":"published"}:a));
    if (selected?.id===id) setSelected(s=>({...s,status:s.status==="published"?"draft":"published"}));
  };

  return (
    <div className="card">
      <h2 className="card-title">📚 Knowledge Base CMS</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at ServiceNow, Google, Atlassian.</strong> Knowledge base with article management, search, categories, and helpfulness voting.
      </p>

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        {/* Article list */}
        <div style={{ flex:1, minWidth:260 }}>
          <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s3)", flexWrap:"wrap" }}>
            <input className="input" style={{ flex:1 }} placeholder="Search articles..."
              value={search} onChange={e=>setSearch(e.target.value)} />
            <button className="btn btn-primary btn-sm" onClick={()=>setShowNew(v=>!v)}>
              {showNew?"✕":"+ New"}
            </button>
          </div>

          {showNew && (
            <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
              padding:"var(--s4)", marginBottom:"var(--s3)" }}>
              <input className="input" style={{ marginBottom:"var(--s3)" }} placeholder="Article title"
                value={newForm.title} onChange={e=>setNewForm(f=>({...f,title:e.target.value}))} />
              <select className="select" style={{ width:"100%", marginBottom:"var(--s3)" }}
                value={newForm.category} onChange={e=>setNewForm(f=>({...f,category:e.target.value}))}>
                {CATEGORIES.map(c=><option key={c}>{c}</option>)}
              </select>
              <textarea className="textarea" style={{ minHeight:80, fontSize:"var(--xs)" }}
                placeholder="Article content (markdown)..." value={newForm.content}
                onChange={e=>setNewForm(f=>({...f,content:e.target.value}))} />
              <button className="btn btn-primary btn-sm" style={{ marginTop:"var(--s3)" }} onClick={createArticle}>
                Create Draft
              </button>
            </div>
          )}

          <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s3)", flexWrap:"wrap" }}>
            {["All",...CATEGORIES].map(c=>(
              <button key={c} className={`btn btn-sm ${category===c?"btn-primary":"btn-ghost"}`}
                style={{ fontSize:"var(--xs)" }} onClick={()=>setCategory(c)}>
                {c==="All"?`All (${articles.length})`:c}
              </button>
            ))}
          </div>

          {filtered.map(a=>(
            <div key={a.id} onClick={()=>{ setSelected(a); setEditing(false); }}
              style={{ background:"var(--glass2)", border:`1px solid ${selected?.id===a.id?"var(--a)":"var(--gb)"}`,
                borderRadius:"var(--r2)", padding:"var(--s3)", marginBottom:"var(--s2)", cursor:"pointer" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s1)" }}>
                <span style={{ fontWeight:600, color:"var(--t1)", fontSize:"var(--sm)" }}>{a.title}</span>
                <span style={{ fontSize:"var(--xs)", color:a.status==="published"?"var(--ok)":"var(--warn)",
                  border:`1px solid ${a.status==="published"?"var(--ok)":"var(--warn)"}`,
                  borderRadius:"var(--pill)", padding:"1px 6px" }}>{a.status}</span>
              </div>
              <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
                {a.category} · 👁 {a.views} · 👍 {a.helpful}
              </div>
            </div>
          ))}
        </div>

        {/* Article viewer */}
        {selected && (
          <div style={{ flex:2, minWidth:300 }}>
            <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
              padding:"var(--s5)" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s4)" }}>
                <div>
                  <span style={{ fontSize:"var(--xs)", color:"var(--a2)", border:"1px solid var(--a)",
                    borderRadius:"var(--pill)", padding:"1px 7px", marginRight:"var(--s2)" }}>
                    {selected.category}
                  </span>
                  <span style={{ fontSize:"var(--xs)", color:selected.status==="published"?"var(--ok)":"var(--warn)" }}>
                    {selected.status}
                  </span>
                </div>
                <div style={{ display:"flex", gap:"var(--s2)" }}>
                  <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }}
                    onClick={()=>toggleStatus(selected.id)}>
                    {selected.status==="published"?"Unpublish":"Publish"}
                  </button>
                  <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }}
                    onClick={()=>{ setEditing(true); setEditForm({ title:selected.title, content:selected.content, category:selected.category }); }}>
                    ✏️ Edit
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={()=>setSelected(null)}>✕</button>
                </div>
              </div>

              {editing ? (
                <div>
                  <input className="input" style={{ marginBottom:"var(--s3)", fontWeight:700, fontSize:"var(--lg)" }}
                    value={editForm.title} onChange={e=>setEditForm(f=>({...f,title:e.target.value}))} />
                  <textarea className="textarea" style={{ minHeight:300, fontFamily:"var(--mono)", fontSize:13 }}
                    value={editForm.content} onChange={e=>setEditForm(f=>({...f,content:e.target.value}))} />
                  <div style={{ display:"flex", gap:"var(--s3)", marginTop:"var(--s3)" }}>
                    <button className="btn btn-primary btn-sm" onClick={saveEdit}>Save</button>
                    <button className="btn btn-ghost btn-sm" onClick={()=>setEditing(false)}>Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <h2 style={{ color:"var(--t1)", marginBottom:"var(--s4)" }}>{selected.title}</h2>
                  <div style={{ fontSize:"var(--sm)", color:"var(--t2)", lineHeight:1.8, whiteSpace:"pre-wrap",
                    fontFamily:"var(--mono)", background:"var(--glass)", padding:"var(--s4)",
                    borderRadius:"var(--r2)", marginBottom:"var(--s4)" }}>
                    {selected.content}
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
                    padding:"var(--s3) 0", borderTop:"1px solid var(--gb)" }}>
                    <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Was this helpful?</span>
                    <div style={{ display:"flex", gap:"var(--s3)" }}>
                      <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }}
                        onClick={()=>vote(selected.id,"helpful")}>👍 {selected.helpful}</button>
                      <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }}
                        onClick={()=>vote(selected.id,"notHelpful")}>👎 {selected.notHelpful}</button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
