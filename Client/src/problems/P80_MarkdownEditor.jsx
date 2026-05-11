/**
 * PROBLEM 80 — Markdown Editor with Preview
 * Asked at: GitHub, Atlassian, Notion
 */
import { useState, useRef } from "react";

const INIT_MD = `# Welcome to Markdown Editor

## Features
- **Bold text** and _italic text_
- \`inline code\` and code blocks
- [Links](https://example.com)
- Lists and headings

## Code Example
\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}
\`\`\`

## Table
| Name  | Role     | Score |
|-------|----------|-------|
| Alice | Engineer | 95    |
| Bob   | Designer | 88    |

> This is a blockquote with important information.

---
Start editing to see live preview!
`;

function parseMarkdown(md) {
  let html = md
    .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
    // code blocks
    .replace(/```[\w]*\n([\s\S]*?)```/g, (_,c)=>`<pre style="background:#0a0c1a;padding:12px;border-radius:6px;overflow-x:auto;border:1px solid rgba(255,255,255,.1)"><code style="color:#a5f3fc;font-size:12px">${c}</code></pre>`)
    // headings
    .replace(/^### (.+)$/gm,"<h3 style='color:var(--t1);margin:12px 0 6px'>$1</h3>")
    .replace(/^## (.+)$/gm,"<h2 style='color:var(--t1);margin:16px 0 8px;border-bottom:1px solid var(--gb);padding-bottom:6px'>$1</h2>")
    .replace(/^# (.+)$/gm,"<h1 style='color:var(--a2);margin:0 0 12px;font-size:1.6em'>$1</h1>")
    // bold/italic
    .replace(/\*\*(.+?)\*\*/g,"<strong style='color:var(--t1)'>$1</strong>")
    .replace(/_(.+?)_/g,"<em style='color:var(--t2)'>$1</em>")
    // inline code
    .replace(/`([^`]+)`/g,"<code style='background:rgba(99,102,241,.2);color:var(--a2);padding:1px 5px;border-radius:3px;font-size:.9em'>$1</code>")
    // links
    .replace(/\[(.+?)\]\((.+?)\)/g,"<a href='$2' style='color:var(--a2)' target='_blank'>$1</a>")
    // blockquote
    .replace(/^&gt; (.+)$/gm,"<blockquote style='border-left:3px solid var(--a);padding:4px 12px;margin:8px 0;color:var(--t2);background:var(--glass2);border-radius:0 4px 4px 0'>$1</blockquote>")
    // hr
    .replace(/^---$/gm,"<hr style='border:none;border-top:1px solid var(--gb);margin:16px 0'>")
    // table
    .replace(/^\|(.+)\|$/gm, (row) => {
      const cells = row.split("|").filter(Boolean).map(c=>c.trim());
      return `<tr>${cells.map(c=>`<td style='padding:6px 12px;border:1px solid var(--gb)'>${c}</td>`).join("")}</tr>`;
    })
    // lists
    .replace(/^- (.+)$/gm,"<li style='color:var(--t2);margin:2px 0;padding-left:4px'>$1</li>")
    // wrap consecutive li
    .replace(/(<li[^>]*>.*<\/li>\n?)+/g, m=>`<ul style='padding-left:20px;margin:8px 0'>${m}</ul>`)
    // wrap consecutive tr
    .replace(/(<tr>.*<\/tr>\n?)+/g, m=>`<table style='border-collapse:collapse;width:100%;margin:12px 0'>${m}</table>`)
    // paragraphs
    .replace(/^(?!<[a-z]).+$/gm, line => line.trim() ? `<p style='color:var(--t2);margin:6px 0;line-height:1.6'>${line}</p>` : "");
  return html;
}

export default function MarkdownEditor() {
  const [md, setMd]           = useState(INIT_MD);
  const [theme, setTheme]     = useState("dark");
  const [copied, setCopied]   = useState(false);
  const textareaRef           = useRef(null);

  const insertFormat = (before, after="") => {
    const ta = textareaRef.current;
    if (!ta) return;
    const { selectionStart:s, selectionEnd:e } = ta;
    const selected = md.slice(s,e);
    const newMd = md.slice(0,s) + before + selected + after + md.slice(e);
    setMd(newMd);
  };

  const words = md.trim().split(/\s+/).filter(Boolean).length;
  const chars = md.length;

  const copyMd = () => { navigator.clipboard?.writeText(md).catch(()=>{}); setCopied(true); setTimeout(()=>setCopied(false),2000); };

  const downloadMd = () => {
    const blob = new Blob([md],{type:"text/markdown"});
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a"); a.href=url; a.download="document.md"; a.click();
    URL.revokeObjectURL(url);
  };

  const TOOLBAR = [
    ["H1","# ",""],["H2","## ",""],["B","**","**"],["I","_","_"],
    ["Code","`","`"],["Link","[","](url)"],["List","- ",""],
  ];

  return (
    <div className="card">
      <h2 className="card-title">📝 Markdown Editor with Preview</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at GitHub, Atlassian, Notion.</strong> Split-pane markdown editor with live preview and export.
      </p>

      {/* Toolbar */}
      <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s3)", flexWrap:"wrap", alignItems:"center" }}>
        {TOOLBAR.map(([l,b,a]) => (
          <button key={l} className="btn btn-ghost btn-sm"
            style={{ minWidth:32, fontWeight:l==="B"?800:l==="I"?400:600, fontStyle:l==="I"?"italic":"normal" }}
            onClick={()=>insertFormat(b,a)}>{l}</button>
        ))}
        <div style={{ marginLeft:"auto", display:"flex", gap:"var(--s2)" }}>
          <button className={`btn btn-sm ${theme==="dark"?"btn-primary":"btn-ghost"}`} onClick={()=>setTheme("dark")}>🌙</button>
          <button className={`btn btn-sm ${theme==="light"?"btn-primary":"btn-ghost"}`} onClick={()=>setTheme("light")}>☀️</button>
          <button className="btn btn-ghost btn-sm" onClick={copyMd}>{copied?"✓ Copied":"Copy MD"}</button>
          <button className="btn btn-ghost btn-sm" onClick={downloadMd}>⬇ .md</button>
        </div>
      </div>

      <div style={{ display:"flex", gap:"var(--s4)", flexWrap:"wrap" }}>
        {/* Editor */}
        <div style={{ flex:1, minWidth:280 }}>
          <div className="label" style={{ marginBottom:"var(--s2)" }}>Editor</div>
          <textarea ref={textareaRef} className="textarea"
            style={{ width:"100%", minHeight:400, fontFamily:"var(--mono)", fontSize:13, lineHeight:1.6,
              background: theme==="light"?"#f8fafc":"#0a0c1a",
              color: theme==="light"?"#0f172a":"#c9d1d9",
              border:"1px solid var(--gb)", resize:"vertical" }}
            value={md} onChange={e=>setMd(e.target.value)} />
        </div>

        {/* Preview */}
        <div style={{ flex:1, minWidth:280 }}>
          <div className="label" style={{ marginBottom:"var(--s2)" }}>Preview</div>
          <div style={{ minHeight:400, padding:"var(--s4)", background:"var(--glass2)",
            border:"1px solid var(--gb)", borderRadius:"var(--r2)", overflowY:"auto",
            lineHeight:1.6 }}
            dangerouslySetInnerHTML={{ __html: parseMarkdown(md) }} />
        </div>
      </div>

      <div style={{ display:"flex", gap:"var(--s4)", marginTop:"var(--s3)", fontSize:"var(--xs)", color:"var(--t3)" }}>
        <span>{words} words</span>
        <span>{chars} characters</span>
        <span>{md.split("\n").length} lines</span>
      </div>
    </div>
  );
}
