/**
 * PROBLEM 111 — Document Version Control
 * Asked at: Google, Atlassian, GitHub
 */
import { useState, useEffect, useRef } from "react";

const INIT_CONTENT = `# Project Proposal

## Overview
This document outlines the plan for the Q3 product launch.

## Goals
- Increase user retention by 20%
- Launch mobile app by August
- Integrate payment gateway

## Timeline
- Week 1-2: Design phase
- Week 3-4: Development
- Week 5: Testing & QA
- Week 6: Launch

## Budget
Total estimated budget: $50,000`;

const diffLines = (oldText, newText) => {
  const oldLines = oldText.split("\n");
  const newLines = newText.split("\n");
  const result = [];
  const maxLen = Math.max(oldLines.length, newLines.length);
  for (let i = 0; i < maxLen; i++) {
    const o = oldLines[i]; const n = newLines[i];
    if (o === undefined) result.push({ type:"added",   text:n });
    else if (n === undefined) result.push({ type:"removed", text:o });
    else if (o !== n) { result.push({ type:"removed", text:o }); result.push({ type:"added", text:n }); }
    else result.push({ type:"same", text:o });
  }
  return result;
};

export default function DocumentVersionControl() {
  const [content, setContent]   = useState(INIT_CONTENT);
  const [draft, setDraft]       = useState(INIT_CONTENT);
  const [versions, setVersions] = useState([
    { v:1, ts:"09:00:00", snapshot:INIT_CONTENT, label:"Initial draft" }
  ]);
  const [selectedV, setSelectedV] = useState(null);
  const [showDiff, setShowDiff]   = useState(false);
  const [autoSave, setAutoSave]   = useState(false);
  const [lastSaved, setLastSaved] = useState("Just now");
  const [vCounter, setVCounter]   = useState(2);
  const autoRef = useRef(null);

  useEffect(() => {
    if (!autoSave) { clearInterval(autoRef.current); return; }
    autoRef.current = setInterval(() => {
      setLastSaved(new Date().toLocaleTimeString());
    }, 30000);
    return () => clearInterval(autoRef.current);
  }, [autoSave]);

  const saveVersion = () => {
    const v = { v:vCounter, ts:new Date().toLocaleTimeString(),
      snapshot:draft, label:`Version ${vCounter}` };
    setVersions(vs=>[...vs, v]);
    setContent(draft);
    setVCounter(n=>n+1);
    setLastSaved(new Date().toLocaleTimeString());
  };

  const restore = (snapshot) => {
    setDraft(snapshot); setContent(snapshot); setSelectedV(null); setShowDiff(false);
  };

  const diff = selectedV ? diffLines(selectedV.snapshot, draft) : [];

  return (
    <div className="card">
      <h2 className="card-title">📄 Document Version Control</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Atlassian, GitHub.</strong> Document editor with versioned snapshots, diff view, and restore.
      </p>

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        {/* Editor */}
        <div style={{ flex:2, minWidth:280 }}>
          <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s3)", alignItems:"center", flexWrap:"wrap" }}>
            <label style={{ display:"flex", alignItems:"center", gap:"var(--s2)", cursor:"pointer",
              fontSize:"var(--xs)", color:"var(--t2)" }}>
              <input type="checkbox" checked={autoSave} onChange={e=>setAutoSave(e.target.checked)} />
              Auto-save
            </label>
            <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Last saved: {lastSaved}</span>
            <button className="btn btn-primary btn-sm" style={{ marginLeft:"auto" }} onClick={saveVersion}>
              💾 Save Version
            </button>
          </div>
          <textarea className="textarea" style={{ minHeight:380, fontFamily:"var(--mono)", fontSize:13, lineHeight:1.6 }}
            value={draft} onChange={e=>setDraft(e.target.value)} />
          <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginTop:"var(--s2)" }}>
            {draft.split("\n").length} lines · {draft.length} chars
            {draft !== content && <span style={{ color:"var(--warn)", marginLeft:"var(--s3)" }}>● Unsaved changes</span>}
          </div>
        </div>

        {/* Version history */}
        <div style={{ flex:1, minWidth:220 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Version History ({versions.length})</div>
          {[...versions].reverse().map(v=>(
            <div key={v.v} style={{ background:"var(--glass2)",
              border:`1px solid ${selectedV?.v===v.v?"var(--a)":"var(--gb)"}`,
              borderRadius:"var(--r2)", padding:"var(--s3)", marginBottom:"var(--s2)", cursor:"pointer" }}
              onClick={()=>{ setSelectedV(selectedV?.v===v.v?null:v); setShowDiff(false); }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s1)" }}>
                <span style={{ fontWeight:700, color:"var(--a2)", fontSize:"var(--xs)" }}>v{v.v}</span>
                <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{v.ts}</span>
              </div>
              <div style={{ fontSize:"var(--xs)", color:"var(--t3)", overflow:"hidden",
                textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                {v.snapshot.slice(0,50)}...
              </div>
              {selectedV?.v===v.v && (
                <div style={{ display:"flex", gap:"var(--s2)", marginTop:"var(--s3)" }}>
                  <button className="btn btn-ghost btn-sm" style={{ flex:1, fontSize:"var(--xs)" }}
                    onClick={e=>{e.stopPropagation();setShowDiff(d=>!d);}}>
                    {showDiff?"Hide Diff":"Show Diff"}
                  </button>
                  <button className="btn btn-primary btn-sm" style={{ flex:1, fontSize:"var(--xs)" }}
                    onClick={e=>{e.stopPropagation();restore(v.snapshot);}}>Restore</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Diff view */}
      {showDiff && selectedV && (
        <div style={{ marginTop:"var(--s4)" }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>
            Diff: v{selectedV.v} → Current Draft
          </div>
          <div style={{ background:"#0a0c1a", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
            padding:"var(--s3)", fontFamily:"var(--mono)", fontSize:12, maxHeight:300, overflowY:"auto" }}>
            {diff.map((line,i)=>(
              <div key={i} style={{ padding:"1px var(--s2)",
                background:line.type==="added"?"rgba(34,197,94,.12)":line.type==="removed"?"rgba(239,68,68,.12)":"transparent",
                borderLeft:`3px solid ${line.type==="added"?"var(--ok)":line.type==="removed"?"var(--err)":"transparent"}`,
                color:line.type==="added"?"var(--ok)":line.type==="removed"?"var(--err)":"var(--t3)" }}>
                {line.type==="added"?"+ ":line.type==="removed"?"- ":"  "}{line.text}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
