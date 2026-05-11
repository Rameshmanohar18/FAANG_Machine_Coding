/**
 * PROBLEM 100 — Expense Report Submitter
 * Asked at: Intuit, Workday, ServiceNow
 */
import { useState, useMemo } from "react";

const CATEGORIES = ["Travel","Meals","Software","Hardware","Training","Office","Other"];
const CAT_ICONS  = { Travel:"✈️", Meals:"🍽️", Software:"💻", Hardware:"🖥️", Training:"📚", Office:"🏢", Other:"📦" };

const INIT_ITEMS = [
  { id:1, date:"2026-05-01", category:"Travel",   amount:245.50, desc:"Flight to NYC",       receipt:"flight_nyc.pdf" },
  { id:2, date:"2026-05-02", category:"Meals",    amount:42.80,  desc:"Client dinner",        receipt:"dinner_receipt.jpg" },
  { id:3, date:"2026-05-03", category:"Software", amount:99.00,  desc:"Figma annual license", receipt:"figma_invoice.pdf" },
];

const MOCK_APPROVALS = [
  { id:"EXP-001", submitter:"Alice Chen",  total:387.30, status:"Approved",  date:"2026-04-30" },
  { id:"EXP-002", submitter:"Bob Patel",   total:156.20, status:"Pending",   date:"2026-05-01" },
  { id:"EXP-003", submitter:"Carol Davis", total:892.50, status:"Rejected",  date:"2026-05-02" },
];

const STATUS_COLOR = { Approved:"var(--ok)", Pending:"var(--warn)", Rejected:"var(--err)" };

export default function ExpenseReportSubmitter() {
  const [items, setItems]       = useState(INIT_ITEMS);
  const [form, setForm]         = useState({ date:"", category:"Travel", amount:"", desc:"", receipt:null });
  const [nextId, setNextId]     = useState(10);
  const [submitted, setSubmitted] = useState(false);
  const [approvals, setApprovals] = useState(MOCK_APPROVALS);
  const [tab, setTab]           = useState("report"); // report | approvals

  const total = useMemo(()=>items.reduce((s,i)=>s+i.amount,0),[items]);

  const addItem = () => {
    if (!form.date || !form.amount || !form.desc.trim()) return;
    setItems(is=>[...is,{ id:nextId, ...form, amount:+form.amount, receipt:form.receipt?.name||null }]);
    setNextId(n=>n+1);
    setForm({ date:"", category:"Travel", amount:"", desc:"", receipt:null });
  };

  const removeItem = (id) => setItems(is=>is.filter(i=>i.id!==id));

  const submitReport = () => {
    if (items.length===0) return;
    const newReport = { id:`EXP-${String(approvals.length+1).padStart(3,"0")}`,
      submitter:"You", total, status:"Pending", date:new Date().toISOString().slice(0,10) };
    setApprovals(as=>[newReport,...as]);
    setSubmitted(true); setItems([]); setTab("approvals");
  };

  const updateApproval = (id, status) => {
    setApprovals(as=>as.map(a=>a.id===id?{...a,status}:a));
  };

  const byCategory = useMemo(()=>{
    const map = {};
    items.forEach(i=>{ map[i.category]=(map[i.category]||0)+i.amount; });
    return map;
  },[items]);

  return (
    <div className="card">
      <h2 className="card-title">🧾 Expense Report Submitter</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Intuit, Workday, ServiceNow.</strong> Expense form with line items, receipt upload mock, and approval status.
      </p>

      <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s4)" }}>
        <button className={`btn btn-sm ${tab==="report"?"btn-primary":"btn-ghost"}`} onClick={()=>setTab("report")}>
          📝 My Report
        </button>
        <button className={`btn btn-sm ${tab==="approvals"?"btn-primary":"btn-ghost"}`} onClick={()=>setTab("approvals")}>
          ✅ Approvals ({approvals.filter(a=>a.status==="Pending").length})
        </button>
      </div>

      {submitted && tab==="approvals" && (
        <div style={{ background:"rgba(34,197,94,.1)", border:"1px solid var(--ok)", borderRadius:"var(--r2)",
          padding:"var(--s3)", marginBottom:"var(--s4)", color:"var(--ok)", fontWeight:600 }}>
          ✅ Expense report submitted successfully! Awaiting approval.
        </div>
      )}

      {tab==="report" && (
        <>
          {/* Add item form */}
          <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
            padding:"var(--s4)", marginBottom:"var(--s4)" }}>
            <div className="label" style={{ marginBottom:"var(--s3)" }}>Add Expense</div>
            <div style={{ display:"flex", gap:"var(--s3)", flexWrap:"wrap" }}>
              <input className="input" type="date" style={{ flex:1, minWidth:130 }}
                value={form.date} onChange={e=>setForm(f=>({...f,date:e.target.value}))} />
              <select className="select" style={{ flex:1, minWidth:110 }} value={form.category}
                onChange={e=>setForm(f=>({...f,category:e.target.value}))}>
                {CATEGORIES.map(c=><option key={c}>{c}</option>)}
              </select>
              <input className="input" type="number" style={{ flex:1, minWidth:100 }} placeholder="Amount ($)"
                value={form.amount} onChange={e=>setForm(f=>({...f,amount:e.target.value}))} />
              <input className="input" style={{ flex:3, minWidth:180 }} placeholder="Description"
                value={form.desc} onChange={e=>setForm(f=>({...f,desc:e.target.value}))} />
              <label style={{ display:"flex", alignItems:"center", gap:"var(--s2)", cursor:"pointer",
                background:"var(--glass)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
                padding:"var(--s2) var(--s3)", fontSize:"var(--xs)", color:"var(--t2)" }}>
                📎 {form.receipt ? form.receipt.name : "Upload Receipt"}
                <input type="file" style={{ display:"none" }} accept=".pdf,.jpg,.png"
                  onChange={e=>setForm(f=>({...f,receipt:e.target.files[0]||null}))} />
              </label>
              <button className="btn btn-primary btn-sm" onClick={addItem}>Add</button>
            </div>
          </div>

          {/* Line items */}
          {items.length === 0 ? (
            <div style={{ textAlign:"center", padding:"var(--s6)", color:"var(--t3)", fontSize:"var(--sm)",
              border:"2px dashed var(--gb)", borderRadius:"var(--r2)", marginBottom:"var(--s4)" }}>
              No expense items yet. Add your first expense above.
            </div>
          ) : (
            <div style={{ marginBottom:"var(--s4)" }}>
              {items.map(item=>(
                <div key={item.id} style={{ display:"flex", gap:"var(--s3)", alignItems:"center",
                  background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
                  padding:"var(--s3)", marginBottom:"var(--s2)" }}>
                  <span style={{ fontSize:20 }}>{CAT_ICONS[item.category]}</span>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:600, color:"var(--t1)", fontSize:"var(--sm)" }}>{item.desc}</div>
                    <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
                      {item.category} · {item.date}
                      {item.receipt && <span style={{ marginLeft:"var(--s2)", color:"var(--a2)" }}>📎 {item.receipt}</span>}
                    </div>
                  </div>
                  <span style={{ fontWeight:800, color:"var(--ok)" }}>${item.amount.toFixed(2)}</span>
                  <button className="btn btn-ghost btn-sm" style={{ color:"var(--err)" }}
                    onClick={()=>removeItem(item.id)}>✕</button>
                </div>
              ))}

              {/* Category breakdown */}
              <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
                padding:"var(--s3)", marginTop:"var(--s3)" }}>
                <div style={{ display:"flex", gap:"var(--s4)", flexWrap:"wrap", marginBottom:"var(--s3)" }}>
                  {Object.entries(byCategory).map(([cat,amt])=>(
                    <div key={cat} style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
                      {CAT_ICONS[cat]} {cat}: <strong style={{ color:"var(--ok)" }}>${amt.toFixed(2)}</strong>
                    </div>
                  ))}
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", fontWeight:800, fontSize:"var(--lg)" }}>
                  <span>Total</span>
                  <span style={{ color:"var(--ok)" }}>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}

          <button className="btn btn-primary" style={{ width:"100%" }}
            onClick={submitReport} disabled={items.length===0}>
            Submit Expense Report (${total.toFixed(2)})
          </button>
        </>
      )}

      {tab==="approvals" && (
        <div>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Expense Reports</div>
          {approvals.map(a=>(
            <div key={a.id} style={{ background:"var(--glass2)", border:`1px solid ${STATUS_COLOR[a.status]}44`,
              borderRadius:"var(--r2)", padding:"var(--s4)", marginBottom:"var(--s3)" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"var(--s2)" }}>
                <div>
                  <span style={{ fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--a2)", fontWeight:700 }}>{a.id}</span>
                  <span style={{ marginLeft:"var(--s3)", color:"var(--t1)", fontSize:"var(--sm)", fontWeight:600 }}>{a.submitter}</span>
                </div>
                <span style={{ fontSize:"var(--xs)", fontWeight:700, color:STATUS_COLOR[a.status],
                  border:`1px solid ${STATUS_COLOR[a.status]}`, borderRadius:"var(--pill)", padding:"1px 8px" }}>
                  {a.status}
                </span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s3)" }}>
                <span>Submitted: {a.date}</span>
                <span style={{ fontWeight:700, color:"var(--ok)" }}>${a.total.toFixed(2)}</span>
              </div>
              {a.status==="Pending" && (
                <div style={{ display:"flex", gap:"var(--s2)" }}>
                  <button className="btn btn-sm" style={{ flex:1, background:"var(--ok)", color:"#fff", border:"none", fontSize:"var(--xs)" }}
                    onClick={()=>updateApproval(a.id,"Approved")}>✓ Approve</button>
                  <button className="btn btn-sm" style={{ flex:1, background:"var(--err)", color:"#fff", border:"none", fontSize:"var(--xs)" }}
                    onClick={()=>updateApproval(a.id,"Rejected")}>✗ Reject</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
