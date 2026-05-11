/**
 * PROBLEM 71 — Multi-Step Onboarding Wizard
 * Asked at: Intuit, ServiceNow, Altimetrik
 */
import { useState } from "react";

const STEPS = ["Profile Setup","Preferences","Integrations","Review & Confirm"];

const INTEGRATIONS = ["Slack","GitHub","Jira","Google Drive","Salesforce","Zoom"];

export default function OnboardingWizard() {
  const [step, setStep]     = useState(0);
  const [done, setDone]     = useState(false);
  const [errors, setErrors] = useState({});

  const [profile, setProfile] = useState({ name:"", email:"", role:"", company:"" });
  const [prefs, setPrefs]     = useState({ theme:"dark", notifications:true, language:"English", timezone:"UTC" });
  const [integrations, setIntegrations] = useState(new Set());

  const validate = () => {
    const e = {};
    if (step === 0) {
      if (!profile.name.trim())    e.name    = "Name is required";
      if (!profile.email.trim())   e.email   = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(profile.email)) e.email = "Invalid email";
      if (!profile.role.trim())    e.role    = "Role is required";
      if (!profile.company.trim()) e.company = "Company is required";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validate()) setStep(s => s + 1); };
  const back = () => { setErrors({}); setStep(s => s - 1); };
  const finish = () => setDone(true);
  const restart = () => { setStep(0); setDone(false); setErrors({});
    setProfile({ name:"", email:"", role:"", company:"" });
    setPrefs({ theme:"dark", notifications:true, language:"English", timezone:"UTC" });
    setIntegrations(new Set()); };

  const toggleIntegration = (name) => {
    setIntegrations(s => { const n = new Set(s); n.has(name) ? n.delete(name) : n.add(name); return n; });
  };

  if (done) {
    return (
      <div className="card" style={{ textAlign:"center" }}>
        <div style={{ fontSize:64, marginBottom:"var(--s4)" }}>🎉</div>
        <h2 style={{ color:"var(--ok)", marginBottom:"var(--s3)" }}>You're all set!</h2>
        <p style={{ color:"var(--t2)", marginBottom:"var(--s5)" }}>
          Welcome, {profile.name}! Your account has been configured.
        </p>
        <button className="btn btn-ghost btn-sm" onClick={restart}>↩ Start Over</button>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="card-title">🚀 Multi-Step Onboarding Wizard</h2>
      <p style={{ marginBottom:"var(--s5)" }}>
        <strong>Asked at Intuit, ServiceNow, Altimetrik.</strong> 4-step guided wizard with field validation, back navigation, and review screen.
      </p>

      {/* Step indicator */}
      <div style={{ display:"flex", alignItems:"center", marginBottom:"var(--s6)" }}>
        {STEPS.map((s, i) => (
          <div key={s} style={{ display:"flex", alignItems:"center", flex: i < STEPS.length-1 ? 1 : "none" }}>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"var(--s1)" }}>
              <div style={{ width:32, height:32, borderRadius:"50%", display:"flex", alignItems:"center",
                justifyContent:"center", fontWeight:800, fontSize:"var(--sm)",
                background: i < step ? "var(--ok)" : i === step ? "var(--a)" : "var(--glass2)",
                border: `2px solid ${i < step ? "var(--ok)" : i === step ? "var(--a)" : "var(--gb)"}`,
                color: i <= step ? "#fff" : "var(--t3)", transition:"all .3s" }}>
                {i < step ? "✓" : i + 1}
              </div>
              <span style={{ fontSize:"var(--xs)", color: i === step ? "var(--a2)" : "var(--t3)",
                fontWeight: i === step ? 700 : 400, whiteSpace:"nowrap" }}>{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div style={{ flex:1, height:2, background: i < step ? "var(--ok)" : "var(--gb)",
                margin:"0 var(--s2)", marginBottom:"var(--s4)", transition:"background .3s" }} />
            )}
          </div>
        ))}
      </div>

      {/* Step content */}
      <div style={{ minHeight:260 }}>
        {step === 0 && (
          <div style={{ display:"flex", flexDirection:"column", gap:"var(--s4)" }}>
            <div className="label">Profile Setup</div>
            {[["name","Full Name","text"],["email","Work Email","email"],["role","Job Title","text"],["company","Company","text"]].map(([k,ph,type])=>(
              <div key={k} className="form-row">
                <label className="label">{ph}</label>
                <input className="input" type={type} placeholder={ph}
                  value={profile[k]} onChange={e=>setProfile(p=>({...p,[k]:e.target.value}))} />
                {errors[k] && <div style={{ color:"var(--err)", fontSize:"var(--xs)", marginTop:4 }}>⚠️ {errors[k]}</div>}
              </div>
            ))}
          </div>
        )}

        {step === 1 && (
          <div style={{ display:"flex", flexDirection:"column", gap:"var(--s4)" }}>
            <div className="label">Preferences</div>
            <div className="form-row">
              <label className="label">Theme</label>
              <div style={{ display:"flex", gap:"var(--s3)" }}>
                {["dark","light"].map(t=>(
                  <button key={t} className={`btn btn-sm ${prefs.theme===t?"btn-primary":"btn-ghost"}`}
                    onClick={()=>setPrefs(p=>({...p,theme:t}))}>
                    {t==="dark"?"🌙 Dark":"☀️ Light"}
                  </button>
                ))}
              </div>
            </div>
            <div className="form-row">
              <label className="label">Language</label>
              <select className="select" value={prefs.language} onChange={e=>setPrefs(p=>({...p,language:e.target.value}))}>
                {["English","Spanish","French","German","Japanese"].map(l=><option key={l}>{l}</option>)}
              </select>
            </div>
            <div className="form-row">
              <label className="label">Timezone</label>
              <select className="select" value={prefs.timezone} onChange={e=>setPrefs(p=>({...p,timezone:e.target.value}))}>
                {["UTC","UTC+5:30","UTC-5","UTC-8","UTC+9"].map(z=><option key={z}>{z}</option>)}
              </select>
            </div>
            <label style={{ display:"flex", alignItems:"center", gap:"var(--s3)", cursor:"pointer" }}>
              <input type="checkbox" checked={prefs.notifications}
                onChange={e=>setPrefs(p=>({...p,notifications:e.target.checked}))} />
              <span style={{ fontSize:"var(--sm)", color:"var(--t1)" }}>Enable email notifications</span>
            </label>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="label" style={{ marginBottom:"var(--s3)" }}>Connect Integrations (optional)</div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))", gap:"var(--s3)" }}>
              {INTEGRATIONS.map(name => {
                const active = integrations.has(name);
                return (
                  <button key={name} onClick={()=>toggleIntegration(name)}
                    style={{ padding:"var(--s3)", borderRadius:"var(--r2)", cursor:"pointer",
                      border:`2px solid ${active?"var(--ok)":"var(--gb)"}`,
                      background: active?"rgba(34,197,94,.1)":"var(--glass2)",
                      color: active?"var(--ok)":"var(--t1)", fontFamily:"var(--font)",
                      fontWeight: active?700:400, transition:"all .2s" }}>
                    {active?"✓ ":""}{name}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="label" style={{ marginBottom:"var(--s4)" }}>Review & Confirm</div>
            <div style={{ display:"flex", flexDirection:"column", gap:"var(--s3)" }}>
              {[["Name",profile.name],["Email",profile.email],["Role",profile.role],["Company",profile.company],
                ["Theme",prefs.theme],["Language",prefs.language],["Timezone",prefs.timezone],
                ["Notifications",prefs.notifications?"Enabled":"Disabled"],
                ["Integrations",integrations.size>0?[...integrations].join(", "):"None"]].map(([k,v])=>(
                <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"var(--s2) 0",
                  borderBottom:"1px solid var(--gb)", fontSize:"var(--sm)" }}>
                  <span style={{ color:"var(--t3)" }}>{k}</span>
                  <span style={{ color:"var(--t1)", fontWeight:500 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div style={{ display:"flex", justifyContent:"space-between", marginTop:"var(--s5)" }}>
        <button className="btn btn-ghost btn-sm" onClick={back} disabled={step===0}>← Back</button>
        {step < STEPS.length - 1 ? (
          <button className="btn btn-primary" onClick={next}>Next →</button>
        ) : (
          <button className="btn btn-primary" onClick={finish}>🎉 Finish</button>
        )}
      </div>
    </div>
  );
}
