/**
 * PROBLEM 91 — Spreadsheet-like Data Grid
 * Asked at: Google, Intuit, Microsoft
 */
import { useState, useCallback, useRef } from "react";

const COLS = ["A","B","C","D","E","F"];
const ROWS = 8;

const initData = () => {
  const d = {};
  for (let r = 1; r <= ROWS; r++) {
    COLS.forEach(c => { d[`${c}${r}`] = ""; });
  }
  // seed some data
  const seed = { A1:"Name",B1:"Q1",C1:"Q2",D1:"Q3",E1:"Q4",F1:"Total",
    A2:"Alice",B2:"120",C2:"145",D2:"132",E2:"160",
    A3:"Bob",  B3:"98", C3:"110",D3:"125",E3:"140",
    A4:"Carol",B4:"200",C4:"185",D4:"210",E4:"195",
    A5:"Dave", B5:"75", C5:"88", D5:"92", E5:"105",
    F2:"=SUM(B2:E2)",F3:"=SUM(B3:E3)",F4:"=SUM(B4:E4)",F5:"=SUM(B5:E5)",
    B7:"=AVG(B2:B5)",C7:"=AVG(C2:C5)",D7:"=AVG(D2:D5)",E7:"=AVG(E2:E5)",
    A7:"Average",
  };
  return { ...d, ...seed };
};

const cellRef = (ref) => {
  const col = ref[0]; const row = parseInt(ref.slice(1));
  return { col, row };
};

const parseRange = (range) => {
  const [start, end] = range.split(":");
  const s = cellRef(start); const e = cellRef(end);
  const cells = [];
  const colStart = COLS.indexOf(s.col); const colEnd = COLS.indexOf(e.col);
  for (let r = s.row; r <= e.row; r++) {
    for (let ci = colStart; ci <= colEnd; ci++) {
      cells.push(`${COLS[ci]}${r}`);
    }
  }
  return cells;
};

const evaluate = (formula, data) => {
  if (!formula.startsWith("=")) return formula;
  const expr = formula.slice(1).toUpperCase();
  try {
    const sumMatch  = expr.match(/^SUM\(([A-Z]\d+:[A-Z]\d+)\)$/);
    const avgMatch  = expr.match(/^AVG\(([A-Z]\d+:[A-Z]\d+)\)$/);
    const maxMatch  = expr.match(/^MAX\(([A-Z]\d+:[A-Z]\d+)\)$/);
    const minMatch  = expr.match(/^MIN\(([A-Z]\d+:[A-Z]\d+)\)$/);
    if (sumMatch) {
      const vals = parseRange(sumMatch[1]).map(c => parseFloat(data[c])||0);
      return String(vals.reduce((a,b)=>a+b,0));
    }
    if (avgMatch) {
      const vals = parseRange(avgMatch[1]).map(c => parseFloat(data[c])||0);
      return (vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(1);
    }
    if (maxMatch) {
      const vals = parseRange(maxMatch[1]).map(c => parseFloat(data[c])||0);
      return String(Math.max(...vals));
    }
    if (minMatch) {
      const vals = parseRange(minMatch[1]).map(c => parseFloat(data[c])||0);
      return String(Math.min(...vals));
    }
    return "#ERR";
  } catch { return "#ERR"; }
};

export default function SpreadsheetGrid() {
  const [data, setData]         = useState(initData);
  const [editing, setEditing]   = useState(null);
  const [editVal, setEditVal]   = useState("");
  const [selected, setSelected] = useState(null);
  const [colWidths, setColWidths] = useState(() => Object.fromEntries(COLS.map(c=>[c,100])));
  const resizeRef               = useRef(null);

  const display = useCallback((key) => {
    const raw = data[key] || "";
    if (raw.startsWith("=")) return evaluate(raw, data);
    return raw;
  }, [data]);

  const startEdit = (key) => {
    setEditing(key); setEditVal(data[key]||""); setSelected(key);
  };

  const commitEdit = (key) => {
    setData(d => ({ ...d, [key]: editVal }));
    setEditing(null);
  };

  const exportCSV = () => {
    const rows = [];
    for (let r = 1; r <= ROWS; r++) {
      rows.push(COLS.map(c => display(`${c}${r}`)).join(","));
    }
    const blob = new Blob([rows.join("\n")],{type:"text/csv"});
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a"); a.href=url; a.download="spreadsheet.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  const startResize = (col, e) => {
    e.preventDefault();
    const startX = e.clientX;
    const startW = colWidths[col];
    const onMove = (me) => setColWidths(w=>({...w,[col]:Math.max(60,startW+(me.clientX-startX))}));
    const onUp   = () => { document.removeEventListener("mousemove",onMove); document.removeEventListener("mouseup",onUp); };
    document.addEventListener("mousemove",onMove);
    document.addEventListener("mouseup",onUp);
  };

  return (
    <div className="card">
      <h2 className="card-title">📊 Spreadsheet-like Data Grid</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Intuit, Microsoft.</strong> Excel-style editable grid with formula evaluation (SUM, AVG, MAX, MIN) and CSV export.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", alignItems:"center" }}>
        {selected && (
          <div style={{ display:"flex", alignItems:"center", gap:"var(--s2)" }}>
            <span style={{ fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--a2)",
              background:"var(--abg)", border:"1px solid var(--a)", borderRadius:"var(--r1)",
              padding:"2px 8px", fontWeight:700 }}>{selected}</span>
            <span style={{ fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--t2)" }}>
              {data[selected] || ""}
            </span>
          </div>
        )}
        <button className="btn btn-ghost btn-sm" style={{ marginLeft:"auto" }} onClick={exportCSV}>
          📥 Export CSV
        </button>
      </div>

      <div style={{ overflowX:"auto" }}>
        <table style={{ borderCollapse:"collapse", fontFamily:"var(--mono)", fontSize:"var(--xs)" }}>
          <thead>
            <tr>
              <th style={{ width:32, background:"var(--glass2)", border:"1px solid var(--gb)",
                padding:"var(--s2)", color:"var(--t3)" }}></th>
              {COLS.map(col => (
                <th key={col} style={{ width:colWidths[col], background:"var(--glass2)",
                  border:"1px solid var(--gb)", padding:"var(--s2)", color:"var(--t3)",
                  fontWeight:700, position:"relative", userSelect:"none" }}>
                  {col}
                  <div onMouseDown={e=>startResize(col,e)}
                    style={{ position:"absolute", right:0, top:0, bottom:0, width:4,
                      cursor:"col-resize", background:"transparent" }}
                    onMouseEnter={e=>e.currentTarget.style.background="var(--a)"}
                    onMouseLeave={e=>e.currentTarget.style.background="transparent"} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({length:ROWS},(_,i)=>i+1).map(row => (
              <tr key={row}>
                <td style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
                  padding:"var(--s2)", textAlign:"center", color:"var(--t3)", fontWeight:700 }}>{row}</td>
                {COLS.map(col => {
                  const key = `${col}${row}`;
                  const isEditing = editing === key;
                  const isSelected = selected === key;
                  const val = display(key);
                  const isFormula = (data[key]||"").startsWith("=");
                  const isHeader  = row === 1;
                  return (
                    <td key={col}
                      onClick={() => setSelected(key)}
                      onDoubleClick={() => startEdit(key)}
                      style={{ border:`1px solid ${isSelected?"var(--a)":"var(--gb)"}`,
                        background: isSelected?"var(--abg)":isHeader?"var(--glass2)":"transparent",
                        padding:0, minWidth:colWidths[col], maxWidth:colWidths[col] }}>
                      {isEditing ? (
                        <input autoFocus value={editVal}
                          onChange={e=>setEditVal(e.target.value)}
                          onBlur={()=>commitEdit(key)}
                          onKeyDown={e=>{if(e.key==="Enter"||e.key==="Tab")commitEdit(key);if(e.key==="Escape")setEditing(null);}}
                          style={{ width:"100%", height:"100%", border:"none", outline:"none",
                            background:"var(--abg)", color:"var(--t1)", fontFamily:"var(--mono)",
                            fontSize:"var(--xs)", padding:"var(--s2)", boxSizing:"border-box" }} />
                      ) : (
                        <div style={{ padding:"var(--s2)", overflow:"hidden", textOverflow:"ellipsis",
                          whiteSpace:"nowrap", color: isFormula?"var(--ok)":isHeader?"var(--t1)":"var(--t2)",
                          fontWeight:isHeader?700:400, textAlign: !isNaN(parseFloat(val))&&val!==""?"right":"left" }}>
                          {val}
                        </div>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize:"var(--xs)", color:"var(--t3)", marginTop:"var(--s3)" }}>
        💡 Double-click to edit. Supports =SUM(B2:E2), =AVG(B2:B5), =MAX(...), =MIN(...). Drag column borders to resize.
      </p>
    </div>
  );
}
