/**
 * PROBLEM 93 — Real-time Analytics Chart
 * Asked at: Google, Intuit, Salesforce
 */
import { useState, useEffect, useRef, useMemo } from "react";

const METRICS = [
  { id:"sessions", label:"Sessions",  color:"#6366f1", unit:""  },
  { id:"revenue",  label:"Revenue",   color:"#22c55e", unit:"$" },
  { id:"errors",   label:"Errors",    color:"#ef4444", unit:""  },
];

const TIME_RANGES = ["1h","6h","24h","7d"];
const POINTS_MAP  = { "1h":30, "6h":36, "24h":48, "7d":56 };

const generateSeries = (base, variance, points) =>
  Array.from({length:points}, () => Math.max(0, Math.round(base + (Math.random()-0.5)*variance*2)));

const initData = () => ({
  sessions: generateSeries(1200, 300, 56),
  revenue:  generateSeries(4500, 1000, 56),
  errors:   generateSeries(15, 8, 56),
});

export default function RealtimeAnalyticsChart() {
  const [data, setData]         = useState(initData);
  const [range, setRange]       = useState("1h");
  const [active, setActive]     = useState(new Set(["sessions","revenue","errors"]));
  const [live, setLive]         = useState(true);
  const [hoverIdx, setHoverIdx] = useState(null);
  const intervalRef             = useRef(null);
  const svgRef                  = useRef(null);

  const points = POINTS_MAP[range];

  useEffect(() => {
    if (!live) { clearInterval(intervalRef.current); return; }
    intervalRef.current = setInterval(() => {
      setData(d => ({
        sessions: [...d.sessions.slice(-299), Math.max(0, Math.round(1200+(Math.random()-.5)*600))],
        revenue:  [...d.revenue.slice(-299),  Math.max(0, Math.round(4500+(Math.random()-.5)*2000))],
        errors:   [...d.errors.slice(-299),   Math.max(0, Math.round(15+(Math.random()-.5)*16))],
      }));
    }, 2000);
    return () => clearInterval(intervalRef.current);
  }, [live]);

  const toggleMetric = (id) => setActive(a => { const n=new Set(a); n.has(id)?n.delete(id):n.add(id); return n; });

  const sliced = useMemo(() => ({
    sessions: data.sessions.slice(-points),
    revenue:  data.revenue.slice(-points),
    errors:   data.errors.slice(-points),
  }), [data, points]);

  const W = 600; const H = 200; const PAD = 40;

  const toPath = (series) => {
    const max = Math.max(...series, 1);
    return series.map((v,i) => {
      const x = PAD + (i/(series.length-1))*(W-PAD*2);
      const y = H - PAD - (v/max)*(H-PAD*2);
      return `${i===0?"M":"L"}${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");
  };

  const statCard = (metric) => {
    const series = sliced[metric.id];
    const cur    = series[series.length-1] || 0;
    const prev   = series[series.length-2] || cur;
    const pct    = prev ? (((cur-prev)/prev)*100).toFixed(1) : "0.0";
    const up     = cur >= prev;
    return (
      <div key={metric.id} style={{ flex:1, minWidth:120, background:"var(--glass2)",
        border:`1px solid ${active.has(metric.id)?metric.color:"var(--gb)"}`,
        borderRadius:"var(--r2)", padding:"var(--s3)", cursor:"pointer",
        opacity:active.has(metric.id)?1:0.4, transition:"all .2s" }}
        onClick={()=>toggleMetric(metric.id)}>
        <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s1)" }}>{metric.label}</div>
        <div style={{ fontSize:"var(--lg)", fontWeight:800, color:metric.color }}>
          {metric.unit}{cur.toLocaleString()}
        </div>
        <div style={{ fontSize:"var(--xs)", color:up?"var(--ok)":"var(--err)", fontWeight:700 }}>
          {up?"▲":"▼"} {Math.abs(+pct)}%
        </div>
      </div>
    );
  };

  return (
    <div className="card">
      <h2 className="card-title">📈 Real-time Analytics Chart</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Intuit, Salesforce.</strong> Live updating multi-metric chart with time range selector and metric toggles.
      </p>

      {/* Stat cards */}
      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap" }}>
        {METRICS.map(statCard)}
      </div>

      {/* Controls */}
      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s3)", flexWrap:"wrap", alignItems:"center" }}>
        <div style={{ display:"flex", gap:"var(--s2)" }}>
          {TIME_RANGES.map(r=>(
            <button key={r} className={`btn btn-sm ${range===r?"btn-primary":"btn-ghost"}`}
              onClick={()=>setRange(r)}>{r}</button>
          ))}
        </div>
        <button className={`btn btn-sm ${live?"btn-ghost":"btn-primary"}`} style={{ marginLeft:"auto" }}
          onClick={()=>setLive(l=>!l)}>
          {live ? <><span className="spinner" style={{ width:10,height:10,borderWidth:1.5 }} /> Live</> : "▶ Resume"}
        </button>
      </div>

      {/* SVG Chart */}
      <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
        padding:"var(--s3)", overflowX:"auto" }}
        onMouseLeave={()=>setHoverIdx(null)}>
        <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} style={{ width:"100%", minWidth:300, height:"auto" }}
          onMouseMove={e=>{
            const rect = svgRef.current?.getBoundingClientRect();
            if (!rect) return;
            const x = (e.clientX-rect.left)/rect.width*W;
            const idx = Math.round((x-PAD)/(W-PAD*2)*(points-1));
            setHoverIdx(Math.max(0,Math.min(points-1,idx)));
          }}>
          {/* Grid lines */}
          {[0,0.25,0.5,0.75,1].map(t=>(
            <line key={t} x1={PAD} y1={PAD+(1-t)*(H-PAD*2)} x2={W-PAD} y2={PAD+(1-t)*(H-PAD*2)}
              stroke="rgba(255,255,255,.06)" strokeWidth="1"/>
          ))}
          {/* Lines */}
          {METRICS.filter(m=>active.has(m.id)).map(m=>(
            <path key={m.id} d={toPath(sliced[m.id])} fill="none"
              stroke={m.color} strokeWidth="2" strokeLinejoin="round"/>
          ))}
          {/* Hover line */}
          {hoverIdx !== null && (
            <line x1={PAD+(hoverIdx/(points-1))*(W-PAD*2)} y1={PAD}
              x2={PAD+(hoverIdx/(points-1))*(W-PAD*2)} y2={H-PAD}
              stroke="rgba(255,255,255,.3)" strokeWidth="1" strokeDasharray="4"/>
          )}
        </svg>
        {/* Hover values */}
        {hoverIdx !== null && (
          <div style={{ display:"flex", gap:"var(--s4)", justifyContent:"center", marginTop:"var(--s2)" }}>
            {METRICS.filter(m=>active.has(m.id)).map(m=>(
              <span key={m.id} style={{ fontSize:"var(--xs)", color:m.color, fontWeight:700 }}>
                {m.label}: {m.unit}{(sliced[m.id][hoverIdx]||0).toLocaleString()}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
