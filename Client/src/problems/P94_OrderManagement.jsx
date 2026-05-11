/**
 * PROBLEM 94 — Order Management System
 * Asked at: Intuit, Shopify, HP
 */
import { useState, useMemo } from "react";

const STATUSES = ["Pending","Processing","Shipped","Delivered","Cancelled"];
const STATUS_COLOR = { Pending:"var(--warn)", Processing:"var(--info)", Shipped:"var(--a2)", Delivered:"var(--ok)", Cancelled:"var(--err)" };

const ORDERS = [
  { id:"ORD-1001", customer:"Alice Chen",   date:"2026-05-01", items:[{name:"MacBook Pro",qty:1,price:1999},{name:"Magic Mouse",qty:1,price:79}],  total:2078, status:"Delivered", address:"123 Main St, NY 10001", tracking:"TRK9821" },
  { id:"ORD-1002", customer:"Bob Patel",    date:"2026-05-03", items:[{name:"iPhone 15",qty:2,price:999}],                                          total:1998, status:"Shipped",   address:"456 Oak Ave, CA 94102", tracking:"TRK4532" },
  { id:"ORD-1003", customer:"Carol Davis",  date:"2026-05-05", items:[{name:"iPad Air",qty:1,price:599},{name:"Apple Pencil",qty:1,price:129}],      total:728,  status:"Processing",address:"789 Pine Rd, TX 73301", tracking:null },
  { id:"ORD-1004", customer:"Dave Kim",     date:"2026-05-06", items:[{name:"AirPods Pro",qty:3,price:249}],                                         total:747,  status:"Pending",   address:"321 Elm St, WA 98101", tracking:null },
  { id:"ORD-1005", customer:"Eve Nguyen",   date:"2026-05-07", items:[{name:"Apple Watch",qty:1,price:399}],                                         total:399,  status:"Cancelled", address:"654 Maple Dr, FL 33101",tracking:null },
  { id:"ORD-1006", customer:"Frank Wilson", date:"2026-05-08", items:[{name:"Mac Mini",qty:1,price:699},{name:"Keyboard",qty:1,price:99}],            total:798,  status:"Pending",   address:"987 Cedar Ln, IL 60601",tracking:null },
];

const CANCEL_REASONS = ["Customer request","Out of stock","Payment failed","Duplicate order","Fraud detected"];

export default function OrderManagement() {
  const [orders, setOrders]     = useState(ORDERS);
  const [selected, setSelected] = useState(null);
  const [filterStatus, setFilterStatus] = useState("All");
  const [trackingInput, setTrackingInput] = useState("");
  const [cancelReason, setCancelReason]   = useState(CANCEL_REASONS[0]);
  const [showCancel, setShowCancel]       = useState(false);

  const filtered = useMemo(() =>
    filterStatus==="All" ? orders : orders.filter(o=>o.status===filterStatus),
  [orders, filterStatus]);

  const today  = orders.filter(o=>o.date===new Date().toISOString().slice(0,10)).reduce((s,o)=>s+o.total,0);
  const week   = orders.reduce((s,o)=>s+o.total,0);
  const avgOrder = Math.round(week/orders.length);

  const markShipped = (id) => {
    if (!trackingInput.trim()) return;
    setOrders(os=>os.map(o=>o.id===id?{...o,status:"Shipped",tracking:trackingInput}:o));
    setSelected(s=>s?{...s,status:"Shipped",tracking:trackingInput}:s);
    setTrackingInput("");
  };

  const cancelOrder = (id) => {
    setOrders(os=>os.map(o=>o.id===id?{...o,status:"Cancelled",cancelReason}:o));
    setSelected(s=>s?{...s,status:"Cancelled",cancelReason}:s);
    setShowCancel(false);
  };

  return (
    <div className="card">
      <h2 className="card-title">📦 Order Management System</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Intuit, Shopify, HP.</strong> Order list with status pipeline, detail view, and fulfillment actions.
      </p>

      {/* KPI tiles */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"var(--s3)", marginBottom:"var(--s5)" }}>
        {[["Today's Revenue",`$${today||0}`,"var(--ok)"],["Total Revenue",`$${week.toLocaleString()}`,"var(--a2)"],["Avg Order",`$${avgOrder}`,"var(--warn)"]].map(([l,v,c])=>(
          <div key={l} style={{ background:"var(--glass2)", border:`1px solid ${c}`, borderRadius:"var(--r2)",
            padding:"var(--s4)", textAlign:"center" }}>
            <div style={{ fontSize:"var(--xl)", fontWeight:800, color:c }}>{v}</div>
            <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s4)", flexWrap:"wrap" }}>
        {["All",...STATUSES].map(s=>(
          <button key={s} className={`btn btn-sm ${filterStatus===s?"btn-primary":"btn-ghost"}`}
            onClick={()=>setFilterStatus(s)}>{s}</button>
        ))}
      </div>

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        {/* Order list */}
        <div style={{ flex:2, minWidth:300 }}>
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"var(--sm)" }}>
              <thead>
                <tr style={{ borderBottom:"1px solid var(--gb)" }}>
                  {["Order ID","Customer","Date","Items","Total","Status"].map(h=>(
                    <th key={h} style={{ padding:"var(--s2) var(--s3)", textAlign:"left", color:"var(--t3)", fontSize:"var(--xs)", fontWeight:600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(o=>(
                  <tr key={o.id} onClick={()=>setSelected(o)}
                    style={{ borderBottom:"1px solid var(--gb)", cursor:"pointer",
                      background:selected?.id===o.id?"var(--abg)":"transparent" }}>
                    <td style={{ padding:"var(--s2) var(--s3)", fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--a2)", fontWeight:700 }}>{o.id}</td>
                    <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t1)", fontWeight:500 }}>{o.customer}</td>
                    <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t3)", fontSize:"var(--xs)" }}>{o.date}</td>
                    <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t2)", fontSize:"var(--xs)" }}>{o.items.length} item{o.items.length>1?"s":""}</td>
                    <td style={{ padding:"var(--s2) var(--s3)", fontWeight:700, color:"var(--ok)" }}>${o.total.toLocaleString()}</td>
                    <td style={{ padding:"var(--s2) var(--s3)" }}>
                      <span style={{ fontSize:"var(--xs)", fontWeight:700, color:STATUS_COLOR[o.status],
                        border:`1px solid ${STATUS_COLOR[o.status]}`, borderRadius:"var(--pill)", padding:"1px 7px" }}>
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail panel */}
        {selected && (
          <div style={{ flex:1, minWidth:240 }}>
            <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
              padding:"var(--s4)", position:"sticky", top:0 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s4)" }}>
                <div>
                  <div style={{ fontWeight:700, color:"var(--a2)", fontFamily:"var(--mono)" }}>{selected.id}</div>
                  <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{selected.date}</div>
                </div>
                <button className="btn btn-ghost btn-sm" onClick={()=>setSelected(null)}>✕</button>
              </div>

              <div style={{ marginBottom:"var(--s3)" }}>
                <div className="label" style={{ marginBottom:"var(--s2)" }}>Line Items</div>
                {selected.items.map((item,i)=>(
                  <div key={i} style={{ display:"flex", justifyContent:"space-between", fontSize:"var(--xs)",
                    padding:"var(--s1) 0", borderBottom:"1px solid var(--gb)" }}>
                    <span style={{ color:"var(--t1)" }}>{item.name} ×{item.qty}</span>
                    <span style={{ color:"var(--ok)", fontWeight:700 }}>${item.price*item.qty}</span>
                  </div>
                ))}
                <div style={{ display:"flex", justifyContent:"space-between", padding:"var(--s2) 0",
                  fontWeight:800, fontSize:"var(--sm)" }}>
                  <span>Total</span><span style={{ color:"var(--ok)" }}>${selected.total}</span>
                </div>
              </div>

              <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s3)" }}>
                📍 {selected.address}
              </div>

              {selected.tracking && (
                <div style={{ fontSize:"var(--xs)", color:"var(--a2)", marginBottom:"var(--s3)" }}>
                  🚚 Tracking: <strong>{selected.tracking}</strong>
                </div>
              )}

              {/* Timeline */}
              <div className="label" style={{ marginBottom:"var(--s2)" }}>Status Timeline</div>
              <div style={{ display:"flex", flexDirection:"column", gap:"var(--s1)", marginBottom:"var(--s4)" }}>
                {STATUSES.filter(s=>s!=="Cancelled").map((s,i)=>{
                  const idx = STATUSES.indexOf(selected.status);
                  const done = STATUSES.indexOf(s) <= idx && selected.status!=="Cancelled";
                  return (
                    <div key={s} style={{ display:"flex", gap:"var(--s2)", alignItems:"center" }}>
                      <div style={{ width:16, height:16, borderRadius:"50%", flexShrink:0,
                        background:done?"var(--ok)":"var(--glass2)",
                        border:`1px solid ${done?"var(--ok)":"var(--gb)"}`,
                        display:"flex", alignItems:"center", justifyContent:"center", fontSize:9 }}>
                        {done?"✓":""}
                      </div>
                      <span style={{ fontSize:"var(--xs)", color:done?"var(--ok)":"var(--t3)" }}>{s}</span>
                    </div>
                  );
                })}
              </div>

              {/* Actions */}
              {selected.status==="Processing" && (
                <div style={{ marginBottom:"var(--s3)" }}>
                  <div className="label" style={{ marginBottom:"var(--s2)" }}>Mark as Shipped</div>
                  <div style={{ display:"flex", gap:"var(--s2)" }}>
                    <input className="input" style={{ flex:1, fontSize:"var(--xs)", padding:"4px 8px" }}
                      placeholder="Tracking number" value={trackingInput}
                      onChange={e=>setTrackingInput(e.target.value)} />
                    <button className="btn btn-primary btn-sm" style={{ fontSize:"var(--xs)" }}
                      onClick={()=>markShipped(selected.id)}>Ship</button>
                  </div>
                </div>
              )}

              {(selected.status==="Pending"||selected.status==="Processing") && (
                showCancel ? (
                  <div>
                    <select className="select" style={{ width:"100%", marginBottom:"var(--s2)", fontSize:"var(--xs)" }}
                      value={cancelReason} onChange={e=>setCancelReason(e.target.value)}>
                      {CANCEL_REASONS.map(r=><option key={r}>{r}</option>)}
                    </select>
                    <div style={{ display:"flex", gap:"var(--s2)" }}>
                      <button className="btn btn-sm" style={{ flex:1, background:"var(--err)", color:"#fff", border:"none", fontSize:"var(--xs)" }}
                        onClick={()=>cancelOrder(selected.id)}>Confirm Cancel</button>
                      <button className="btn btn-ghost btn-sm" style={{ flex:1, fontSize:"var(--xs)" }}
                        onClick={()=>setShowCancel(false)}>Back</button>
                    </div>
                  </div>
                ) : (
                  <button className="btn btn-ghost btn-sm" style={{ width:"100%", color:"var(--err)", fontSize:"var(--xs)" }}
                    onClick={()=>setShowCancel(true)}>Cancel Order</button>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
