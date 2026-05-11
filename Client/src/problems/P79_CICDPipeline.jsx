/**
 * PROBLEM 79 — CI/CD Pipeline Visualiser
 * Asked at: Google, Atlassian, GitHub
 */
import { useState, useEffect, useRef } from "react";

const BRANCHES = ["main","feature/auth","fix/login-bug","release/v2.1"];

const INIT_STAGES = [
  { id:"checkout", label:"Checkout",    icon:"📥", status:"passed",  duration:"0:08", deps:[]           },
  { id:"install",  label:"Install Deps",icon:"📦", status:"passed",  duration:"1:23", deps:["checkout"] },
  { id:"lint",     label:"Lint",        icon:"🔍", status:"passed",  duration:"0:45", deps:["install"]  },
  { id:"test",     label:"Unit Tests",  icon:"🧪", status:"passed",  duration:"2:10", deps:["install"]  },
  { id:"build",    label:"Build",       icon:"🔨", status:"passed",  duration:"3:42", deps:["lint","test"]},
  { id:"e2e",      label:"E2E Tests",   icon:"🤖", status:"failed",  duration:"1:55", deps:["build"]    },
  { id:"deploy",   label:"Deploy",      icon:"🚀", status:"pending", duration:"—",    deps:["e2e"]      },
];

const STATUS_COLOR = { passed:"var(--ok)", failed:"var(--err)", running:"var(--info)", pending:"var(--t3)" };
const STATUS_ICON  = { passed:"✓", failed:"✗", running:"⟳", pending:"○" };

const MOCK_LOGS = {
  checkout: ["Cloning repository...", "Checked out branch main", "✓ Done in 8s"],
  install:  ["npm install", "added 1247 packages", "✓ Done in 83s"],
  lint:     ["Running ESLint...", "Checking 142 files", "✓ No errors found"],
  test:     ["Running Jest...", "Test Suites: 24 passed", "Tests: 187 passed", "✓ Coverage: 84%"],
  build:    ["Compiling TypeScript...", "Bundling with Webpack...", "Bundle size: 342KB", "✓ Build successful"],
  e2e:      ["Starting Cypress...", "Running 45 tests...", "✗ FAILED: login_spec.cy.js", "  Expected 'Dashboard' but got 'Error'", "✗ 3 tests failed"],
  deploy:   ["Waiting for E2E to pass..."],
};

export default function CICDPipeline() {
  const [stages, setStages]     = useState(INIT_STAGES);
  const [branch, setBranch]     = useState("main");
  const [selected, setSelected] = useState("e2e");
  const [running, setRunning]   = useState(false);
  const [logLines, setLogLines] = useState([]);
  const runRef                  = useRef(null);

  const retryStage = (id) => {
    setStages(ss => ss.map(s => s.id===id ? { ...s, status:"running" } : s));
    setTimeout(() => {
      setStages(ss => ss.map(s => s.id===id ? { ...s, status:"passed", duration:"2:01" } :
        s.id==="deploy" ? { ...s, status:"running" } : s));
      setTimeout(() => {
        setStages(ss => ss.map(s => s.id==="deploy" ? { ...s, status:"passed", duration:"1:12" } : s));
      }, 2000);
    }, 3000);
  };

  const triggerPipeline = () => {
    setRunning(true);
    const order = ["checkout","install","lint","test","build","e2e","deploy"];
    setStages(ss => ss.map(s => ({ ...s, status:"pending", duration:"—" })));
    order.forEach((id, i) => {
      setTimeout(() => {
        setStages(ss => ss.map(s => s.id===id ? { ...s, status:"running" } : s));
        setTimeout(() => {
          setStages(ss => ss.map(s => s.id===id ? { ...s, status: id==="e2e"?"failed":"passed",
            duration:`${Math.floor(Math.random()*3)+1}:${String(Math.floor(Math.random()*60)).padStart(2,"0")}` } : s));
          if (i === order.length-1) setRunning(false);
        }, 1500);
      }, i * 2000);
    });
  };

  useEffect(() => {
    const stage = stages.find(s=>s.id===selected);
    if (!stage) return;
    const logs = MOCK_LOGS[selected] || [];
    setLogLines([]);
    logs.forEach((line,i) => setTimeout(()=>setLogLines(ls=>[...ls,line]), i*100));
  }, [selected]);

  const totalDuration = stages.filter(s=>s.duration!=="—").reduce((sum,s)=>{
    const [m,sec] = s.duration.split(":").map(Number);
    return sum + m*60 + sec;
  }, 0);
  const fmtTotal = `${Math.floor(totalDuration/60)}:${String(totalDuration%60).padStart(2,"0")}`;

  return (
    <div className="card">
      <h2 className="card-title">🔄 CI/CD Pipeline Visualiser</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Atlassian, GitHub.</strong> Visual pipeline with live stage status updates and log streaming.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        <select className="select" style={{ width:"auto" }} value={branch} onChange={e=>setBranch(e.target.value)}>
          {BRANCHES.map(b=><option key={b}>{b}</option>)}
        </select>
        <button className="btn btn-primary btn-sm" onClick={triggerPipeline} disabled={running}>
          {running ? <><span className="spinner" style={{ width:12,height:12,borderWidth:1.5 }} /> Running...</> : "▶ Run Pipeline"}
        </button>
        <span style={{ fontSize:"var(--xs)", color:"var(--t3)", marginLeft:"auto" }}>
          Total: {fmtTotal}
        </span>
      </div>

      {/* Pipeline stages */}
      <div style={{ display:"flex", gap:"var(--s2)", alignItems:"center", marginBottom:"var(--s5)",
        overflowX:"auto", padding:"var(--s2) 0" }}>
        {stages.map((stage, i) => (
          <div key={stage.id} style={{ display:"flex", alignItems:"center", gap:"var(--s2)" }}>
            <div onClick={()=>setSelected(stage.id)}
              style={{ background:"var(--glass2)", border:`2px solid ${selected===stage.id?"var(--a)":STATUS_COLOR[stage.status]}`,
                borderRadius:"var(--r2)", padding:"var(--s3)", minWidth:100, cursor:"pointer",
                textAlign:"center", transition:"all .2s" }}>
              <div style={{ fontSize:20, marginBottom:"var(--s1)" }}>{stage.icon}</div>
              <div style={{ fontSize:"var(--xs)", fontWeight:700, color:"var(--t1)", marginBottom:2 }}>{stage.label}</div>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"var(--s1)" }}>
                <span style={{ fontSize:12, color:STATUS_COLOR[stage.status], fontWeight:800 }}>
                  {STATUS_ICON[stage.status]}
                </span>
                <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{stage.duration}</span>
              </div>
              {stage.status==="running" && <span className="spinner" style={{ width:12,height:12,borderWidth:1.5,marginTop:4 }} />}
              {stage.status==="failed" && (
                <button className="btn btn-sm" style={{ marginTop:"var(--s2)", fontSize:"var(--xs)", padding:"2px 8px",
                  background:"var(--err)", color:"#fff", border:"none", width:"100%" }}
                  onClick={e=>{e.stopPropagation();retryStage(stage.id);}}>Retry</button>
              )}
            </div>
            {i < stages.length-1 && (
              <div style={{ width:24, height:2, background: stages[i+1].status!=="pending"?"var(--ok)":"var(--gb)",
                flexShrink:0, transition:"background .3s" }} />
            )}
          </div>
        ))}
      </div>

      {/* Log panel */}
      {selected && (
        <div>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>
            {stages.find(s=>s.id===selected)?.icon} {stages.find(s=>s.id===selected)?.label} — Logs
          </div>
          <div style={{ background:"#0a0c1a", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
            padding:"var(--s4)", height:160, overflowY:"auto", fontFamily:"var(--mono)", fontSize:12 }}>
            {logLines.map((line,i) => (
              <div key={i} style={{ padding:"1px 0",
                color: line.startsWith("✗")?"var(--err)":line.startsWith("✓")?"var(--ok)":"var(--t2)" }}>
                {line}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
