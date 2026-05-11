/**
 * PROBLEM 87 — Two-Factor Authentication Setup
 * Asked at: Google, Palo Alto Networks, Intuit
 */
import { useState } from "react";

const MOCK_OTP = "847291";
const BACKUP_CODES = ["A1B2-C3D4","E5F6-G7H8","I9J0-K1L2","M3N4-O5P6","Q7R8-S9T0","U1V2-W3X4"];

const STEPS = ["Select Method","Setup","Verify OTP","Backup Codes"];

export default function TwoFactorAuth() {
  const [step, setStep]       = useState(0);
  const [method, setMethod]   = useState("app");
  const [phone, setPhone]     = useState("");
  const [email, setEmail]     = useState("");
  const [otp, setOtp]         = useState(["","","","","",""]);
  const [otpError, setOtpError] = useState("");
  const [copied, setCopied]   = useState(false);
  const [done, setDone]       = useState(false);

  const handleOtpChange = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const newOtp = [...otp];
    newOtp[i] = val;
    setOtp(newOtp);
    if (val && i < 5) document.getElementById(`otp-${i+1}`)?.focus();
  };

  const verifyOtp = () => {
    const entered = otp.join("");
    if (entered === MOCK_OTP) { setOtpError(""); setStep(3); }
    else setOtpError("Incorrect code. Try: " + MOCK_OTP);
  };

  const copyAll = () => {
    navigator.clipboard?.writeText(BACKUP_CODES.join("\n")).catch(()=>{});
    setCopied(true); setTimeout(()=>setCopied(false),2000);
  };

  if (done) {
    return (
      <div className="card" style={{ textAlign:"center" }}>
        <div style={{ fontSize:64, marginBottom:"var(--s4)" }}>🔐</div>
        <h2 style={{ color:"var(--ok)", marginBottom:"var(--s3)" }}>2FA Enabled!</h2>
        <p style={{ color:"var(--t2)", marginBottom:"var(--s5)" }}>
          Your account is now protected with two-factor authentication via <strong>{method==="app"?"Authenticator App":method==="sms"?"SMS":method==="email"?"Email":""}</strong>.
        </p>
        <div style={{ display:"flex", gap:"var(--s3)", justifyContent:"center" }}>
          <span style={{ background:"var(--ok-bg,rgba(34,197,94,.1))", border:"1px solid var(--ok)",
            borderRadius:"var(--pill)", padding:"var(--s2) var(--s4)", color:"var(--ok)", fontWeight:700 }}>
            ✓ 2FA Active
          </span>
          <button className="btn btn-ghost btn-sm" onClick={()=>{setStep(0);setDone(false);setOtp(["","","","","",""]);setOtpError("");}}>
            Reconfigure
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="card-title">🔑 Two-Factor Authentication Setup</h2>
      <p style={{ marginBottom:"var(--s5)" }}>
        <strong>Asked at Google, Palo Alto Networks, Intuit.</strong> Step-by-step 2FA enrollment wizard with QR code mock and OTP verification.
      </p>

      {/* Step indicator */}
      <div style={{ display:"flex", alignItems:"center", marginBottom:"var(--s6)" }}>
        {STEPS.map((s,i)=>(
          <div key={s} style={{ display:"flex", alignItems:"center", flex:i<STEPS.length-1?1:"none" }}>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:"var(--s1)" }}>
              <div style={{ width:28, height:28, borderRadius:"50%", display:"flex", alignItems:"center",
                justifyContent:"center", fontWeight:800, fontSize:"var(--xs)",
                background:i<step?"var(--ok)":i===step?"var(--a)":"var(--glass2)",
                border:`2px solid ${i<step?"var(--ok)":i===step?"var(--a)":"var(--gb)"}`,
                color:i<=step?"#fff":"var(--t3)" }}>
                {i<step?"✓":i+1}
              </div>
              <span style={{ fontSize:"var(--xs)", color:i===step?"var(--a2)":"var(--t3)", whiteSpace:"nowrap" }}>{s}</span>
            </div>
            {i<STEPS.length-1&&<div style={{ flex:1, height:2, background:i<step?"var(--ok)":"var(--gb)", margin:"0 var(--s2)", marginBottom:"var(--s4)" }}/>}
          </div>
        ))}
      </div>

      {/* Step 0: Select method */}
      {step===0 && (
        <div>
          <div className="label" style={{ marginBottom:"var(--s4)" }}>Choose your 2FA method</div>
          <div style={{ display:"flex", flexDirection:"column", gap:"var(--s3)", marginBottom:"var(--s5)" }}>
            {[["app","📱 Authenticator App","Use Google Authenticator, Authy, or similar"],
              ["sms","📲 SMS",              "Receive a code via text message"],
              ["email","📧 Email",          "Receive a code via email"]].map(([val,label,desc])=>(
              <button key={val} onClick={()=>setMethod(val)}
                style={{ padding:"var(--s4)", borderRadius:"var(--r2)", textAlign:"left", cursor:"pointer",
                  border:`2px solid ${method===val?"var(--a)":"var(--gb)"}`,
                  background:method===val?"var(--abg)":"var(--glass2)", fontFamily:"var(--font)" }}>
                <div style={{ fontWeight:700, color:method===val?"var(--a2)":"var(--t1)", marginBottom:"var(--s1)" }}>{label}</div>
                <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{desc}</div>
              </button>
            ))}
          </div>
          <button className="btn btn-primary" onClick={()=>setStep(1)}>Next →</button>
        </div>
      )}

      {/* Step 1: Setup */}
      {step===1 && (
        <div>
          {method==="app" && (
            <div style={{ textAlign:"center" }}>
              <div className="label" style={{ marginBottom:"var(--s4)" }}>Scan this QR code with your authenticator app</div>
              {/* Mock QR code as SVG */}
              <svg width="160" height="160" viewBox="0 0 160 160" style={{ margin:"0 auto var(--s4)", display:"block",
                border:"8px solid #fff", borderRadius:"var(--r1)" }}>
                {Array.from({length:10},(_,r)=>Array.from({length:10},(_,c)=>(
                  <rect key={`${r}-${c}`} x={c*16} y={r*16} width={14} height={14}
                    fill={(r+c)%3===0||(r*c)%5===0?"#000":"#fff"} />
                )))}
              </svg>
              <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s4)" }}>
                Or enter manually: <code style={{ color:"var(--a2)" }}>JBSWY3DPEHPK3PXP</code>
              </div>
            </div>
          )}
          {method==="sms" && (
            <div className="form-row" style={{ marginBottom:"var(--s5)" }}>
              <label className="label">Phone Number</label>
              <input className="input" type="tel" placeholder="+1 555 000 0000"
                value={phone} onChange={e=>setPhone(e.target.value)} />
            </div>
          )}
          {method==="email" && (
            <div className="form-row" style={{ marginBottom:"var(--s5)" }}>
              <label className="label">Email Address</label>
              <input className="input" type="email" placeholder="you@example.com"
                value={email} onChange={e=>setEmail(e.target.value)} />
            </div>
          )}
          <div style={{ display:"flex", gap:"var(--s3)" }}>
            <button className="btn btn-ghost btn-sm" onClick={()=>setStep(0)}>← Back</button>
            <button className="btn btn-primary" onClick={()=>setStep(2)}>Send Code →</button>
          </div>
        </div>
      )}

      {/* Step 2: Verify OTP */}
      {step===2 && (
        <div>
          <div className="label" style={{ marginBottom:"var(--s2)" }}>Enter the 6-digit code</div>
          <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s4)" }}>
            (Hint: the code is <strong style={{ color:"var(--a2)" }}>{MOCK_OTP}</strong>)
          </div>
          <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", justifyContent:"center" }}>
            {otp.map((d,i)=>(
              <input key={i} id={`otp-${i}`} type="text" inputMode="numeric" maxLength={1}
                value={d} onChange={e=>handleOtpChange(i,e.target.value)}
                style={{ width:48, height:56, textAlign:"center", fontSize:24, fontWeight:800,
                  background:"var(--glass2)", border:`2px solid ${otpError?"var(--err)":d?"var(--a)":"var(--gb)"}`,
                  borderRadius:"var(--r2)", color:"var(--t1)", fontFamily:"var(--mono)",
                  outline:"none" }} />
            ))}
          </div>
          {otpError && <div style={{ color:"var(--err)", fontSize:"var(--xs)", textAlign:"center", marginBottom:"var(--s3)" }}>{otpError}</div>}
          <div style={{ display:"flex", gap:"var(--s3)", justifyContent:"center" }}>
            <button className="btn btn-ghost btn-sm" onClick={()=>setStep(1)}>← Back</button>
            <button className="btn btn-primary" onClick={verifyOtp} disabled={otp.join("").length<6}>Verify →</button>
          </div>
        </div>
      )}

      {/* Step 3: Backup codes */}
      {step===3 && (
        <div>
          <div className="label" style={{ marginBottom:"var(--s2)" }}>Save your backup codes</div>
          <p style={{ fontSize:"var(--sm)", color:"var(--t2)", marginBottom:"var(--s4)" }}>
            Store these codes safely. Each can be used once if you lose access to your authenticator.
          </p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"var(--s2)", marginBottom:"var(--s4)" }}>
            {BACKUP_CODES.map(code=>(
              <div key={code} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
                borderRadius:"var(--r1)", padding:"var(--s2) var(--s3)", textAlign:"center",
                fontFamily:"var(--mono)", fontSize:"var(--sm)", color:"var(--t1)", fontWeight:700 }}>
                {code}
              </div>
            ))}
          </div>
          <div style={{ display:"flex", gap:"var(--s3)" }}>
            <button className="btn btn-ghost btn-sm" onClick={copyAll}>{copied?"✓ Copied!":"Copy All"}</button>
            <button className="btn btn-primary" onClick={()=>setDone(true)}>✓ I've saved these codes</button>
          </div>
        </div>
      )}
    </div>
  );
}
