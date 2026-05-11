/**
 * PROBLEM 78 — Code Review Diff Viewer
 * Asked at: GitHub, Atlassian, Google
 */
import { useState } from "react";

const FILES = [
  {
    name:"src/auth/login.js",
    comments:2,
    diff:[
      { type:"context", line:1,  content:"import { useState } from 'react';" },
      { type:"context", line:2,  content:"import { validateEmail } from './utils';" },
      { type:"removed", line:3,  content:"export function login(email, password) {" },
      { type:"added",   line:3,  content:"export async function login(email, password) {" },
      { type:"context", line:4,  content:"  if (!validateEmail(email)) throw new Error('Invalid email');" },
      { type:"removed", line:5,  content:"  const res = fetch('/api/login', { method:'POST', body: JSON.stringify({email,password}) });" },
      { type:"added",   line:5,  content:"  const res = await fetch('/api/login', { method:'POST', body: JSON.stringify({email,password}) });" },
      { type:"added",   line:6,  content:"  if (!res.ok) throw new Error('Login failed');" },
      { type:"context", line:7,  content:"  return res.json();" },
      { type:"context", line:8,  content:"}" },
    ]
  },
  {
    name:"src/utils/validate.js",
    comments:0,
    diff:[
      { type:"context", line:1,  content:"export const validateEmail = (email) => {" },
      { type:"removed", line:2,  content:"  return email.includes('@');" },
      { type:"added",   line:2,  content:"  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);" },
      { type:"context", line:3,  content:"};" },
    ]
  },
  {
    name:"package.json",
    comments:1,
    diff:[
      { type:"context", line:1,  content:'  "dependencies": {' },
      { type:"removed", line:2,  content:'    "react": "^17.0.0",' },
      { type:"added",   line:2,  content:'    "react": "^18.2.0",' },
      { type:"context", line:3,  content:'  }' },
    ]
  },
];

export default function CodeReviewDiff() {
  const [activeFile, setActiveFile] = useState(0);
  const [viewMode, setViewMode]     = useState("unified"); // unified | split
  const [status, setStatus]         = useState("pending"); // pending | approved | changes
  const [comments, setComments]     = useState({});
  const [commentInput, setCommentInput] = useState({});
  const [showCommentLine, setShowCommentLine] = useState(null);

  const file = FILES[activeFile];

  const addComment = (lineKey) => {
    const text = commentInput[lineKey]?.trim();
    if (!text) return;
    setComments(c => ({ ...c, [lineKey]: [...(c[lineKey]||[]), { text, author:"You", ts:new Date().toLocaleTimeString() }] }));
    setCommentInput(ci => ({ ...ci, [lineKey]:"" }));
    setShowCommentLine(null);
  };

  const lineStyle = (type) => ({
    background: type==="added" ? "rgba(34,197,94,.12)" : type==="removed" ? "rgba(239,68,68,.12)" : "transparent",
    borderLeft: `3px solid ${type==="added"?"var(--ok)":type==="removed"?"var(--err)":"transparent"}`,
    color: type==="added" ? "var(--ok)" : type==="removed" ? "var(--err)" : "var(--t2)",
  });

  const statusConfig = {
    pending:  { label:"Pending Review", color:"var(--warn)" },
    approved: { label:"✅ Approved",     color:"var(--ok)"   },
    changes:  { label:"🔄 Changes Requested", color:"var(--err)" },
  };

  return (
    <div className="card">
      <h2 className="card-title">🔍 Code Review Diff Viewer</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at GitHub, Atlassian, Google.</strong> Side-by-side diff viewer with inline comments and approval workflow.
      </p>

      {/* PR header */}
      <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
        padding:"var(--s4)", marginBottom:"var(--s4)", display:"flex", gap:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        <div style={{ flex:1 }}>
          <div style={{ fontWeight:700, color:"var(--t1)", marginBottom:"var(--s1)" }}>
            PR #42: Upgrade React 18 + async login
          </div>
          <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
            alice → main · {FILES.length} files changed · {FILES.reduce((s,f)=>s+f.diff.filter(d=>d.type==="added").length,0)} additions · {FILES.reduce((s,f)=>s+f.diff.filter(d=>d.type==="removed").length,0)} deletions
          </div>
        </div>
        <span style={{ fontWeight:700, color:statusConfig[status].color, fontSize:"var(--sm)" }}>
          {statusConfig[status].label}
        </span>
        <div style={{ display:"flex", gap:"var(--s2)" }}>
          <button className="btn btn-sm" style={{ background:"var(--ok)", color:"#fff", border:"none" }}
            onClick={()=>setStatus("approved")}>✅ Approve</button>
          <button className="btn btn-sm" style={{ background:"var(--err)", color:"#fff", border:"none" }}
            onClick={()=>setStatus("changes")}>🔄 Request Changes</button>
        </div>
      </div>

      <div style={{ display:"flex", gap:"var(--s4)", flexWrap:"wrap" }}>
        {/* File tree */}
        <div style={{ flex:"0 0 200px", minWidth:180 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Files Changed</div>
          {FILES.map((f,i) => (
            <button key={i} onClick={()=>setActiveFile(i)}
              style={{ width:"100%", textAlign:"left", padding:"var(--s2) var(--s3)", borderRadius:"var(--r1)",
                border:`1px solid ${activeFile===i?"var(--a)":"transparent"}`,
                background:activeFile===i?"var(--abg)":"transparent",
                cursor:"pointer", fontFamily:"var(--font)", marginBottom:2 }}>
              <div style={{ fontSize:"var(--xs)", color:activeFile===i?"var(--a2)":"var(--t2)",
                overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{f.name}</div>
              {f.comments > 0 && (
                <span style={{ fontSize:10, color:"var(--warn)" }}>💬 {f.comments}</span>
              )}
            </button>
          ))}
        </div>

        {/* Diff */}
        <div style={{ flex:1, minWidth:300 }}>
          <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s3)", alignItems:"center" }}>
            <span style={{ fontSize:"var(--sm)", fontWeight:600, color:"var(--t1)", fontFamily:"var(--mono)" }}>
              {file.name}
            </span>
            <div style={{ marginLeft:"auto", display:"flex", gap:"var(--s2)" }}>
              <button className={`btn btn-sm ${viewMode==="unified"?"btn-primary":"btn-ghost"}`}
                onClick={()=>setViewMode("unified")}>Unified</button>
              <button className={`btn btn-sm ${viewMode==="split"?"btn-primary":"btn-ghost"}`}
                onClick={()=>setViewMode("split")}>Split</button>
            </div>
          </div>

          <div style={{ background:"#0a0c1a", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
            overflow:"hidden", fontFamily:"var(--mono)", fontSize:12 }}>
            {file.diff.map((line, i) => {
              const lineKey = `${activeFile}-${i}`;
              const lineComments = comments[lineKey] || [];
              return (
                <div key={i}>
                  <div style={{ ...lineStyle(line.type), display:"flex", gap:"var(--s3)",
                    padding:"2px var(--s3)", cursor:"pointer" }}
                    onClick={()=>setShowCommentLine(showCommentLine===lineKey?null:lineKey)}>
                    <span style={{ color:"var(--t3)", minWidth:20, userSelect:"none" }}>{line.line}</span>
                    <span style={{ color:"inherit" }}>
                      {line.type==="added"?"+ ":line.type==="removed"?"- ":"  "}{line.content}
                    </span>
                  </div>
                  {lineComments.map((c,ci) => (
                    <div key={ci} style={{ background:"rgba(99,102,241,.08)", borderLeft:"3px solid var(--a)",
                      padding:"var(--s2) var(--s4)", fontSize:11 }}>
                      <span style={{ color:"var(--a2)", fontWeight:700 }}>{c.author}</span>
                      <span style={{ color:"var(--t3)", marginLeft:"var(--s2)" }}>{c.ts}</span>
                      <div style={{ color:"var(--t1)", marginTop:2 }}>{c.text}</div>
                    </div>
                  ))}
                  {showCommentLine === lineKey && (
                    <div style={{ background:"rgba(99,102,241,.05)", padding:"var(--s2) var(--s4)",
                      display:"flex", gap:"var(--s2)" }}>
                      <input className="input" style={{ flex:1, fontSize:11, padding:"4px 8px" }}
                        placeholder="Add a comment..." value={commentInput[lineKey]||""}
                        onChange={e=>setCommentInput(ci=>({...ci,[lineKey]:e.target.value}))}
                        onKeyDown={e=>e.key==="Enter"&&addComment(lineKey)} />
                      <button className="btn btn-primary btn-sm" style={{ fontSize:11 }}
                        onClick={()=>addComment(lineKey)}>Comment</button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <p style={{ fontSize:"var(--xs)", color:"var(--t3)", marginTop:"var(--s2)" }}>
            💡 Click any line to add an inline comment
          </p>
        </div>
      </div>
    </div>
  );
}
