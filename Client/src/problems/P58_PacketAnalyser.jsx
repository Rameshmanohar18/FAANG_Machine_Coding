/**
 * PROBLEM 58 — Network Packet Analyser
 * Asked at: Palo Alto Networks, HP
 */
import { useState, useEffect, useRef } from "react";

const PROTOCOLS = ["HTTP","HTTPS","DNS","TCP","UDP","UNKNOWN"];
const PROTO_COLOR = { HTTP:"var(--info)", HTTPS:"var(--ok)", DNS:"var(--warn)", TCP:"var(--t2)", UDP:"var(--t2)", UNKNOWN:"var(--err)" };

const randIP = () => `${Math.floor(Math.random()*220)+10}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*254)+1}`;
const randProto = () => PROTOCOLS[Math.floor(Math.random()*PROTOCOLS.length)];
const randLen   = () => Math.floor(Math.random()*1400)+64;

let packetCounter = 1;
const makePacket = () => {
  const proto = randProto();
  const infos = { HTTP:"GET /api/data HTTP/1.1", HTTPS:"TLS Application Data", DNS:"Query A record example.com",
    TCP:"[SYN] Seq=0 Win=65535", UDP:"UDP Datagram", UNKNOWN:"Malformed packet detected" };
  return { id:packetCounter++, time:new Date().toLocaleTimeString(), src:randIP(), dst:randIP(),
    proto, len:randLen(), info:infos[proto] };
};

export default function PacketAnalyser() {
  const [packets, setPackets]   = useState([]);
  const [running, setRunning]   = useState(false);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter]     = useState("All");
  const intervalRef             = useRef(null);

  const start = () => {
    setRunning(true);
    intervalRef.current = setInterval(() => {
      setPackets(ps => [...ps.slice(-200), makePacket()]);
    }, 800);
  };

  const stop = () => { setRunning(false); clearInterval(intervalRef.current); };

  useEffect(() => () => clearInterval(intervalRef.current), []);

  const visible = filter === "All" ? packets : packets.filter(p => p.proto === filter);

  return (
    <div className="card">
      <h2 className="card-title">📡 Network Packet Analyser</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Palo Alto Networks, HP.</strong> Live-updating table of simulated network packets with inspection panel.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        <button className={`btn btn-sm ${running?"btn-ghost":"btn-primary"}`}
          onClick={running ? stop : start}>
          {running ? "⏹ Stop Capture" : "▶ Start Capture"}
        </button>
        {running && <span className="spinner" style={{ width:14, height:14, borderWidth:2 }} />}
        <select className="select" style={{ width:"auto", marginLeft:"auto" }} value={filter}
          onChange={e=>setFilter(e.target.value)}>
          <option value="All">All Protocols</option>
          {PROTOCOLS.map(p=><option key={p}>{p}</option>)}
        </select>
        <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{visible.length} packets</span>
      </div>

      <div style={{ display:"flex", gap:"var(--s4)", flexWrap:"wrap" }}>
        <div style={{ flex:2, minWidth:300, overflowX:"auto" }}>
          <div style={{ maxHeight:360, overflowY:"auto", border:"1px solid var(--gb)", borderRadius:"var(--r2)" }}>
            <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"var(--xs)" }}>
              <thead style={{ position:"sticky", top:0, background:"rgba(13,16,37,.97)" }}>
                <tr style={{ borderBottom:"1px solid var(--gb)" }}>
                  {["#","Time","Src IP","Dst IP","Proto","Len","Info"].map(h=>(
                    <th key={h} style={{ padding:"var(--s2) var(--s3)", textAlign:"left",
                      color:"var(--t3)", fontWeight:600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...visible].reverse().map(p => (
                  <tr key={p.id} onClick={()=>setSelected(p)}
                    style={{ borderBottom:"1px solid var(--gb)", cursor:"pointer",
                      background: selected?.id===p.id ? "var(--abg)" : "transparent" }}>
                    <td style={{ padding:"var(--s1) var(--s3)", color:"var(--t3)", fontFamily:"var(--mono)" }}>{p.id}</td>
                    <td style={{ padding:"var(--s1) var(--s3)", color:"var(--t3)" }}>{p.time}</td>
                    <td style={{ padding:"var(--s1) var(--s3)", color:"var(--t2)", fontFamily:"var(--mono)" }}>{p.src}</td>
                    <td style={{ padding:"var(--s1) var(--s3)", color:"var(--t2)", fontFamily:"var(--mono)" }}>{p.dst}</td>
                    <td style={{ padding:"var(--s1) var(--s3)" }}>
                      <span style={{ color:PROTO_COLOR[p.proto], fontWeight:700 }}>{p.proto}</span>
                    </td>
                    <td style={{ padding:"var(--s1) var(--s3)", color:"var(--t3)" }}>{p.len}</td>
                    <td style={{ padding:"var(--s1) var(--s3)", color:"var(--t2)", maxWidth:160,
                      overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{p.info}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {selected && (
          <div style={{ flex:1, minWidth:220, background:"var(--glass2)", border:"1px solid var(--gb)",
            borderRadius:"var(--r2)", padding:"var(--s4)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s3)" }}>
              <div className="label">Packet #{selected.id}</div>
              <button className="btn btn-ghost btn-sm" onClick={()=>setSelected(null)}>✕</button>
            </div>
            {[["Protocol",selected.proto],["Source",selected.src],["Destination",selected.dst],
              ["Length",`${selected.len} bytes`],["Time",selected.time],["Info",selected.info]].map(([k,v])=>(
              <div key={k} style={{ marginBottom:"var(--s2)" }}>
                <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{k}</div>
                <div style={{ fontSize:"var(--xs)", color:"var(--t1)", fontFamily:"var(--mono)", wordBreak:"break-all" }}>{v}</div>
              </div>
            ))}
            <div style={{ marginTop:"var(--s3)", padding:"var(--s3)", background:"var(--glass)",
              borderRadius:"var(--r1)", fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--t3)" }}>
              Payload: {Array.from({length:16},()=>Math.floor(Math.random()*256).toString(16).padStart(2,"0")).join(" ")}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
