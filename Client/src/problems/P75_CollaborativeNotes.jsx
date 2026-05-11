/**
 * PROBLEM 75 — Real-time Collaborative Notes
 * Asked at: Google, Atlassian, Notion
 */
import { useState, useEffect, useRef } from "react";

const COLLABORATORS = [
  { id:"u1", name:"Alice", color:"#6366f1", avatar:"👩‍💻" },
  { id:"u2", name:"Bob",   color:"#22c55e", avatar:"👨‍💼" },
];

const BOT_INSERTS = [
  " [Added context about Q2 goals]",
  " [Updated metrics section]",
  " [Fixed typo in introduction]",
  " [Added action items]",
  " [Revised conclusion]",
];

const INIT_CONTENT = `# Q2 Planning Notes

## Goals
- Launch new dashboard feature
- Improve API response time by 30%
- Onboard 3 enterprise clients

## Action Items
- Alice: Design mockups by May 15
- Bob: API optimization sprint
- Team: Weekly sync every Monday

## Notes
Add your notes here...`;

export default function CollaborativeNotes() {
  const [content, setContent]     = useState(INIT_CONTENT);
  const [versions, setVersions]   = useState([{ v:1, ts:new Date().toLocaleTimeString(), preview:INIT_CONTENT.slice(0,50) }]);
  const [activeUser, setActiveUser] = useState("u1");
  const [lastSaved, setLastSaved] = useState(new Date().toLocaleTimeString());
  const [saving, setSaving]       = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [diffVersion, setDiffVersion] = useState(null);
  const autoSaveRef               = useRef(null);
  const botRef                    = useRef(null);
  const versionCounter            = useRef(2);

  // Auto-save every 30s
  useEffect(() => {
    autoSaveRef.current = setInterval(() => {
      setSaving(true);
      setTimeout(() => { setSaving(false); setLastSaved(new Date().toLocaleTimeString()); }, 600);
    }, 30000);
    return () => clearInterval(autoSaveRef.current);
  }, []);

  // Simulated other user edits every 8s
  useEffect(() => {
    botRef.current = setInterval(() => {
      const insert = BOT_INSERTS[Math.floor(Math.random() * BOT_INSERTS.length)];
      setContent(c => c + insert);
    }, 8000);
    return () => clearInterval(botRef.current);
  }, []);

  const saveVersion = () => {
    const v = versionCounter.current++;
    setVersions(vs => [...vs, { v, ts:new Date().toLocaleTimeString(), preview:content.slice(0,50) }]);
    setSaving(true);
    setTimeout(() => { setSaving(false); setLastSaved(new Date().toLocaleTimeString()); }, 400);
  };

  const restoreVersion = (preview) => {
    setContent(preview + "\n\n[Restored from version]");
    setShowHistory(false);
  };

  const applyFormat = (tag) => {
    const ta = document.getElementById("collab-editor");
    if (!ta) return;
    const { selectionStart: s, selectionEnd: e } = ta;
    const selected = content.slice(s, e);
    if (!selected) return;
    const wrapped = tag === "h1" ? `# ${selected}` : tag === "h2" ? `## ${selected}` :
      tag === "bold" ? `**${selected}**` : tag === "italic" ? `_${selected}_` : tag === "code" ? `\`${selected}\`` : selected;
    setContent(c => c.slice(0, s) + wrapped + c.slice(e));
  };

  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const chars = content.length;

  return (
    <div className="card">
      <h2 className="card-title">📝 Real-time Collaborative Notes</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Atlassian, Notion.</strong> Multi-user simulated notes editor with presence indicators and version history.
      </p>

      {/* Presence bar */}
      <div style={{ display:"flex", gap:"var(--s3)", alignItems:"center", marginBottom:"var(--s4)",
        background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)", padding:"var(--s3)" }}>
        <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Active:</span>
        {COLLABORATORS.map(u => (
          <div key={u.id} onClick={() => setActiveUser(u.id)}
            style={{ display:"flex", alignItems:"center", gap:"var(--s1)", padding:"2px 10px",
              borderRadius:"var(--pill)", cursor:"pointer",
              background: activeUser===u.id ? `${u.color}22` : "transparent",
              border:`1px solid ${activeUser===u.id ? u.color : "transparent"}` }}>
            <span>{u.avatar}</span>
            <span style={{ fontSize:"var(--xs)", color:u.color, fontWeight:700 }}>{u.name}</span>
            <span style={{ width:6, height:6, borderRadius:"50%", background:u.color }} />
          </div>
        ))}
        <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:"var(--s2)",
          fontSize:"var(--xs)", color:"var(--t3)" }}>
          {saving ? <><span className="spinner" style={{ width:10, height:10, borderWidth:1.5 }} /> Saving...</> :
            <>✓ Saved {lastSaved}</>}
        </div>
      </div>

      {/* Toolbar */}
      <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s3)", flexWrap:"wrap" }}>
        {[["H1","h1"],["H2","h2"],["B","bold"],["I","italic"],["</>","code"]].map(([l,t]) => (
          <button key={t} className="btn btn-ghost btn-sm"
            style={{ fontWeight:l==="B"?"800":l==="I"?"400":600, fontStyle:l==="I"?"italic":"normal", minWidth:32 }}
            onClick={() => applyFormat(t)}>{l}</button>
        ))}
        <button className="btn btn-primary btn-sm" style={{ marginLeft:"auto" }} onClick={saveVersion}>
          💾 Save Version
        </button>
        <button className="btn btn-ghost btn-sm" onClick={() => setShowHistory(v=>!v)}>
          🕐 History ({versions.length})
        </button>
      </div>

      <div style={{ display:"flex", gap:"var(--s4)", flexWrap:"wrap" }}>
        <textarea id="collab-editor" className="textarea"
          style={{ flex:2, minWidth:280, minHeight:320, fontFamily:"var(--mono)", fontSize:13, lineHeight:1.6 }}
          value={content} onChange={e => setContent(e.target.value)} />

        {showHistory && (
          <div style={{ flex:1, minWidth:200, background:"var(--glass2)", border:"1px solid var(--gb)",
            borderRadius:"var(--r2)", padding:"var(--s4)" }}>
            <div className="label" style={{ marginBottom:"var(--s3)" }}>Version History</div>
            {[...versions].reverse().map(v => (
              <div key={v.v} style={{ padding:"var(--s2) 0", borderBottom:"1px solid var(--gb)" }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:2 }}>
                  <span style={{ fontSize:"var(--xs)", fontWeight:700, color:"var(--a2)" }}>v{v.v}</span>
                  <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{v.ts}</span>
                </div>
                <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s2)",
                  overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                  {v.preview}...
                </div>
                <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)", padding:"2px 8px" }}
                  onClick={() => restoreVersion(v.preview)}>Restore</button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ display:"flex", gap:"var(--s4)", marginTop:"var(--s3)", fontSize:"var(--xs)", color:"var(--t3)" }}>
        <span>{words} words</span>
        <span>{chars} characters</span>
        <span>Editing as <strong style={{ color:COLLABORATORS.find(u=>u.id===activeUser)?.color }}>
          {COLLABORATORS.find(u=>u.id===activeUser)?.name}
        </strong></span>
      </div>
    </div>
  );
}
