/**
 * PROBLEM 90 — OAuth App Consent Screen
 * Asked at: Google, Intuit, Atlassian
 */
import { useState } from "react";

const APP = {
  name:"DevTrack Pro",
  icon:"🚀",
  publisher:"DevTrack Inc.",
  redirectUri:"https://devtrack.io/callback",
  verified:true,
};

const SCOPES = [
  { id:"profile",  name:"View your profile",          desc:"Access your name, email, and profile picture.", risk:"low"    },
  { id:"projects", name:"Read your projects",          desc:"View all projects and tasks you have access to.", risk:"low"  },
  { id:"issues",   name:"Create and edit issues",      desc:"Create, update, and close issues on your behalf.", risk:"medium" },
  { id:"repos",    name:"Access repositories",         desc:"Read and write access to your code repositories.", risk:"high"   },
  { id:"admin",    name:"Manage organisation settings",desc:"Full admin access to your organisation settings.", risk:"high"   },
];

const ACCOUNTS = [
  { id:1, name:"Alice Chen",  email:"alice@corp.com",  avatar:"👩‍💻" },
  { id:2, name:"Bob Patel",   email:"bob@corp.com",    avatar:"👨‍💼" },
];

const RISK_COLOR = { low:"var(--ok)", medium:"var(--warn)", high:"var(--err)" };

export default function OAuthConsentScreen() {
  const [expanded, setExpanded]   = useState(new Set());
  const [account, setAccount]     = useState(1);
  const [showSwitch, setShowSwitch] = useState(false);
  const [phase, setPhase]         = useState("consent"); // consent | approved | denied

  const toggleExpand = (id) => setExpanded(e => { const n=new Set(e); n.has(id)?n.delete(id):n.add(id); return n; });

  const authCode = "auth_" + Math.random().toString(36).slice(2,10);
  const user = ACCOUNTS.find(a=>a.id===account);

  if (phase === "approved") {
    return (
      <div className="card" style={{ textAlign:"center" }}>
        <div style={{ fontSize:64, marginBottom:"var(--s4)" }}>✅</div>
        <h2 style={{ color:"var(--ok)", marginBottom:"var(--s3)" }}>Authorization Granted</h2>
        <p style={{ color:"var(--t2)", marginBottom:"var(--s4)" }}>
          <strong>{APP.name}</strong> has been authorized to access your account.
        </p>
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
          padding:"var(--s4)", marginBottom:"var(--s4)", textAlign:"left" }}>
          <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s2)" }}>Authorization Code (mock)</div>
          <code style={{ fontSize:"var(--xs)", color:"var(--ok)", wordBreak:"break-all" }}>{authCode}</code>
          <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginTop:"var(--s2)" }}>
            Redirecting to: {APP.redirectUri}?code={authCode}
          </div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={()=>setPhase("consent")}>← Back to Consent</button>
      </div>
    );
  }

  if (phase === "denied") {
    return (
      <div className="card" style={{ textAlign:"center" }}>
        <div style={{ fontSize:64, marginBottom:"var(--s4)" }}>🚫</div>
        <h2 style={{ color:"var(--err)", marginBottom:"var(--s3)" }}>Authorization Denied</h2>
        <p style={{ color:"var(--t2)", marginBottom:"var(--s4)" }}>
          You denied access to <strong>{APP.name}</strong>. You can close this window.
        </p>
        <button className="btn btn-ghost btn-sm" onClick={()=>setPhase("consent")}>← Back to Consent</button>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="card-title">🔐 OAuth App Consent Screen</h2>
      <p style={{ marginBottom:"var(--s5)" }}>
        <strong>Asked at Google, Intuit, Atlassian.</strong> Simulated OAuth authorization page with scope review and approval/denial flow.
      </p>

      <div style={{ maxWidth:480, margin:"0 auto" }}>
        {/* App info */}
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
          padding:"var(--s5)", marginBottom:"var(--s4)", textAlign:"center" }}>
          <div style={{ fontSize:48, marginBottom:"var(--s3)" }}>{APP.icon}</div>
          <div style={{ fontWeight:800, fontSize:"var(--lg)", color:"var(--t1)", marginBottom:"var(--s1)" }}>
            {APP.name}
          </div>
          <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s2)" }}>
            by {APP.publisher}
            {APP.verified && <span style={{ marginLeft:"var(--s2)", color:"var(--ok)" }}>✓ Verified</span>}
          </div>
          <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
            Redirect: <code style={{ color:"var(--a2)" }}>{APP.redirectUri}</code>
          </div>
        </div>

        {/* Account switcher */}
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
          padding:"var(--s3)", marginBottom:"var(--s4)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ display:"flex", gap:"var(--s3)", alignItems:"center" }}>
              <span style={{ fontSize:24 }}>{user?.avatar}</span>
              <div>
                <div style={{ fontWeight:600, color:"var(--t1)", fontSize:"var(--sm)" }}>{user?.name}</div>
                <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{user?.email}</div>
              </div>
            </div>
            <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }}
              onClick={()=>setShowSwitch(v=>!v)}>Switch account</button>
          </div>
          {showSwitch && (
            <div style={{ marginTop:"var(--s3)", borderTop:"1px solid var(--gb)", paddingTop:"var(--s3)" }}>
              {ACCOUNTS.map(a=>(
                <button key={a.id} onClick={()=>{setAccount(a.id);setShowSwitch(false);}}
                  style={{ width:"100%", display:"flex", gap:"var(--s3)", alignItems:"center",
                    padding:"var(--s2) var(--s3)", borderRadius:"var(--r1)", border:"none",
                    background:account===a.id?"var(--abg)":"transparent", cursor:"pointer",
                    fontFamily:"var(--font)", marginBottom:4 }}>
                  <span>{a.avatar}</span>
                  <div style={{ textAlign:"left" }}>
                    <div style={{ fontSize:"var(--xs)", color:"var(--t1)", fontWeight:600 }}>{a.name}</div>
                    <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{a.email}</div>
                  </div>
                  {account===a.id && <span style={{ marginLeft:"auto", color:"var(--ok)" }}>✓</span>}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Scopes */}
        <div style={{ marginBottom:"var(--s5)" }}>
          <div style={{ fontSize:"var(--sm)", color:"var(--t2)", marginBottom:"var(--s3)" }}>
            <strong style={{ color:"var(--t1)" }}>{APP.name}</strong> is requesting access to:
          </div>
          {SCOPES.map(scope=>(
            <div key={scope.id} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
              borderRadius:"var(--r2)", padding:"var(--s3)", marginBottom:"var(--s2)" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
                cursor:"pointer" }} onClick={()=>toggleExpand(scope.id)}>
                <div style={{ display:"flex", gap:"var(--s3)", alignItems:"center" }}>
                  <span style={{ width:8, height:8, borderRadius:"50%", background:RISK_COLOR[scope.risk],
                    flexShrink:0, display:"inline-block" }} />
                  <span style={{ fontSize:"var(--sm)", color:"var(--t1)", fontWeight:500 }}>{scope.name}</span>
                </div>
                <span style={{ color:"var(--t3)", fontSize:12 }}>{expanded.has(scope.id)?"▲":"▼"}</span>
              </div>
              {expanded.has(scope.id) && (
                <div style={{ marginTop:"var(--s2)", paddingLeft:"var(--s5)", fontSize:"var(--xs)", color:"var(--t3)" }}>
                  {scope.desc}
                  {scope.risk==="high" && (
                    <div style={{ color:"var(--err)", marginTop:"var(--s1)", fontWeight:700 }}>
                      ⚠️ High risk — grants significant access
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display:"flex", gap:"var(--s3)" }}>
          <button className="btn btn-ghost btn-sm" style={{ flex:1 }} onClick={()=>setPhase("denied")}>
            Deny
          </button>
          <button className="btn btn-primary" style={{ flex:2 }} onClick={()=>setPhase("approved")}>
            Allow {APP.name}
          </button>
        </div>
        <div style={{ fontSize:"var(--xs)", color:"var(--t3)", textAlign:"center", marginTop:"var(--s3)" }}>
          By clicking Allow, you agree to the Terms of Service and Privacy Policy.
        </div>
      </div>
    </div>
  );
}
