/**
 * PROBLEM 106 — Webhook Event Inspector
 * Asked at: Atlassian, Stripe, Twilio
 */
import { useState, useEffect, useRef } from "react";

const EVENT_TYPES = ["payment.succeeded","payment.failed","user.created","user.deleted",
  "order.placed","order.shipped","subscription.renewed","subscription.cancelled",
  "invoice.created","refund.processed"];

const PAYLOADS = {
  "payment.succeeded": { id:"evt_1234", amount:4999, currency:"usd", customer:"cus_abc", status:"succeeded" },
  "payment.failed":    { id:"evt_5678", amount:1999, currency:"usd", customer:"cus_def", error:"card_declined" },
  "user.created":      { id:"evt_9012", userId:"usr_xyz", email:"new@example.com", plan:"pro" },
  "user.deleted":      { id:"evt_3456", userId:"usr_old", reason:"account_closure" },
  "order.placed":      { id:"evt_7890", orderId:"ord_111", items:3, total:8999, currency:"usd" },
  "order.shipped":     { id:"evt_2345", orderId:"ord_111", tracking:"TRK9821", carrier:"FedEx" },
  "subscription.renewed":   { id:"evt_6789", subId:"sub_pro", amount:2999, nextBilling:"2026-06-08" },
  "subscription.cancelled": { id:"evt_0123", subId:"sub_pro", reason:"user_request", effectiveDate:"2026-05-31" },
  "invoice.created":   { id:"evt_4567", invoiceId:"inv_001", amount:5999, dueDate:"2026-05-22" },
  "refund.processed":  { id:"evt_8901", refundId:"ref_001", amount:1999, originalCharge:"ch_abc" },
};

let evtCounter = 1;
const makeEvent = () => {
  const type = EVENT_TYPES[Math.floor(Math.random()*EVENT_TYPES.length)];
  return {
    id: `evt_${String(evtCounter++).padStart(6,"0")}`,
    type,
    timestamp: new Date().toISOString(),
    status: Math.random() > 0.15 ? "delivered" : "failed",
    payload: { ...PAYLOADS[type], webhookId:`wh_${evtCounter}` },
  };
};

export default function WebhookInspector() {
  const [events, setEvents]     = useState([]);
  const [selected, setSelected] = useState(null);
  const [streaming, setStreaming] = useState(false);
  const [filterType, setFilterType] = useState("All");
  const intervalRef             = useRef(null);

  useEffect(() => {
    if (streaming) {
      intervalRef.current = setInterval(() => {
        const evt = makeEvent();
        setEvents(es => [evt, ...es].slice(0,100));
      }, 5000);
    } else clearInterval(intervalRef.current);
    return () => clearInterval(intervalRef.current);
  }, [streaming]);

  const triggerEvent = () => {
    const evt = makeEvent();
    setEvents(es => [evt, ...es].slice(0,100));
    setSelected(evt);
  };

  const replayEvent = (evt) => {
    const replayed = { ...evt, id:`evt_${String(evtCounter++).padStart(6,"0")}`,
      timestamp:new Date().toISOString(), status:"delivered" };
    setEvents(es => [replayed, ...es].slice(0,100));
    setSelected(replayed);
  };

  const retryFailed = () => {
    setEvents(es => es.map(e => e.status==="failed" ? { ...e, status:"delivered" } : e));
  };

  const filtered = filterType==="All" ? events : events.filter(e=>e.type===filterType);

  return (
    <div className="card">
      <h2 className="card-title">🔗 Webhook Event Inspector</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Atlassian, Stripe, Twilio.</strong> Receive and inspect simulated webhook events with payload viewer and replay.
      </p>

      {/* Endpoint mock */}
      <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
        padding:"var(--s3)", marginBottom:"var(--s4)", display:"flex", gap:"var(--s3)", alignItems:"center" }}>
        <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Endpoint:</span>
        <code style={{ flex:1, fontSize:"var(--xs)", color:"var(--ok)" }}>
          https://your-app.io/webhooks/events
        </code>
        <span style={{ fontSize:"var(--xs)", color:"var(--ok)", fontWeight:700 }}>● Listening</span>
      </div>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        <button className={`btn btn-sm ${streaming?"btn-ghost":"btn-primary"}`}
          onClick={()=>setStreaming(s=>!s)}>
          {streaming ? <><span className="spinner" style={{ width:10,height:10,borderWidth:1.5 }} /> Auto (5s)</> : "▶ Auto Stream"}
        </button>
        <button className="btn btn-ghost btn-sm" onClick={triggerEvent}>⚡ Trigger Event</button>
        {events.some(e=>e.status==="failed") && (
          <button className="btn btn-ghost btn-sm" style={{ color:"var(--warn)" }} onClick={retryFailed}>
            🔄 Retry All Failed
          </button>
        )}
        <select className="select" style={{ width:"auto", marginLeft:"auto" }} value={filterType}
          onChange={e=>setFilterType(e.target.value)}>
          <option value="All">All Types</option>
          {EVENT_TYPES.map(t=><option key={t}>{t}</option>)}
        </select>
        <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{filtered.length} events</span>
      </div>

      <div style={{ display:"flex", gap:"var(--s4)", flexWrap:"wrap" }}>
        {/* Event list */}
        <div style={{ flex:2, minWidth:280 }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign:"center", padding:"var(--s8)", color:"var(--t3)", fontSize:"var(--sm)",
              border:"2px dashed var(--gb)", borderRadius:"var(--r2)" }}>
              No events yet. Click "Trigger Event" or start auto stream.
            </div>
          ) : filtered.map(evt=>(
            <div key={evt.id} onClick={()=>setSelected(evt)}
              style={{ background:"var(--glass2)", border:`1px solid ${selected?.id===evt.id?"var(--a)":"var(--gb)"}`,
                borderRadius:"var(--r2)", padding:"var(--s3)", marginBottom:"var(--s2)", cursor:"pointer" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"var(--s1)" }}>
                <span style={{ fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--a2)", fontWeight:700 }}>
                  {evt.type}
                </span>
                <span style={{ fontSize:"var(--xs)", fontWeight:700,
                  color:evt.status==="delivered"?"var(--ok)":"var(--err)",
                  border:`1px solid ${evt.status==="delivered"?"var(--ok)":"var(--err)"}`,
                  borderRadius:"var(--pill)", padding:"1px 7px" }}>{evt.status}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:"var(--xs)", color:"var(--t3)" }}>
                <span style={{ fontFamily:"var(--mono)" }}>{evt.id}</span>
                <span>{new Date(evt.timestamp).toLocaleTimeString()}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Payload viewer */}
        {selected && (
          <div style={{ flex:1, minWidth:240 }}>
            <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
              padding:"var(--s4)", position:"sticky", top:0 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s3)" }}>
                <div className="label">Payload</div>
                <button className="btn btn-ghost btn-sm" onClick={()=>setSelected(null)}>✕</button>
              </div>
              <div style={{ marginBottom:"var(--s3)" }}>
                <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s1)" }}>Event ID</div>
                <code style={{ fontSize:"var(--xs)", color:"var(--a2)" }}>{selected.id}</code>
              </div>
              <div style={{ marginBottom:"var(--s3)" }}>
                <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s1)" }}>Timestamp</div>
                <code style={{ fontSize:"var(--xs)", color:"var(--t2)" }}>{selected.timestamp}</code>
              </div>
              <div style={{ marginBottom:"var(--s4)" }}>
                <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s2)" }}>Payload JSON</div>
                <pre style={{ background:"#0a0c1a", border:"1px solid var(--gb)", borderRadius:"var(--r1)",
                  padding:"var(--s3)", fontSize:11, color:"var(--ok)", overflowX:"auto",
                  whiteSpace:"pre-wrap", wordBreak:"break-all", maxHeight:200, overflowY:"auto" }}>
                  {JSON.stringify(selected.payload, null, 2)}
                </pre>
              </div>
              <button className="btn btn-ghost btn-sm" style={{ width:"100%", fontSize:"var(--xs)" }}
                onClick={()=>replayEvent(selected)}>
                🔄 Replay Event
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
