/**
 * PROBLEM 112 — Video Call Lobby
 * Asked at: Google, Microsoft, Zoom
 */
import { useState, useEffect, useRef } from "react";

const PARTICIPANTS = [
  { id:1, name:"Alice Chen",  avatar:"👩‍💻", status:"joined",  muted:false, videoOn:true  },
  { id:2, name:"Bob Patel",   avatar:"👨‍💼", status:"waiting", muted:true,  videoOn:false },
  { id:3, name:"Carol Davis", avatar:"👩‍🎨", status:"joined",  muted:false, videoOn:true  },
  { id:4, name:"Dave Kim",    avatar:"👨‍💻", status:"waiting", muted:false, videoOn:true  },
];

const MIC_LEVELS = [0.1,0.3,0.6,0.8,0.5,0.2,0.7,0.9,0.4,0.3];

export default function VideoCallLobby() {
  const [phase, setPhase]       = useState("lobby"); // lobby | call
  const [muted, setMuted]       = useState(false);
  const [videoOn, setVideoOn]   = useState(true);
  const [participants, setParticipants] = useState(PARTICIPANTS);
  const [duration, setDuration] = useState(0);
  const [micLevel, setMicLevel] = useState(0);
  const [micIdx, setMicIdx]     = useState(0);
  const timerRef                = useRef(null);
  const micRef                  = useRef(null);

  useEffect(() => {
    if (phase === "call") {
      timerRef.current = setInterval(()=>setDuration(d=>d+1), 1000);
      micRef.current   = setInterval(()=>setMicIdx(i=>(i+1)%MIC_LEVELS.length), 200);
    }
    return () => { clearInterval(timerRef.current); clearInterval(micRef.current); };
  }, [phase]);

  const fmtDur = (s) => `${String(Math.floor(s/3600)).padStart(2,"0")}:${String(Math.floor((s%3600)/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;

  const muteAll = () => setParticipants(ps=>ps.map(p=>({ ...p, muted:true })));
  const endCall = () => { setPhase("lobby"); setDuration(0); clearInterval(timerRef.current); clearInterval(micRef.current); };

  const toggleParticipant = (id, field) => {
    setParticipants(ps=>ps.map(p=>p.id===id?{...p,[field]:!p[field]}:p));
  };

  if (phase === "call") {
    const joined = participants.filter(p=>p.status==="joined");
    return (
      <div className="card">
        <h2 className="card-title">📹 Video Call — In Progress</h2>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"var(--s4)" }}>
          <span style={{ fontFamily:"var(--mono)", color:"var(--ok)", fontWeight:700 }}>{fmtDur(duration)}</span>
          <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{joined.length} participants</span>
        </div>

        {/* Participant grid */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:"var(--s3)", marginBottom:"var(--s5)" }}>
          {joined.map(p=>(
            <div key={p.id} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
              borderRadius:"var(--r2)", padding:"var(--s4)", textAlign:"center",
              position:"relative", aspectRatio:"16/9", display:"flex", flexDirection:"column",
              alignItems:"center", justifyContent:"center" }}>
              {p.videoOn ? (
                <div style={{ width:56, height:56, borderRadius:"50%", background:`hsl(${p.id*60},60%,40%)`,
                  display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, marginBottom:"var(--s2)" }}>
                  {p.avatar}
                </div>
              ) : (
                <div style={{ width:56, height:56, borderRadius:"50%", background:"var(--glass)",
                  display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, marginBottom:"var(--s2)" }}>
                  {p.avatar}
                </div>
              )}
              <div style={{ fontSize:"var(--xs)", color:"var(--t1)", fontWeight:600 }}>{p.name}</div>
              <div style={{ position:"absolute", bottom:8, right:8, display:"flex", gap:4 }}>
                {p.muted && <span style={{ fontSize:12 }}>🔇</span>}
                {!p.videoOn && <span style={{ fontSize:12 }}>📷</span>}
              </div>
            </div>
          ))}
          {/* Self */}
          <div style={{ background:"var(--glass2)", border:"2px solid var(--a)", borderRadius:"var(--r2)",
            padding:"var(--s4)", textAlign:"center", aspectRatio:"16/9",
            display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
            <div style={{ width:56, height:56, borderRadius:"50%", background:"var(--a)",
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, marginBottom:"var(--s2)" }}>
              👤
            </div>
            <div style={{ fontSize:"var(--xs)", color:"var(--a2)", fontWeight:700 }}>You</div>
            <div style={{ position:"absolute", bottom:8, right:8, display:"flex", gap:4 }}>
              {muted && <span style={{ fontSize:12 }}>🔇</span>}
              {!videoOn && <span style={{ fontSize:12 }}>📷</span>}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div style={{ display:"flex", gap:"var(--s3)", justifyContent:"center", flexWrap:"wrap" }}>
          <button className={`btn btn-sm ${muted?"btn-primary":""}`} style={{ minWidth:100 }}
            onClick={()=>setMuted(m=>!m)}>
            {muted?"🔇 Unmute":"🎤 Mute"}
          </button>
          <button className={`btn btn-sm ${!videoOn?"btn-primary":""}`} style={{ minWidth:100 }}
            onClick={()=>setVideoOn(v=>!v)}>
            {videoOn?"📹 Stop Video":"📷 Start Video"}
          </button>
          <button className="btn btn-ghost btn-sm" onClick={muteAll}>🔇 Mute All</button>
          <button className="btn btn-sm" style={{ background:"var(--err)", color:"#fff", border:"none", minWidth:100 }}
            onClick={endCall}>📵 End Call</button>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="card-title">📹 Video Call Lobby</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Microsoft, Zoom.</strong> Pre-call device check lobby with participant list and meeting controls.
      </p>

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        {/* Device check */}
        <div style={{ flex:1, minWidth:260 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Device Check</div>

          {/* Mock camera */}
          <div style={{ height:160, background:videoOn?"linear-gradient(135deg,#1e2235,#2d3561)":"var(--glass2)",
            borderRadius:"var(--r2)", border:"1px solid var(--gb)", display:"flex",
            alignItems:"center", justifyContent:"center", marginBottom:"var(--s3)",
            position:"relative", overflow:"hidden" }}>
            {videoOn ? (
              <>
                <div style={{ fontSize:64 }}>👤</div>
                <div style={{ position:"absolute", bottom:8, left:8, fontSize:"var(--xs)",
                  color:"rgba(255,255,255,.6)" }}>Camera Preview</div>
              </>
            ) : (
              <div style={{ textAlign:"center", color:"var(--t3)" }}>
                <div style={{ fontSize:32, marginBottom:"var(--s2)" }}>📷</div>
                <div style={{ fontSize:"var(--xs)" }}>Camera Off</div>
              </div>
            )}
          </div>

          {/* Mic level */}
          <div style={{ marginBottom:"var(--s4)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s2)" }}>
              <span style={{ fontSize:"var(--xs)", color:"var(--t2)" }}>Microphone Level</span>
              <span style={{ fontSize:"var(--xs)", color:muted?"var(--err)":"var(--ok)" }}>
                {muted?"Muted":"Active"}
              </span>
            </div>
            <div style={{ display:"flex", gap:2, height:24, alignItems:"flex-end" }}>
              {Array.from({length:20},(_,i)=>(
                <div key={i} style={{ flex:1, background: !muted && i/20 < MIC_LEVELS[micIdx] ? "var(--ok)" : "var(--glass2)",
                  borderRadius:2, height:`${(i/20)*100}%`, transition:"background .1s" }} />
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s5)" }}>
            <button className={`btn btn-sm ${muted?"btn-primary":""}`} style={{ flex:1 }}
              onClick={()=>setMuted(m=>!m)}>
              {muted?"🔇 Unmute":"🎤 Mute"}
            </button>
            <button className={`btn btn-sm ${!videoOn?"btn-primary":""}`} style={{ flex:1 }}
              onClick={()=>setVideoOn(v=>!v)}>
              {videoOn?"📹 Stop":"📷 Start"}
            </button>
          </div>

          <button className="btn btn-primary" style={{ width:"100%", fontSize:"var(--lg)" }}
            onClick={()=>setPhase("call")}>
            Join Meeting
          </button>
        </div>

        {/* Participants */}
        <div style={{ flex:1, minWidth:220 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>
            Participants ({participants.length})
          </div>
          {participants.map(p=>(
            <div key={p.id} style={{ display:"flex", gap:"var(--s3)", alignItems:"center",
              background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
              padding:"var(--s3)", marginBottom:"var(--s2)" }}>
              <span style={{ fontSize:24 }}>{p.avatar}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, color:"var(--t1)", fontSize:"var(--sm)" }}>{p.name}</div>
                <div style={{ fontSize:"var(--xs)", color:p.status==="joined"?"var(--ok)":"var(--warn)" }}>
                  {p.status==="joined"?"● Joined":"⏳ Waiting"}
                </div>
              </div>
              <div style={{ display:"flex", gap:4 }}>
                <button style={{ background:"none", border:"none", cursor:"pointer", fontSize:14, opacity:p.muted?1:.4 }}
                  onClick={()=>toggleParticipant(p.id,"muted")}>🔇</button>
                <button style={{ background:"none", border:"none", cursor:"pointer", fontSize:14, opacity:!p.videoOn?1:.4 }}
                  onClick={()=>toggleParticipant(p.id,"videoOn")}>📷</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
