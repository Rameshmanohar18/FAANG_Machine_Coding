/**
 * PROBLEM 105 — Accessibility Checker
 * Asked at: Google, Atlassian, HP
 */
import { useState, useMemo } from "react";

const SAMPLE_HTML = `<html lang="en">
<head><title>My Page</title></head>
<body>
  <img src="hero.jpg">
  <img src="logo.png" alt="Company Logo">
  <input type="text" placeholder="Enter name">
  <input type="email" id="email" placeholder="Email">
  <label for="email">Email Address</label>
  <button>Click me</button>
  <button aria-label="Close dialog">X</button>
  <div onclick="doSomething()">Click this div</div>
  <a href="#">Read more</a>
  <a href="/about">About Us</a>
  <h1>Main Title</h1>
  <h3>Skipped H2</h3>
  <p style="color:#aaa;background:#fff">Low contrast text</p>
  <form>
    <input type="password">
    <select><option>Choose</option></select>
  </form>
</body>
</html>`;

const RULES = [
  { id:"img-alt",      name:"Images must have alt text",          severity:"Error",   check:(html)=>{
    const imgs = [...html.matchAll(/<img[^>]*>/gi)];
    return imgs.filter(m=>!/alt\s*=/i.test(m[0])).map(m=>({ element:m[0].slice(0,60), line:getLine(html,m.index) }));
  }},
  { id:"input-label",  name:"Inputs must have associated labels", severity:"Error",   check:(html)=>{
    const inputs = [...html.matchAll(/<input[^>]*>/gi)];
    return inputs.filter(m=>{
      const hasId = /id\s*=\s*["']([^"']+)["']/i.exec(m[0]);
      if (!hasId) return true;
      return !new RegExp(`for\\s*=\\s*["']${hasId[1]}["']`,"i").test(html);
    }).map(m=>({ element:m[0].slice(0,60), line:getLine(html,m.index) }));
  }},
  { id:"lang-attr",    name:"HTML element must have lang attribute",severity:"Error",  check:(html)=>{
    return !/<html[^>]*lang\s*=/i.test(html) ? [{ element:"<html>", line:1 }] : [];
  }},
  { id:"empty-button", name:"Buttons must have accessible text",  severity:"Warning", check:(html)=>{
    const btns = [...html.matchAll(/<button[^>]*>([^<]*)<\/button>/gi)];
    return btns.filter(m=>!m[1].trim()&&!/aria-label/i.test(m[0])).map(m=>({ element:m[0].slice(0,60), line:getLine(html,m.index) }));
  }},
  { id:"div-click",    name:"Avoid click handlers on non-interactive elements",severity:"Warning",check:(html)=>{
    const divs = [...html.matchAll(/<div[^>]*onclick[^>]*>/gi)];
    return divs.map(m=>({ element:m[0].slice(0,60), line:getLine(html,m.index) }));
  }},
  { id:"link-text",    name:"Links must have descriptive text",   severity:"Warning", check:(html)=>{
    const links = [...html.matchAll(/<a[^>]*>([^<]*)<\/a>/gi)];
    return links.filter(m=>["read more","click here","here","more"].includes(m[1].trim().toLowerCase()))
      .map(m=>({ element:m[0].slice(0,60), line:getLine(html,m.index) }));
  }},
  { id:"heading-order","name":"Headings must not skip levels",    severity:"Warning", check:(html)=>{
    const headings = [...html.matchAll(/<h([1-6])[^>]*>/gi)].map(m=>+m[1]);
    const issues = [];
    for(let i=1;i<headings.length;i++){
      if(headings[i]-headings[i-1]>1) issues.push({ element:`H${headings[i-1]} → H${headings[i]}`, line:"—" });
    }
    return issues;
  }},
  { id:"select-label", name:"Select elements must have labels",   severity:"Info",    check:(html)=>{
    const selects = [...html.matchAll(/<select[^>]*>/gi)];
    return selects.filter(m=>!/id\s*=/i.test(m[0])).map(m=>({ element:m[0].slice(0,60), line:getLine(html,m.index) }));
  }},
];

const getLine = (html, idx) => html.slice(0,idx).split("\n").length;

const SEV_COLOR = { Error:"var(--err)", Warning:"var(--warn)", Info:"var(--info)" };

export default function AccessibilityChecker() {
  const [html, setHtml]         = useState(SAMPLE_HTML);
  const [checked, setChecked]   = useState(false);
  const [groupBy, setGroupBy]   = useState("severity");

  const issues = useMemo(() => {
    if (!checked) return [];
    return RULES.flatMap(rule =>
      rule.check(html).map(issue => ({ ...issue, rule:rule.name, severity:rule.severity, id:rule.id }))
    );
  }, [html, checked]);

  const grouped = useMemo(() => {
    const g = { Error:[], Warning:[], Info:[] };
    issues.forEach(i => g[i.severity].push(i));
    return g;
  }, [issues]);

  return (
    <div className="card">
      <h2 className="card-title">♿ Accessibility Checker</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Atlassian, HP.</strong> Paste HTML and check WCAG-style accessibility issues with severity levels.
      </p>

      <div style={{ display:"flex", gap:"var(--s4)", flexWrap:"wrap" }}>
        {/* Input */}
        <div style={{ flex:1, minWidth:280 }}>
          <div className="label" style={{ marginBottom:"var(--s2)" }}>HTML Input</div>
          <textarea className="textarea" style={{ minHeight:320, fontFamily:"var(--mono)", fontSize:12 }}
            value={html} onChange={e=>{ setHtml(e.target.value); setChecked(false); }} />
          <button className="btn btn-primary" style={{ marginTop:"var(--s3)", width:"100%" }}
            onClick={()=>setChecked(true)}>
            🔍 Run Accessibility Check
          </button>
        </div>

        {/* Results */}
        <div style={{ flex:1, minWidth:280 }}>
          {checked && (
            <>
              {/* Summary badges */}
              <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)" }}>
                {Object.entries(grouped).map(([sev,list])=>(
                  <div key={sev} style={{ flex:1, background:"var(--glass2)",
                    border:`1px solid ${SEV_COLOR[sev]}`, borderRadius:"var(--r2)",
                    padding:"var(--s3)", textAlign:"center" }}>
                    <div style={{ fontSize:"var(--xl)", fontWeight:800, color:SEV_COLOR[sev] }}>{list.length}</div>
                    <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{sev}s</div>
                  </div>
                ))}
                <div style={{ flex:1, background:"var(--glass2)", border:`1px solid ${issues.length===0?"var(--ok)":"var(--gb)"}`,
                  borderRadius:"var(--r2)", padding:"var(--s3)", textAlign:"center" }}>
                  <div style={{ fontSize:"var(--xl)", fontWeight:800, color:issues.length===0?"var(--ok)":"var(--t1)" }}>
                    {issues.length}
                  </div>
                  <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Total</div>
                </div>
              </div>

              {issues.length === 0 ? (
                <div style={{ textAlign:"center", padding:"var(--s6)", color:"var(--ok)", fontSize:"var(--sm)" }}>
                  ✅ No accessibility issues found!
                </div>
              ) : (
                <div style={{ maxHeight:400, overflowY:"auto" }}>
                  {Object.entries(grouped).map(([sev,list])=>list.length>0&&(
                    <div key={sev} style={{ marginBottom:"var(--s4)" }}>
                      <div style={{ fontSize:"var(--xs)", fontWeight:700, color:SEV_COLOR[sev],
                        textTransform:"uppercase", letterSpacing:".08em", marginBottom:"var(--s2)" }}>
                        {sev}s ({list.length})
                      </div>
                      {list.map((issue,i)=>(
                        <div key={i} style={{ background:"var(--glass2)",
                          border:`1px solid ${SEV_COLOR[sev]}44`,
                          borderLeft:`3px solid ${SEV_COLOR[sev]}`,
                          borderRadius:"var(--r1)", padding:"var(--s3)", marginBottom:"var(--s2)" }}>
                          <div style={{ fontWeight:600, color:"var(--t1)", fontSize:"var(--xs)", marginBottom:"var(--s1)" }}>
                            {issue.rule}
                          </div>
                          <code style={{ fontSize:"var(--xs)", color:"var(--t3)", display:"block",
                            overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                            {issue.element}
                          </code>
                          {issue.line !== "—" && (
                            <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginTop:2 }}>Line {issue.line}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
          {!checked && (
            <div style={{ textAlign:"center", padding:"var(--s8)", color:"var(--t3)", fontSize:"var(--sm)" }}>
              Click "Run Accessibility Check" to analyse your HTML
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
