/**
 * PROBLEM 102 — JSON Formatter & Validator
 * Asked at: Google, Atlassian, Postman
 */
import { useState, useMemo } from "react";

const SAMPLE_JSON = `{
  "user": {
    "id": 42,
    "name": "Alice Chen",
    "email": "alice@example.com",
    "roles": ["admin", "editor"],
    "active": true,
    "score": 98.5,
    "address": null
  },
  "meta": {
    "version": "2.1.0",
    "timestamp": "2026-05-08T09:00:00Z"
  }
}`;

function TreeNode({ data, depth = 0, path = "" }) {
  const [collapsed, setCollapsed] = useState(depth > 2);
  const indent = depth * 16;

  if (data === null) return <span style={{ color:"var(--err)" }}>null</span>;
  if (typeof data === "boolean") return <span style={{ color:"var(--warn)" }}>{String(data)}</span>;
  if (typeof data === "number")  return <span style={{ color:"var(--info)" }}>{data}</span>;
  if (typeof data === "string")  return <span style={{ color:"var(--ok)" }}>"{data}"</span>;

  const isArray  = Array.isArray(data);
  const entries  = isArray ? data.map((v,i)=>[i,v]) : Object.entries(data);
  const open     = isArray ? "[" : "{";
  const close    = isArray ? "]" : "}";

  return (
    <span>
      <button onClick={()=>setCollapsed(c=>!c)}
        style={{ background:"none", border:"none", cursor:"pointer", color:"var(--a2)",
          fontFamily:"var(--mono)", fontSize:12, padding:"0 2px" }}>
        {collapsed ? "▶" : "▼"}
      </button>
      <span style={{ color:"var(--t3)" }}>{open}</span>
      {collapsed ? (
        <span style={{ color:"var(--t3)", cursor:"pointer" }} onClick={()=>setCollapsed(false)}>
          {entries.length} {isArray?"items":"keys"}
        </span>
      ) : (
        <div style={{ paddingLeft:indent+16 }}>
          {entries.map(([k,v],i)=>(
            <div key={k} style={{ lineHeight:1.8 }}>
              {!isArray && <span style={{ color:"var(--info)" }}>"{k}"</span>}
              {!isArray && <span style={{ color:"var(--t3)" }}>: </span>}
              <TreeNode data={v} depth={depth+1} path={`${path}.${k}`} />
              {i < entries.length-1 && <span style={{ color:"var(--t3)" }}>,</span>}
            </div>
          ))}
        </div>
      )}
      <span style={{ color:"var(--t3)" }}>{close}</span>
    </span>
  );
}

export default function JSONFormatter() {
  const [input, setInput]   = useState(SAMPLE_JSON);
  const [mode, setMode]     = useState("formatted"); // formatted | minified | tree
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    try {
      const parsed = JSON.parse(input);
      return { parsed, error:null,
        formatted: JSON.stringify(parsed, null, 2),
        minified:  JSON.stringify(parsed) };
    } catch(e) {
      const match = e.message.match(/position (\d+)/);
      const pos   = match ? parseInt(match[1]) : null;
      const line  = pos !== null ? input.slice(0,pos).split("\n").length : null;
      return { parsed:null, error:e.message, line, formatted:"", minified:"" };
    }
  }, [input]);

  const copy = () => {
    const text = mode==="minified" ? result.minified : result.formatted;
    navigator.clipboard?.writeText(text).catch(()=>{});
    setCopied(true); setTimeout(()=>setCopied(false),2000);
  };

  const syntaxHighlight = (json) => {
    return json
      .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
      .replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, (match) => {
        let cls = "var(--info)"; // number
        if (/^"/.test(match)) {
          cls = /:$/.test(match) ? "var(--info)" : "var(--ok)"; // key vs string
        } else if (/true|false/.test(match)) cls = "var(--warn)";
        else if (/null/.test(match)) cls = "var(--err)";
        return `<span style="color:${cls}">${match}</span>`;
      });
  };

  return (
    <div className="card">
      <h2 className="card-title">📋 JSON Formatter & Validator</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Atlassian, Postman.</strong> Paste JSON for validation, formatting, tree view, and syntax highlighting.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        <div style={{ display:"flex", gap:"var(--s2)" }}>
          {["formatted","minified","tree"].map(m=>(
            <button key={m} className={`btn btn-sm ${mode===m?"btn-primary":"btn-ghost"}`}
              onClick={()=>setMode(m)} style={{ textTransform:"capitalize" }}>{m}</button>
          ))}
        </div>
        <button className="btn btn-ghost btn-sm" style={{ marginLeft:"auto" }} onClick={copy}
          disabled={!!result.error}>{copied?"✓ Copied":"Copy"}</button>
      </div>

      <div style={{ display:"flex", gap:"var(--s4)", flexWrap:"wrap" }}>
        {/* Input */}
        <div style={{ flex:1, minWidth:260 }}>
          <div className="label" style={{ marginBottom:"var(--s2)" }}>Input JSON</div>
          <textarea className="textarea" style={{ minHeight:320, fontFamily:"var(--mono)", fontSize:12,
            border:`1px solid ${result.error?"var(--err)":"var(--gb)"}` }}
            value={input} onChange={e=>setInput(e.target.value)} />
          {result.error && (
            <div style={{ color:"var(--err)", fontSize:"var(--xs)", marginTop:"var(--s2)" }}>
              ⚠️ {result.error}
              {result.line && ` (line ${result.line})`}
            </div>
          )}
          {!result.error && (
            <div style={{ color:"var(--ok)", fontSize:"var(--xs)", marginTop:"var(--s2)" }}>
              ✓ Valid JSON · {JSON.stringify(result.parsed).length} chars
            </div>
          )}
        </div>

        {/* Output */}
        <div style={{ flex:1, minWidth:260 }}>
          <div className="label" style={{ marginBottom:"var(--s2)" }}>
            {mode==="tree" ? "Tree View" : mode==="minified" ? "Minified" : "Formatted"}
          </div>
          {result.error ? (
            <div style={{ background:"rgba(239,68,68,.08)", border:"1px solid var(--err)",
              borderRadius:"var(--r2)", padding:"var(--s4)", color:"var(--err)", fontSize:"var(--sm)" }}>
              Invalid JSON — fix errors to see output
            </div>
          ) : mode === "tree" ? (
            <div style={{ background:"#0a0c1a", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
              padding:"var(--s4)", fontFamily:"var(--mono)", fontSize:12, minHeight:320,
              overflowY:"auto", lineHeight:1.8 }}>
              <TreeNode data={result.parsed} />
            </div>
          ) : (
            <div style={{ background:"#0a0c1a", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
              padding:"var(--s4)", fontFamily:"var(--mono)", fontSize:12, minHeight:320,
              overflowY:"auto", whiteSpace:"pre-wrap", wordBreak:"break-all", lineHeight:1.6 }}
              dangerouslySetInnerHTML={{ __html: syntaxHighlight(mode==="minified"?result.minified:result.formatted) }} />
          )}
        </div>
      </div>
    </div>
  );
}
