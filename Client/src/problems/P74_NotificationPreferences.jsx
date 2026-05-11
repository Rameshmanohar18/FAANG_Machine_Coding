/**
 * PROBLEM 74 — Notification Preferences Manager
 * Asked at: ServiceNow, Intuit, Google
 */
import { useState } from "react";

const CATEGORIES = [
  { id:"security",  label:"Security Alerts",  icon:"🔒", critical:true  },
  { id:"system",    label:"System Updates",   icon:"⚙️", critical:false },
  { id:"billing",   label:"Billing",          icon:"💳", critical:false },
  { id:"team",      label:"Team Activity",    icon:"👥", critical:false },
  { id:"reports",   label:"Reports",          icon:"📊", critical:false },
  { id:"incidents", label:"Incidents",        icon:"🚨", critical:true  },
];

const CHANNELS = ["In-App","Email","SMS"];

const initPrefs = () => {
  const p = {};
  CATEGORIES.forEach(c => {
    p[c.id] = { "In-App":true, "Email":c.critical, "SMS":false };
  });
  return p;
};

export default function NotificationPreferences() {
  const [prefs, setPrefs]       = useState(initPrefs);
  const [muteAll, setMuteAll]   = useState(false);
  const [quietStart, setQStart] = useState("22:00");
  const [quietEnd, setQEnd]     = useState("08:00");
  const [toast, setToast]       = useState(false);

  const toggle = (catId, channel) => {
    if (muteAll) return;
    setPrefs(p => ({ ...p, [catId]:{ ...p[catId], [channel]:!p[catId][channel] } }));
  };

  const handleMuteAll = (v) => {
    setMuteAll(v);
    if (v) {
      setPrefs(p => {
        const np = {};
        Object.keys(p).forEach(k => { np[k] = { "In-App":false, "Email":false, "SMS":false }; });
        return np;
      });
    }
  };

  const enabledCount = Object.values(prefs).reduce((sum, ch) =>
    sum + Object.values(ch).filter(Boolean).length, 0);

  const save = () => {
    console.log("Notification preferences:", { prefs, muteAll, quietHours:{ start:quietStart, end:quietEnd } });
    setToast(true); setTimeout(()=>setToast(false), 3000);
  };

  return (
    <div className="card">
      <h2 className="card-title">🔔 Notification Preferences</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at ServiceNow, Intuit, Google.</strong> Per-category notification channel toggles with mute-all, quiet hours, and preview.
      </p>

      {toast && (
        <div style={{ background:"rgba(34,197,94,.1)", border:"1px solid var(--ok)", borderRadius:"var(--r2)",
          padding:"var(--s3)", marginBottom:"var(--s4)", color:"var(--ok)", fontWeight:600 }}>
          ✅ Preferences saved!
        </div>
      )}

      {/* Mute All */}
      <div style={{ background:"var(--glass2)", border:`1px solid ${muteAll?"var(--err)":"var(--gb)"}`,
        borderRadius:"var(--r2)", padding:"var(--s4)", marginBottom:"var(--s4)",
        display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <div style={{ fontWeight:700, color: muteAll?"var(--err)":"var(--t1)" }}>
            {muteAll ? "🔕 All Notifications Muted" : "🔔 Notifications Active"}
          </div>
          <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
            {enabledCount} channels enabled across all categories
          </div>
        </div>
        <button onClick={()=>handleMuteAll(!muteAll)}
          style={{ padding:"var(--s2) var(--s4)", borderRadius:"var(--r2)", border:"none", cursor:"pointer",
            background: muteAll?"var(--err)":"var(--ok)", color:"#fff", fontWeight:700,
            fontFamily:"var(--font)", fontSize:"var(--sm)" }}>
          {muteAll ? "Unmute All" : "Mute All"}
        </button>
      </div>

      {muteAll && (
        <div style={{ background:"rgba(239,68,68,.08)", border:"1px solid var(--err)", borderRadius:"var(--r2)",
          padding:"var(--s3)", marginBottom:"var(--s4)", color:"var(--err)", fontSize:"var(--sm)" }}>
          🔕 All notifications are muted. Only Critical alerts will still be delivered during quiet hours.
        </div>
      )}

      {/* Category table */}
      <div style={{ overflowX:"auto", marginBottom:"var(--s5)" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"var(--sm)" }}>
          <thead>
            <tr style={{ borderBottom:"1px solid var(--gb)" }}>
              <th style={{ padding:"var(--s2) var(--s3)", textAlign:"left", color:"var(--t3)", fontSize:"var(--xs)", fontWeight:600 }}>Category</th>
              {CHANNELS.map(ch => (
                <th key={ch} style={{ padding:"var(--s2) var(--s3)", textAlign:"center", color:"var(--t3)", fontSize:"var(--xs)", fontWeight:600 }}>{ch}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CATEGORIES.map(cat => (
              <tr key={cat.id} style={{ borderBottom:"1px solid var(--gb)", opacity: muteAll?0.5:1 }}>
                <td style={{ padding:"var(--s3)", color:"var(--t1)" }}>
                  <span style={{ marginRight:"var(--s2)" }}>{cat.icon}</span>
                  {cat.label}
                  {cat.critical && <span style={{ marginLeft:"var(--s2)", fontSize:"var(--xs)", color:"var(--err)",
                    border:"1px solid var(--err)", borderRadius:"var(--pill)", padding:"1px 6px" }}>Critical</span>}
                </td>
                {CHANNELS.map(ch => {
                  const on = prefs[cat.id]?.[ch];
                  return (
                    <td key={ch} style={{ padding:"var(--s3)", textAlign:"center" }}>
                      <button onClick={()=>toggle(cat.id, ch)}
                        style={{ width:36, height:20, borderRadius:"var(--pill)", border:"none", cursor: muteAll?"not-allowed":"pointer",
                          background: on?"var(--ok)":"var(--glass2)", position:"relative", transition:"background .2s" }}>
                        <span style={{ position:"absolute", top:2, left:on?18:2, width:16, height:16,
                          borderRadius:"50%", background:"#fff", transition:"left .2s" }} />
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Quiet Hours */}
      <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
        padding:"var(--s4)", marginBottom:"var(--s4)" }}>
        <div className="label" style={{ marginBottom:"var(--s3)" }}>🌙 Quiet Hours (Critical alerts only)</div>
        <div style={{ display:"flex", gap:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
          <div className="form-row" style={{ flex:1, minWidth:120 }}>
            <label className="label">Start</label>
            <input className="input" type="time" value={quietStart} onChange={e=>setQStart(e.target.value)} />
          </div>
          <div className="form-row" style={{ flex:1, minWidth:120 }}>
            <label className="label">End</label>
            <input className="input" type="time" value={quietEnd} onChange={e=>setQEnd(e.target.value)} />
          </div>
          <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
            Quiet: {quietStart} → {quietEnd}
          </div>
        </div>
      </div>

      <button className="btn btn-primary" onClick={save}>💾 Save Preferences</button>
    </div>
  );
}
