/**
 * PROBLEM 101 — Regex Tester
 * Asked at: Google, Atlassian, GitHub
 */
import { useState, useMemo } from "react";

const QUICK_PATTERNS = [
  { label:"Email",    pattern:"[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}" },
  { label:"URL",      pattern:"https?:\\/\\/[\\w\\-]+(\\.[\\w\\-]+)+[/#?]?.*" },
  { label:"Phone",    pattern:"\\+?[1-9]\\d{1,14}" },
  { label:"IPv4",     pattern:"(\\d{1,3}\\.){3}\\d{1,3}" },
  { label:"Date",     pattern:"\\d{4}-\\d{2}-\\d{2}" },
  { label:"Hex Color","pattern":"#[0-9a-fA-F]{3,6}" },
];

const INIT_TEST = `Hello World! Contact us at support@example.com or sales@company.org
Visit https://www.example.com or http://docs.site.io/guide
Phone: +1-555-0100 or +44 20 7946 0958
IP: 192.168.1.1 and 10.0.0.255
Date: 2026-05-08, Color: #6366f1 or #fff`;

export default function RegexTester() {
  const [pattern, setPattern] = useState("[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}");
  const [flags, setFlags]     = useState({ g:true, i:false, m:false, s:false });
  const [testStr, setTestStr] = useState(INIT_TEST);

  const flagStr = Object.entries(flags).filter(([,v])=>v).map(([k])=>k).join("");

  const result = useMemo(() => {
    if (!pattern) return { matches:[], error:null, highlighted:"" };
    try {
      const re = new RegExp(pattern, flagStr);
      const matches = [];
      let m;
      const reG = new RegExp(pattern, flagStr.includes("g") ? flagStr : flagStr+"g");
      while ((m = reG.exec(testStr)) !== null) {
        matches.push({ full:m[0], index:m.index, groups:m.slice(1) });
        if (!flagStr.includes("g")) break;
      }
      // Build highlighted HTML
      let highlighted = "";
      let last = 0;
      const reH = new RegExp(pattern, flagStr.includes("g") ? flagStr : flagStr+"g");
      testStr.replace(reH, (match, ...args) => {
        const offset = args[args.length-2];
        highlighted += escHtml(testStr.slice(last, offset));
        highlighted += `<mark style="background:rgba(245,158,11,.35);color:var(--warn);border-radius:2px;padding:0 1px">${escHtml(match)}</mark>`;
        last = offset + match.length;
        return match;
      });
      highlighted += escHtml(testStr.slice(last));
      return { matches, error:null, highlighted };
    } catch(e) {
      return { matches:[], error:e.message, highlighted:escHtml(testStr) };
    }
  }, [pattern, flagStr, testStr]);

  const escHtml = (s) => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\n/g,"<br/>");

  return (
    <div className="card">
      <h2 className="card-title">🔍 Regex Tester</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Atlassian, GitHub.</strong> Interactive regex tester with match highlighting, groups panel, and flag toggles.
      </p>

      {/* Quick patterns */}
      <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s4)", flexWrap:"wrap" }}>
        {QUICK_PATTERNS.map(p=>(
          <button key={p.label} className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }}
            onClick={()=>setPattern(p.pattern)}>{p.label}</button>
        ))}
      </div>

      {/* Pattern input */}
      <div style={{ background:"var(--glass2)", border:`1px solid ${result.error?"var(--err)":"var(--gb)"}`,
        borderRadius:"var(--r2)", padding:"var(--s3)", marginBottom:"var(--s3)",
        display:"flex", gap:"var(--s3)", alignItems:"center", flexWrap:"wrap" }}>
        <span style={{ color:"var(--t3)", fontFamily:"var(--mono)" }}>/</span>
        <input className="input" style={{ flex:1, fontFamily:"var(--mono)", fontSize:"var(--sm)",
          background:"transparent", border:"none", outline:"none", padding:0 }}
          value={pattern} onChange={e=>setPattern(e.target.value)}
          placeholder="Enter regex pattern..." />
        <span style={{ color:"var(--t3)", fontFamily:"var(--mono)" }}>/{flagStr}</span>
        <div style={{ display:"flex", gap:"var(--s2)" }}>
          {Object.keys(flags).map(f=>(
            <button key={f} onClick={()=>setFlags(fl=>({...fl,[f]:!fl[f]}))}
              style={{ width:28, height:28, borderRadius:"var(--r1)", border:`1px solid ${flags[f]?"var(--a)":"var(--gb)"}`,
                background:flags[f]?"var(--abg)":"transparent", cursor:"pointer",
                color:flags[f]?"var(--a2)":"var(--t3)", fontFamily:"var(--mono)",
                fontSize:"var(--xs)", fontWeight:700 }}>{f}</button>
          ))}
        </div>
      </div>
      {result.error && <div style={{ color:"var(--err)", fontSize:"var(--xs)", marginBottom:"var(--s3)" }}>⚠️ {result.error}</div>}

      <div style={{ display:"flex", gap:"var(--s4)", flexWrap:"wrap" }}>
        {/* Test string */}
        <div style={{ flex:2, minWidth:280 }}>
          <div className="label" style={{ marginBottom:"var(--s2)" }}>Test String</div>
          <textarea className="textarea" style={{ minHeight:160, fontFamily:"var(--mono)", fontSize:13 }}
            value={testStr} onChange={e=>setTestStr(e.target.value)} />
          <div className="label" style={{ margin:"var(--s3) 0 var(--s2)" }}>Highlighted Matches</div>
          <div style={{ background:"#0a0c1a", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
            padding:"var(--s3)", fontFamily:"var(--mono)", fontSize:13, lineHeight:1.8,
            minHeight:80, color:"var(--t2)" }}
            dangerouslySetInnerHTML={{ __html:result.highlighted }} />
        </div>

        {/* Match list */}
        <div style={{ flex:1, minWidth:200 }}>
          <div className="label" style={{ marginBottom:"var(--s2)" }}>
            Matches ({result.matches.length})
          </div>
          {result.matches.length === 0 ? (
            <div style={{ color:"var(--t3)", fontSize:"var(--xs)", padding:"var(--s3)" }}>No matches found</div>
          ) : (
            <div style={{ maxHeight:300, overflowY:"auto" }}>
              {result.matches.map((m,i)=>(
                <div key={i} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
                  borderRadius:"var(--r1)", padding:"var(--s2) var(--s3)", marginBottom:"var(--s2)" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:2 }}>
                    <span style={{ fontSize:"var(--xs)", color:"var(--warn)", fontWeight:700 }}>Match {i+1}</span>
                    <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>@{m.index}</span>
                  </div>
                  <code style={{ fontSize:"var(--xs)", color:"var(--ok)", wordBreak:"break-all" }}>{m.full}</code>
                  {m.groups.filter(Boolean).length > 0 && (
                    <div style={{ marginTop:"var(--s1)" }}>
                      {m.groups.filter(Boolean).map((g,gi)=>(
                        <div key={gi} style={{ fontSize:"var(--xs)", color:"var(--info)" }}>
                          Group {gi+1}: <code>{g}</code>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
          <div style={{ marginTop:"var(--s3)", fontSize:"var(--xs)", color:"var(--t3)" }}>
            {result.matches.length > 0 && `First match at index ${result.matches[0].index}`}
          </div>
        </div>
      </div>
    </div>
  );
}
