/**
 * PROBLEM 118 — Deployment Tracker
 * Asked at: Google, Atlassian, GitHub
 */
import { useState } from "react";

const ENVS = ["Dev","Staging","UAT","Production"];
const STATUS_COLOR = { Deployed:"var(--ok)", "In Progress":"var(--info)", Failed:"var(--err)", "Not Deployed":"var(--t3)" };

const INIT_DEPLOYMENTS = {
  Dev:        { version:"v2.4.1", deployTime:"2026-05-08 09:15", deployedBy:"CI/CD Bot", status:"Deployed",      changelog:["Fix login bug","Add dark mode","Update deps"] },
  Staging:    { version:"v2.4.0", deployTime:"2026-05-07 14:30", deployedBy:"Alice Chen", status:"Deployed",     changelog:["Refactor auth","New dashboard","API v2"] },
  UAT:        { version:"v2.3.5", deployTime:"2026-05-06 11:00", deployedBy:"Bob Patel",  status:"Deployed",     changelog:["Performance fixes","Bug fixes"] },
  Production: { version:"v2.3.4", deployTime:"2026-05-05 16:45", deployedBy:"Carol Davis",status:"Deployed",     changelog:["Security patch","Minor fixes"] },
};

export default function DeploymentTracker() {
  const [deployments, setDeployments] = useState(INIT_DEPLOYMENTS);
  const [deploying, setDeploying]     = useState(null);
  const [selectedEnv, setSelectedEnv] = useState(null);
  const [rollbackConfirm, setRollbackConfirm] = useState(null);

  const deployToNext = (envIdx) => {
    const fromEnv = ENVS[envIdx];
    const toEnv   = ENVS[envIdx+1];
    if (!toEnv) return;
    const fromDep = deployments[fromEnv];
    setDeploying(toEnv);
    setDeployments(d=>({ ...d, [toEnv]:{ ...d[toEnv], status:"In Progress" } }));
    setTimeout(()=>{
      const success = Math.random() > 0.2;
      setDeployments(d=>({ ...d, [toEnv]:{
        version:fromDep.version,
        deployTime:new Date().toLocaleString(),
        deployedBy:"You",
        status:success?"Deployed":"Failed",
        changelog:fromDep.changelog,
      }}));
      setDeploying(null);
    }, 2500);
  };

  const rollback = (env) => {
    setDeployments(d=>({ ...d, [env]:{ ...d[env],
      version:`v${(parseFloat(d[env].version.slice(1))-0.1).toFixed(1)}`,
      deployTime:new Date().toLocaleString(),
      deployedBy:"You (rollback)",
      status:"Deployed",
    }}));
    setRollbackConfirm(null);
  };

  return (
    <div className="card">
      <h2 className="card-title">🚀 Deployment Tracker</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Atlassian, GitHub.</strong> Environment-by-environment deployment status with rollback simulation.
      </p>

      {/* Pipeline */}
      <div style={{ display:"flex", gap:"var(--s3)", alignItems:"center", marginBottom:"var(--s5)",
        overflowX:"auto", padding:"var(--s2) 0" }}>
        {ENVS.map((env,i)=>{
          const dep = deployments[env];
          const canDeploy = i < ENVS.length-1 && dep.status==="Deployed" && deployments[ENVS[i+1]]?.status!=="In Progress";
          return (
            <div key={env} style={{ display:"flex", alignItems:"center", gap:"var(--s3)" }}>
              <div onClick={()=>setSelectedEnv(selectedEnv===env?null:env)}
                style={{ background:"var(--glass2)", border:`2px solid ${STATUS_COLOR[dep.status]}`,
                  borderRadius:"var(--r2)", padding:"var(--s4)", minWidth:160, cursor:"pointer",
                  transition:"all .2s" }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s2)" }}>
                  <span style={{ fontWeight:700, color:"var(--t1)", fontSize:"var(--sm)" }}>{env}</span>
                  <span style={{ fontSize:"var(--xs)", fontWeight:700, color:STATUS_COLOR[dep.status],
                    border:`1px solid ${STATUS_COLOR[dep.status]}`, borderRadius:"var(--pill)", padding:"1px 7px" }}>
                    {dep.status}
                  </span>
                </div>
                <div style={{ fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--a2)", fontWeight:700, marginBottom:"var(--s1)" }}>
                  {dep.version}
                </div>
                <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{dep.deployedBy}</div>
                {dep.status==="In Progress" && (
                  <div style={{ display:"flex", alignItems:"center", gap:"var(--s2)", marginTop:"var(--s2)" }}>
                    <span className="spinner" style={{ width:12,height:12,borderWidth:1.5 }} />
                    <span style={{ fontSize:"var(--xs)", color:"var(--info)" }}>Deploying...</span>
                  </div>
                )}
                {canDeploy && (
                  <button className="btn btn-primary btn-sm" style={{ width:"100%", marginTop:"var(--s3)", fontSize:"var(--xs)" }}
                    onClick={e=>{e.stopPropagation();deployToNext(i);}}>
                    Deploy to {ENVS[i+1]} →
                  </button>
                )}
                {dep.status==="Failed" && (
                  <button className="btn btn-sm" style={{ width:"100%", marginTop:"var(--s3)", fontSize:"var(--xs)",
                    background:"var(--err)", color:"#fff", border:"none" }}
                    onClick={e=>{e.stopPropagation();deployToNext(i);}}>
                    🔄 Retry
                  </button>
                )}
              </div>
              {i < ENVS.length-1 && (
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:2 }}>
                  <div style={{ width:32, height:2, background:dep.status==="Deployed"?"var(--ok)":"var(--gb)" }} />
                  <div style={{ width:0, height:0, borderTop:"5px solid transparent",
                    borderBottom:"5px solid transparent",
                    borderLeft:`8px solid ${dep.status==="Deployed"?"var(--ok)":"var(--gb)"}` }} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Detail panel */}
      {selectedEnv && (
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)", padding:"var(--s4)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s4)" }}>
            <div>
              <div style={{ fontWeight:700, color:"var(--t1)", marginBottom:"var(--s1)" }}>{selectedEnv} Environment</div>
              <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
                Deployed: {deployments[selectedEnv].deployTime}
              </div>
            </div>
            <div style={{ display:"flex", gap:"var(--s2)" }}>
              {rollbackConfirm===selectedEnv ? (
                <>
                  <button className="btn btn-sm" style={{ background:"var(--err)", color:"#fff", border:"none", fontSize:"var(--xs)" }}
                    onClick={()=>rollback(selectedEnv)}>Confirm Rollback</button>
                  <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }}
                    onClick={()=>setRollbackConfirm(null)}>Cancel</button>
                </>
              ) : (
                <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)", color:"var(--warn)" }}
                  onClick={()=>setRollbackConfirm(selectedEnv)}>↩ Rollback</button>
              )}
              <button className="btn btn-ghost btn-sm" onClick={()=>setSelectedEnv(null)}>✕</button>
            </div>
          </div>
          <div className="label" style={{ marginBottom:"var(--s2)" }}>Changelog</div>
          {deployments[selectedEnv].changelog.map((c,i)=>(
            <div key={i} style={{ fontSize:"var(--xs)", color:"var(--t2)", padding:"var(--s1) 0",
              borderBottom:"1px solid var(--gb)" }}>• {c}</div>
          ))}
        </div>
      )}
    </div>
  );
}
