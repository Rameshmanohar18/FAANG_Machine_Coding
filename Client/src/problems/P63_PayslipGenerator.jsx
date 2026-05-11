/**
 * PROBLEM 63 — Payslip Generator
 * Asked at: Intuit, Servion, HP
 */
import { useState, useMemo } from "react";

const EMPLOYEES = [
  { id:1, name:"Alice Chen",   basic:80000, hra:32000, allowances:10000, pf:9600,  tax:12000, insurance:2000 },
  { id:2, name:"Bob Patel",    basic:60000, hra:24000, allowances:8000,  pf:7200,  tax:8000,  insurance:1500 },
  { id:3, name:"Carol Davis",  basic:50000, hra:20000, allowances:6000,  pf:6000,  tax:5000,  insurance:1200 },
  { id:4, name:"Dave Kim",     basic:70000, hra:28000, allowances:9000,  pf:8400,  tax:10000, insurance:1800 },
];

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

export default function PayslipGenerator() {
  const [empId, setEmpId]   = useState(1);
  const [month, setMonth]   = useState(4);
  const [year, setYear]     = useState(2026);
  const [overrides, setOverrides] = useState({});

  const emp = EMPLOYEES.find(e=>e.id===empId);

  const val = (key) => overrides[`${empId}-${key}`] ?? emp[key];
  const setVal = (key, v) => setOverrides(o=>({ ...o, [`${empId}-${key}`]: Number(v)||0 }));

  const earnings    = val("basic") + val("hra") + val("allowances");
  const deductions  = val("pf") + val("tax") + val("insurance");
  const netPay      = earnings - deductions;

  // YTD (mock: multiply by month index)
  const ytdEarnings   = earnings * (month+1);
  const ytdDeductions = deductions * (month+1);
  const ytdNet        = ytdEarnings - ytdDeductions;

  const printPayslip = () => {
    const w = window.open("","_blank");
    w.document.write(`<html><head><title>Payslip</title><style>
      body{font-family:sans-serif;padding:40px;color:#111}
      h2{margin-bottom:4px}table{width:100%;border-collapse:collapse;margin-top:16px}
      td,th{padding:8px 12px;border:1px solid #ddd;text-align:left}
      th{background:#f5f5f5}.total{font-weight:bold;font-size:1.1em}
    </style></head><body>
      <h2>Payslip — ${emp.name}</h2>
      <p>${MONTHS[month]} ${year}</p>
      <table>
        <tr><th>Earnings</th><th>Amount</th><th>Deductions</th><th>Amount</th></tr>
        <tr><td>Basic</td><td>₹${val("basic").toLocaleString()}</td><td>Provident Fund</td><td>₹${val("pf").toLocaleString()}</td></tr>
        <tr><td>HRA</td><td>₹${val("hra").toLocaleString()}</td><td>Income Tax</td><td>₹${val("tax").toLocaleString()}</td></tr>
        <tr><td>Allowances</td><td>₹${val("allowances").toLocaleString()}</td><td>Insurance</td><td>₹${val("insurance").toLocaleString()}</td></tr>
        <tr class="total"><td>Total Earnings</td><td>₹${earnings.toLocaleString()}</td><td>Total Deductions</td><td>₹${deductions.toLocaleString()}</td></tr>
      </table>
      <h3 style="margin-top:24px">Net Pay: ₹${netPay.toLocaleString()}</h3>
    </body></html>`);
    w.document.close(); w.print();
  };

  const Field = ({ label, k }) => (
    <div style={{ display:"flex", justifyContent:"space-between", padding:"var(--s2) 0",
      borderBottom:"1px solid var(--gb)", alignItems:"center" }}>
      <span style={{ fontSize:"var(--sm)", color:"var(--t2)" }}>{label}</span>
      <input type="number" className="input" style={{ width:110, textAlign:"right", padding:"4px 8px" }}
        value={val(k)} onChange={e=>setVal(k,e.target.value)} />
    </div>
  );

  return (
    <div className="card">
      <h2 className="card-title">💰 Payslip Generator</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Intuit, Servion, HP.</strong> Interactive payslip with real-time net-pay calculation and print view.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s5)", flexWrap:"wrap" }}>
        <select className="select" style={{ flex:1 }} value={empId} onChange={e=>setEmpId(+e.target.value)}>
          {EMPLOYEES.map(e=><option key={e.id} value={e.id}>{e.name}</option>)}
        </select>
        <select className="select" style={{ flex:1 }} value={month} onChange={e=>setMonth(+e.target.value)}>
          {MONTHS.map((m,i)=><option key={m} value={i}>{m}</option>)}
        </select>
        <select className="select" style={{ width:"auto" }} value={year} onChange={e=>setYear(+e.target.value)}>
          {[2024,2025,2026].map(y=><option key={y}>{y}</option>)}
        </select>
        <button className="btn btn-primary btn-sm" onClick={printPayslip}>🖨️ Print Payslip</button>
      </div>

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        {/* Earnings */}
        <div style={{ flex:1, minWidth:220 }}>
          <div className="label" style={{ marginBottom:"var(--s3)", color:"var(--ok)" }}>Earnings</div>
          <Field label="Basic Salary" k="basic" />
          <Field label="HRA" k="hra" />
          <Field label="Allowances" k="allowances" />
          <div style={{ display:"flex", justifyContent:"space-between", padding:"var(--s3) 0",
            fontWeight:800, color:"var(--ok)" }}>
            <span>Total Earnings</span>
            <span>₹{earnings.toLocaleString()}</span>
          </div>
        </div>

        {/* Deductions */}
        <div style={{ flex:1, minWidth:220 }}>
          <div className="label" style={{ marginBottom:"var(--s3)", color:"var(--err)" }}>Deductions</div>
          <Field label="Provident Fund" k="pf" />
          <Field label="Income Tax" k="tax" />
          <Field label="Insurance" k="insurance" />
          <div style={{ display:"flex", justifyContent:"space-between", padding:"var(--s3) 0",
            fontWeight:800, color:"var(--err)" }}>
            <span>Total Deductions</span>
            <span>₹{deductions.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Net Pay */}
      <div style={{ background:"var(--glass2)", border:"1px solid var(--ok)", borderRadius:"var(--r2)",
        padding:"var(--s4)", marginTop:"var(--s4)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Net Pay — {MONTHS[month]} {year}</div>
          <div style={{ fontSize:"var(--xl)", fontWeight:800, color:"var(--ok)" }}>₹{netPay.toLocaleString()}</div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Year-to-Date Net</div>
          <div style={{ fontSize:"var(--lg)", fontWeight:700, color:"var(--a2)" }}>₹{ytdNet.toLocaleString()}</div>
        </div>
      </div>

      {/* YTD Summary */}
      <div style={{ marginTop:"var(--s4)", padding:"var(--s3)", background:"var(--glass2)",
        borderRadius:"var(--r2)", fontSize:"var(--xs)", color:"var(--t3)" }}>
        YTD Earnings: <strong style={{ color:"var(--ok)" }}>₹{ytdEarnings.toLocaleString()}</strong> &nbsp;|&nbsp;
        YTD Deductions: <strong style={{ color:"var(--err)" }}>₹{ytdDeductions.toLocaleString()}</strong> &nbsp;|&nbsp;
        YTD Net: <strong style={{ color:"var(--a2)" }}>₹{ytdNet.toLocaleString()}</strong>
      </div>
    </div>
  );
}
