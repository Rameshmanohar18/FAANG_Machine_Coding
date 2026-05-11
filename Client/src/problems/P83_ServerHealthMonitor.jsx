/**
 * PROBLEM 83 — Server Health Monitor
 * Asked at: Google, HP, Palo Alto Networks
 */
import { useState, useEffect, useRef } from "react";

const INIT_SERVERS = [
  { id:1, name:"prod-web-01",  cpu:72, mem:68, disk:45, status:"healthy" },
  { id:2, name:"prod-web-02",  cpu:91, mem:85, disk:60, status:"critical"},
  { id:3, name:"prod-db-01",   cpu:45, mem:78, disk:82, status:"warning" },
  { id:4, name:"prod-cache-01",cpu:23, mem:41, disk:30, status:"healthy" },
  { id:5, name:"staging-web",  cpu:55, mem:60, disk:50, status:"healthy" },
  { id:6, name:"staging-db",   cpu:88, mem:92, disk:70, status:"critical"},
];

const metricColor = (v) => v > 90 ? "var(--err)" : v > 70 ? "var(--warn)" : "var(--ok)";
const statusColor = { healthy:"var(--ok)", warning:"var(--warn)", critical:"var(--err)" };

const randDelta = (v) => Math.max(5, Math.min(99, v + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 8)));

const makeSparkline = () => Array.from({ length: 20 }, () => Math.floor(Math.random() * 80) + 10);

export default function ServerHealthMonitor() {
  const [servers, setServers]   = useState(INIT_SERVERS);
  const [selected, setSelected] = useState(null);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [sparklines, setSparklines]   = useState(() => {
    const s = {};
    INIT_SERVERS.forEach(sv => { s[sv.id] = { cpu: makeSparkline(), mem: makeSparkline(), disk: makeSparkline() }; });
    return s;
  });
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!autoRefresh) { clearInterval(intervalRef.current); return; }
    intervalRef.current = setInterval(() => {
      setServers(ss => ss.map(sv => {
        const cpu  = randDelta(sv.cpu);
        const mem  = randDelta(sv.mem);
        const disk = randDelta(sv.disk);
        const status = cpu > 90 || mem > 90 ? "critical" : cpu > 70 || mem > 70 ? "warning" : "healthy";
        return { ...sv, cpu, mem, disk, status };
      }));
      setSparklines(sp => {
        const nsp = { ...sp };
        INIT_SERVERS.forEach(sv => {
          nsp[sv.id] = {
            cpu:  [...(sp[sv.id]?.cpu  || []).slice(-19), Math.floor(Math.random()*80)+10],
            mem:  [...(sp[sv.id]?.mem  || []).slice(-19), Math.floor(Math.random()*80)+10],
            disk: [...(sp[sv.id]?.disk || []).slice(-19), Math.floor(Math.random()*80)+10],
          };
        });
        return nsp;
      });
    }, 5000);
    return () => clearInterval(intervalRef.current);
  }, [autoRefresh]);

  const Gauge = ({ value, label }) => (
    <div style={{ textAlign:"center" }}>
      <div style={{ position:"relative", width:64, height:64, margin:"0 auto var(--s1)" }}>
        <svg width="64" height="64" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r="26" fill="none" stroke="var(--glass2)" strokeWidth="8"/>
          <circle cx="32" cy="32" r="26" fill="none" stroke={metricColor(value)} strokeWidth="8"
            strokeDasharray={`${(value/100)*163} 163`} strokeLinecap="round"
            transform="rotate(-90 32 32)" style={{ transition:"stroke-dasharray .5s" }}/>
        </svg>
        <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center",
          fontSize:"var(--xs)", fontWeight:800, color:metricColor(value) }}>{value}%</div>
      </div>
      <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{label}</div>
    </div>
  );

  const Sparkline = ({ data, color }) => {
    const max = Math.max(...data, 1);
    const w = 120; const h = 32;
    const pts = data.map((v,i) => `${(i/(data.length-1))*w},${h - (v/max)*h}`).join(" ");
    return (
      <svg width={w} height={h} style={{ display:"block" }}>
        <polyline points={pts} fill="none" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    );
  };

  return (
    <div className="card">
      <h2 className="card-title">🖥️ Server Health Monitor</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, HP, Palo Alto Networks.</strong> Live server metric cards with CPU, memory, disk gauges and alert thresholds.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", alignItems:"center" }}>
        <label style={{ display:"flex", alignItems:"center", gap:"var(--s2)", cursor:"pointer", fontSize:"var(--sm)", color:"var(--t2)" }}>
          <input type="checkbox" checked={autoRefresh} onChange={e=>setAutoRefresh(e.target.checked)} />
          Auto-refresh every 5s
        </label>
        {autoRefresh && <span className="spinner" style={{ width:12, height:12, borderWidth:1.5 }} />}
        <span style={{ marginLeft:"auto", fontSize:"var(--xs)", color:"var(--t3)" }}>
          {servers.filter(s=>s.status==="critical").length} critical · {servers.filter(s=>s.status==="warning").length} warning
        </span>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:"var(--s4)" }}>
        {servers.map(sv => (
          <div key={sv.id} onClick={() => setSelected(selected?.id===sv.id ? null : sv)}
            style={{ background:"var(--glass2)", border:`2px solid ${selected?.id===sv.id?"var(--a)":statusColor[sv.status]}`,
              borderRadius:"var(--r2)", padding:"var(--s4)", cursor:"pointer", transition:"all .3s" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"var(--s4)" }}>
              <span style={{ fontWeight:700, color:"var(--t1)", fontFamily:"var(--mono)", fontSize:"var(--sm)" }}>{sv.name}</span>
              <span style={{ fontSize:"var(--xs)", fontWeight:700, color:statusColor[sv.status],
                border:`1px solid ${statusColor[sv.status]}`, borderRadius:"var(--pill)", padding:"1px 8px",
                textTransform:"capitalize" }}>{sv.status}</span>
            </div>
            <div style={{ display:"flex", justifyContent:"space-around" }}>
              <Gauge value={sv.cpu}  label="CPU"  />
              <Gauge value={sv.mem}  label="MEM"  />
              <Gauge value={sv.disk} label="DISK" />
            </div>
            {selected?.id === sv.id && sparklines[sv.id] && (
              <div style={{ marginTop:"var(--s4)", borderTop:"1px solid var(--gb)", paddingTop:"var(--s3)" }}>
                <div className="label" style={{ marginBottom:"var(--s3)" }}>30-min Trend</div>
                {[["CPU",sparklines[sv.id].cpu,"var(--err)"],["MEM",sparklines[sv.id].mem,"var(--warn)"],["DISK",sparklines[sv.id].disk,"var(--info)"]].map(([l,d,c])=>(
                  <div key={l} style={{ display:"flex", alignItems:"center", gap:"var(--s3)", marginBottom:"var(--s2)" }}>
                    <span style={{ fontSize:"var(--xs)", color:"var(--t3)", minWidth:32 }}>{l}</span>
                    <Sparkline data={d} color={c} />
                  </div>
                ))}
                <button className="btn btn-ghost btn-sm" style={{ marginTop:"var(--s2)", fontSize:"var(--xs)", color:"var(--err)" }}
                  onClick={e=>{e.stopPropagation();}}>
                  ⚡ Kill Process (simulation)
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
