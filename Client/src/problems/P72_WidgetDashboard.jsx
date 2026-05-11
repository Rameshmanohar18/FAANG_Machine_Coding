/**
 * PROBLEM 72 — Configurable Dashboard with Widget Pinning
 * Asked at: ServiceNow, Google
 */
import { useState, useEffect, useRef } from "react";

const ALL_WIDGETS = [
  { id:"cpu",      label:"CPU Usage",        icon:"🖥️",  unit:"%",   min:10, max:95  },
  { id:"memory",   label:"Memory Usage",     icon:"💾",  unit:"%",   min:20, max:85  },
  { id:"tickets",  label:"Active Tickets",   icon:"🎫",  unit:"",    min:5,  max:120 },
  { id:"revenue",  label:"Revenue Today",    icon:"💰",  unit:"$",   min:1000, max:9999 },
  { id:"users",    label:"Online Users",     icon:"👥",  unit:"",    min:50, max:500 },
  { id:"errors",   label:"Error Rate",       icon:"⚠️",  unit:"%",   min:0,  max:5   },
  { id:"latency",  label:"API Latency",      icon:"⚡",  unit:"ms",  min:20, max:300 },
  { id:"deploys",  label:"Deployments Today",icon:"🚀",  unit:"",    min:0,  max:12  },
];

const randVal = (w) => Math.floor(Math.random() * (w.max - w.min + 1)) + w.min;

export default function WidgetDashboard() {
  const [pinned, setPinned]   = useState(["cpu","tickets","revenue"]);
  const [values, setValues]   = useState(() => {
    const v = {};
    ALL_WIDGETS.forEach(w => { v[w.id] = randVal(w); });
    return v;
  });
  const [prev, setPrev]       = useState({});
  const intervalRef           = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setPrev(values);
      setValues(v => {
        const nv = { ...v };
        ALL_WIDGETS.forEach(w => { nv[w.id] = randVal(w); });
        return nv;
      });
    }, 3000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const pin   = (id) => { if (!pinned.includes(id)) setPinned(p => [...p, id]); };
  const unpin = (id) => setPinned(p => p.filter(x => x !== id));
  const moveUp   = (i) => { if(i===0) return; const p=[...pinned]; [p[i-1],p[i]]=[p[i],p[i-1]]; setPinned(p); };
  const moveDown = (i) => { if(i===pinned.length-1) return; const p=[...pinned]; [p[i],p[i+1]]=[p[i+1],p[i]]; setPinned(p); };

  const gallery = ALL_WIDGETS.filter(w => !pinned.includes(w.id));

  const WidgetCard = ({ widget, idx }) => {
    const v    = values[widget.id];
    const pv   = prev[widget.id];
    const up   = pv !== undefined && v > pv;
    const down = pv !== undefined && v < pv;
    const isErr = widget.id === "errors" || widget.id === "latency";
    const color = isErr ? (v > widget.max * 0.7 ? "var(--err)" : "var(--ok)") : "var(--ok)";

    return (
      <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)", padding:"var(--s4)" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"var(--s3)" }}>
          <div style={{ display:"flex", gap:"var(--s2)", alignItems:"center" }}>
            <span style={{ fontSize:20 }}>{widget.icon}</span>
            <span style={{ fontSize:"var(--xs)", color:"var(--t3)", fontWeight:600 }}>{widget.label}</span>
          </div>
          <div style={{ display:"flex", gap:4 }}>
            <button className="btn btn-ghost btn-sm" style={{ padding:"2px 6px", fontSize:10 }} onClick={()=>moveUp(idx)}>▲</button>
            <button className="btn btn-ghost btn-sm" style={{ padding:"2px 6px", fontSize:10 }} onClick={()=>moveDown(idx)}>▼</button>
            <button className="btn btn-ghost btn-sm" style={{ padding:"2px 6px", fontSize:10, color:"var(--err)" }} onClick={()=>unpin(widget.id)}>✕</button>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"baseline", gap:"var(--s2)" }}>
          <span style={{ fontSize:28, fontWeight:800, color, transition:"color .3s" }}>
            {widget.unit === "$" ? `$${v.toLocaleString()}` : `${v}${widget.unit}`}
          </span>
          {up   && <span style={{ color:"var(--ok)",   fontSize:"var(--xs)", fontWeight:700 }}>▲</span>}
          {down && <span style={{ color:"var(--err)",  fontSize:"var(--xs)", fontWeight:700 }}>▼</span>}
        </div>
        <div style={{ height:4, background:"var(--glass)", borderRadius:"var(--pill)", marginTop:"var(--s3)", overflow:"hidden" }}>
          <div style={{ height:"100%", width:`${((v-widget.min)/(widget.max-widget.min))*100}%`,
            background:color, borderRadius:"var(--pill)", transition:"width .5s" }} />
        </div>
      </div>
    );
  };

  return (
    <div className="card">
      <h2 className="card-title">📌 Configurable Dashboard</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at ServiceNow, Google.</strong> Customisable dashboard where users pin, unpin, and reorder live-updating widgets.
      </p>

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        {/* Gallery */}
        <div style={{ flex:"0 0 200px", minWidth:180 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Widget Gallery</div>
          <div style={{ display:"flex", flexDirection:"column", gap:"var(--s2)" }}>
            {gallery.map(w => (
              <div key={w.id} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
                borderRadius:"var(--r2)", padding:"var(--s3)", display:"flex", justifyContent:"space-between",
                alignItems:"center" }}>
                <span style={{ fontSize:"var(--xs)", color:"var(--t2)" }}>{w.icon} {w.label}</span>
                <button className="btn btn-primary btn-sm" style={{ fontSize:"var(--xs)", padding:"2px 8px" }}
                  onClick={()=>pin(w.id)}>Pin</button>
              </div>
            ))}
            {gallery.length === 0 && (
              <div style={{ color:"var(--t3)", fontSize:"var(--xs)", textAlign:"center", padding:"var(--s3)" }}>
                All widgets pinned
              </div>
            )}
          </div>
        </div>

        {/* Dashboard */}
        <div style={{ flex:1, minWidth:280 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"var(--s3)" }}>
            <div className="label">Dashboard</div>
            <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
              <span className="spinner" style={{ width:10, height:10, borderWidth:1.5, marginRight:"var(--s1)" }} />
              Live · updates every 3s
            </span>
          </div>
          {pinned.length === 0 ? (
            <div style={{ textAlign:"center", padding:"var(--s8)", color:"var(--t3)", fontSize:"var(--sm)",
              border:"2px dashed var(--gb)", borderRadius:"var(--r2)" }}>
              📌 Pin widgets from the gallery to get started
            </div>
          ) : (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:"var(--s3)" }}>
              {pinned.map((id, idx) => {
                const widget = ALL_WIDGETS.find(w => w.id === id);
                return widget ? <WidgetCard key={id} widget={widget} idx={idx} /> : null;
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
