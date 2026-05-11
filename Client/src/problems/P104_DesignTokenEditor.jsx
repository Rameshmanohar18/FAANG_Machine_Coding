/**
 * PROBLEM 104 — Design Token Editor
 * Asked at: Google, Atlassian, Figma
 */
import { useState } from "react";

const DEFAULTS = {
  colors: {
    primary:   "#6366f1",
    secondary: "#22c55e",
    danger:    "#ef4444",
    warning:   "#f59e0b",
    surface:   "#1e2235",
    text:      "#f1f5f9",
  },
  spacing: {
    xs:  4,
    sm:  8,
    md:  16,
    lg:  24,
    xl:  32,
    "2xl": 48,
  },
  typography: {
    fontFamily: "Inter, sans-serif",
    fontSizeBase: 14,
    fontSizeLg:   18,
    fontSizeXl:   24,
    lineHeight:   1.6,
    fontWeightBold: 700,
  },
  borderRadius: {
    sm:   4,
    md:   8,
    lg:   12,
    xl:   16,
    full: 9999,
  },
};

export default function DesignTokenEditor() {
  const [tokens, setTokens] = useState(JSON.parse(JSON.stringify(DEFAULTS)));
  const [activeGroup, setActiveGroup] = useState("colors");
  const [copied, setCopied] = useState(false);

  const updateToken = (group, key, value) => {
    setTokens(t => ({ ...t, [group]:{ ...t[group], [key]:value } }));
  };

  const reset = () => setTokens(JSON.parse(JSON.stringify(DEFAULTS)));

  const exportCSS = () => {
    const lines = [":root {"];
    Object.entries(tokens.colors).forEach(([k,v])=>lines.push(`  --color-${k}: ${v};`));
    Object.entries(tokens.spacing).forEach(([k,v])=>lines.push(`  --spacing-${k}: ${v}px;`));
    Object.entries(tokens.typography).forEach(([k,v])=>lines.push(`  --${k}: ${typeof v==="number"?v+"px":v};`));
    Object.entries(tokens.borderRadius).forEach(([k,v])=>lines.push(`  --radius-${k}: ${v}px;`));
    lines.push("}");
    const css = lines.join("\n");
    navigator.clipboard?.writeText(css).catch(()=>{});
    setCopied(true); setTimeout(()=>setCopied(false),2000);
  };

  const t = tokens;

  return (
    <div className="card">
      <h2 className="card-title">🎨 Design Token Editor</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Atlassian, Figma.</strong> Visual editor for design tokens (colors, spacing, typography) with live preview.
      </p>

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        {/* Editor */}
        <div style={{ flex:1, minWidth:280 }}>
          <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s4)", flexWrap:"wrap" }}>
            {Object.keys(tokens).map(g=>(
              <button key={g} className={`btn btn-sm ${activeGroup===g?"btn-primary":"btn-ghost"}`}
                onClick={()=>setActiveGroup(g)} style={{ textTransform:"capitalize" }}>{g}</button>
            ))}
            <button className="btn btn-ghost btn-sm" style={{ marginLeft:"auto" }} onClick={reset}>Reset</button>
            <button className="btn btn-ghost btn-sm" onClick={exportCSS}>
              {copied?"✓ Copied!":"Export CSS"}
            </button>
          </div>

          {activeGroup==="colors" && (
            <div style={{ display:"flex", flexDirection:"column", gap:"var(--s3)" }}>
              {Object.entries(tokens.colors).map(([key,val])=>(
                <div key={key} style={{ display:"flex", alignItems:"center", gap:"var(--s3)" }}>
                  <input type="color" value={val} onChange={e=>updateToken("colors",key,e.target.value)}
                    style={{ width:40, height:40, borderRadius:"var(--r1)", border:"none", cursor:"pointer", padding:2 }} />
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:2 }}>--color-{key}</div>
                    <input className="input" style={{ fontSize:"var(--xs)", padding:"4px 8px" }}
                      value={val} onChange={e=>updateToken("colors",key,e.target.value)} />
                  </div>
                  <div style={{ width:32, height:32, borderRadius:"var(--r1)", background:val, flexShrink:0 }} />
                </div>
              ))}
            </div>
          )}

          {activeGroup==="spacing" && (
            <div style={{ display:"flex", flexDirection:"column", gap:"var(--s3)" }}>
              {Object.entries(tokens.spacing).map(([key,val])=>(
                <div key={key} style={{ display:"flex", alignItems:"center", gap:"var(--s3)" }}>
                  <span style={{ fontSize:"var(--xs)", color:"var(--t3)", minWidth:60, fontFamily:"var(--mono)" }}>--spacing-{key}</span>
                  <input type="range" min={0} max={96} value={val}
                    onChange={e=>updateToken("spacing",key,+e.target.value)} style={{ flex:1 }} />
                  <span style={{ fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--ok)", minWidth:40 }}>{val}px</span>
                  <div style={{ height:8, background:"var(--a)", borderRadius:2, width:val, maxWidth:96, flexShrink:0 }} />
                </div>
              ))}
            </div>
          )}

          {activeGroup==="typography" && (
            <div style={{ display:"flex", flexDirection:"column", gap:"var(--s3)" }}>
              {Object.entries(tokens.typography).map(([key,val])=>(
                <div key={key} style={{ display:"flex", alignItems:"center", gap:"var(--s3)" }}>
                  <span style={{ fontSize:"var(--xs)", color:"var(--t3)", minWidth:120, fontFamily:"var(--mono)" }}>{key}</span>
                  {typeof val==="number" ? (
                    <input type="number" className="input" style={{ width:80, fontSize:"var(--xs)", padding:"4px 8px" }}
                      value={val} onChange={e=>updateToken("typography",key,+e.target.value)} />
                  ) : (
                    <input className="input" style={{ flex:1, fontSize:"var(--xs)", padding:"4px 8px" }}
                      value={val} onChange={e=>updateToken("typography",key,e.target.value)} />
                  )}
                </div>
              ))}
            </div>
          )}

          {activeGroup==="borderRadius" && (
            <div style={{ display:"flex", flexDirection:"column", gap:"var(--s3)" }}>
              {Object.entries(tokens.borderRadius).map(([key,val])=>(
                <div key={key} style={{ display:"flex", alignItems:"center", gap:"var(--s3)" }}>
                  <span style={{ fontSize:"var(--xs)", color:"var(--t3)", minWidth:80, fontFamily:"var(--mono)" }}>--radius-{key}</span>
                  <input type="range" min={0} max={32} value={Math.min(val,32)}
                    onChange={e=>updateToken("borderRadius",key,+e.target.value)} style={{ flex:1 }} />
                  <span style={{ fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--ok)", minWidth:40 }}>{val}px</span>
                  <div style={{ width:32, height:32, background:"var(--a)", borderRadius:Math.min(val,16), flexShrink:0 }} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Live Preview */}
        <div style={{ flex:1, minWidth:260 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Live Preview</div>
          <div style={{ background:t.colors.surface, borderRadius:t.borderRadius.lg,
            padding:t.spacing.lg, border:"1px solid rgba(255,255,255,.1)" }}>
            <h3 style={{ color:t.colors.text, fontFamily:t.typography.fontFamily,
              fontSize:t.typography.fontSizeLg, fontWeight:t.typography.fontWeightBold,
              marginBottom:t.spacing.md, lineHeight:t.typography.lineHeight }}>
              Component Preview
            </h3>
            <p style={{ color:t.colors.text, fontFamily:t.typography.fontFamily,
              fontSize:t.typography.fontSizeBase, lineHeight:t.typography.lineHeight,
              marginBottom:t.spacing.md, opacity:.7 }}>
              This preview updates in real-time as you edit tokens.
            </p>
            <div style={{ display:"flex", gap:t.spacing.sm, flexWrap:"wrap", marginBottom:t.spacing.md }}>
              {[["primary","Primary"],["secondary","Success"],["danger","Danger"],["warning","Warning"]].map(([k,l])=>(
                <button key={k} style={{ padding:`${t.spacing.xs}px ${t.spacing.md}px`,
                  borderRadius:t.borderRadius.md, border:"none", cursor:"pointer",
                  background:t.colors[k], color:"#fff", fontFamily:t.typography.fontFamily,
                  fontSize:t.typography.fontSizeBase, fontWeight:t.typography.fontWeightBold }}>
                  {l}
                </button>
              ))}
            </div>
            <div style={{ display:"flex", gap:t.spacing.sm }}>
              {[t.borderRadius.sm,t.borderRadius.md,t.borderRadius.lg,t.borderRadius.xl].map((r,i)=>(
                <div key={i} style={{ width:40, height:40, background:t.colors.primary,
                  borderRadius:r, opacity:.8 }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
