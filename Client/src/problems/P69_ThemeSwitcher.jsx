/**
 * PROBLEM 69 — Dark / Light Theme Switcher with Persistence
 * Asked at: Google, Intuit
 */
import { useState, useEffect } from "react";

const SAMPLE_DATA = [
  { name:"Alice",  role:"Engineer",  score:92, status:"Active"   },
  { name:"Bob",    role:"Designer",  score:78, status:"Active"   },
  { name:"Carol",  role:"Manager",   score:85, status:"On Leave" },
  { name:"Dave",   role:"Analyst",   score:61, status:"Active"   },
];

export default function ThemeSwitcher() {
  const getInitTheme = () => {
    const stored = localStorage.getItem("theme-pref");
    if (stored) return stored;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  };

  const [theme, setTheme] = useState(getInitTheme);

  useEffect(() => { localStorage.setItem("theme-pref", theme); }, [theme]);

  const isDark = theme === "dark";

  const t = {
    bg:      isDark ? "#0d1025" : "#f8fafc",
    surface: isDark ? "rgba(255,255,255,.06)" : "#ffffff",
    border:  isDark ? "rgba(255,255,255,.1)"  : "#e2e8f0",
    text1:   isDark ? "#f1f5f9" : "#0f172a",
    text2:   isDark ? "#94a3b8" : "#475569",
    text3:   isDark ? "#64748b" : "#94a3b8",
    accent:  "#6366f1",
    ok:      "#22c55e",
    warn:    "#f59e0b",
  };

  const containerStyle = {
    background: t.bg, borderRadius:"var(--r2)", padding:"var(--s5)",
    border:`1px solid ${t.border}`, transition:"background .3s, color .3s",
  };

  return (
    <div className="card">
      <h2 className="card-title">🌓 Dark / Light Theme Switcher</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Intuit.</strong> Theme toggle with localStorage persistence and OS preference detection.
      </p>

      <div style={containerStyle}>
        {/* Toggle */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"var(--s5)" }}>
          <div>
            <div style={{ fontWeight:700, color:t.text1, marginBottom:2 }}>
              {isDark ? "🌙 Dark Mode" : "☀️ Light Mode"}
            </div>
            <div style={{ fontSize:"var(--xs)", color:t.text3 }}>
              Preference saved to localStorage
            </div>
          </div>
          <button onClick={() => setTheme(isDark ? "light" : "dark")}
            style={{ width:56, height:28, borderRadius:"var(--pill)", border:"none", cursor:"pointer",
              background: isDark ? t.accent : "#cbd5e1", position:"relative", transition:"background .3s" }}>
            <span style={{ position:"absolute", top:4, left: isDark ? 30 : 4, width:20, height:20,
              borderRadius:"50%", background:"#fff", transition:"left .3s", display:"flex",
              alignItems:"center", justifyContent:"center", fontSize:11 }}>
              {isDark ? "🌙" : "☀️"}
            </span>
          </button>
        </div>

        {/* Demo: Cards */}
        <div style={{ marginBottom:"var(--s5)" }}>
          <div style={{ fontSize:"var(--xs)", fontWeight:700, color:t.text3, textTransform:"uppercase",
            letterSpacing:".08em", marginBottom:"var(--s3)" }}>Sample Cards</div>
          <div style={{ display:"flex", gap:"var(--s3)", flexWrap:"wrap" }}>
            {[["📊 Revenue","$48,290","+12%",t.ok],["👥 Users","1,284","+5%",t.accent],["⚠️ Errors","23","-8%",t.warn]].map(([l,v,c,col])=>(
              <div key={l} style={{ flex:1, minWidth:120, background:t.surface, border:`1px solid ${t.border}`,
                borderRadius:"var(--r2)", padding:"var(--s3)", transition:"background .3s" }}>
                <div style={{ fontSize:"var(--xs)", color:t.text3, marginBottom:"var(--s1)" }}>{l}</div>
                <div style={{ fontSize:"var(--lg)", fontWeight:800, color:t.text1 }}>{v}</div>
                <div style={{ fontSize:"var(--xs)", color:col, fontWeight:700 }}>{c}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Demo: Button group */}
        <div style={{ marginBottom:"var(--s5)" }}>
          <div style={{ fontSize:"var(--xs)", fontWeight:700, color:t.text3, textTransform:"uppercase",
            letterSpacing:".08em", marginBottom:"var(--s3)" }}>Button Group</div>
          <div style={{ display:"flex", gap:"var(--s2)", flexWrap:"wrap" }}>
            {["Primary","Secondary","Danger","Ghost"].map((label,i) => (
              <button key={label} style={{ padding:"var(--s2) var(--s4)", borderRadius:"var(--r2)",
                border:`1px solid ${i===0?t.accent:i===2?"var(--err)":t.border}`,
                background: i===0?t.accent:i===2?"var(--err)":"transparent",
                color: i===0||i===2?"#fff":t.text1, cursor:"pointer", fontSize:"var(--sm)",
                fontFamily:"var(--font)", transition:"all .2s" }}>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Demo: Data table */}
        <div>
          <div style={{ fontSize:"var(--xs)", fontWeight:700, color:t.text3, textTransform:"uppercase",
            letterSpacing:".08em", marginBottom:"var(--s3)" }}>Data Table</div>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"var(--sm)" }}>
            <thead>
              <tr style={{ borderBottom:`1px solid ${t.border}` }}>
                {["Name","Role","Score","Status"].map(h=>(
                  <th key={h} style={{ padding:"var(--s2) var(--s3)", textAlign:"left",
                    color:t.text3, fontWeight:600, fontSize:"var(--xs)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SAMPLE_DATA.map(row=>(
                <tr key={row.name} style={{ borderBottom:`1px solid ${t.border}` }}>
                  <td style={{ padding:"var(--s2) var(--s3)", color:t.text1, fontWeight:500 }}>{row.name}</td>
                  <td style={{ padding:"var(--s2) var(--s3)", color:t.text2 }}>{row.role}</td>
                  <td style={{ padding:"var(--s2) var(--s3)", color: row.score>=80?t.ok:t.warn, fontWeight:700 }}>{row.score}</td>
                  <td style={{ padding:"var(--s2) var(--s3)" }}>
                    <span style={{ fontSize:"var(--xs)", padding:"2px 8px", borderRadius:"var(--pill)",
                      background: row.status==="Active"?`${t.ok}22`:`${t.warn}22`,
                      color: row.status==="Active"?t.ok:t.warn, fontWeight:700 }}>{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
