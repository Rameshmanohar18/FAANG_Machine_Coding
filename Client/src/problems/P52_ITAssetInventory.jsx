/**
 * PROBLEM 52 — IT Asset Inventory
 * Asked at: HP, ServiceNow
 */
import { useState, useMemo } from "react";

const INIT_ASSETS = [
  { id:"AST-001", name:"MacBook Pro 16\"",  type:"Hardware", assignedTo:"Alice",  status:"Active",        expiry:"2027-06-01" },
  { id:"AST-002", name:"Windows Server 22", type:"Software", assignedTo:"IT Dept",status:"Expiring Soon",  expiry:"2026-06-15" },
  { id:"AST-003", name:"Dell Monitor 27\"", type:"Hardware", assignedTo:"Bob",    status:"Active",        expiry:"2028-01-10" },
  { id:"AST-004", name:"Adobe CC License",  type:"Software", assignedTo:"Carol",  status:"Expired",       expiry:"2025-12-31" },
  { id:"AST-005", name:"Cisco Switch 48p",  type:"Hardware", assignedTo:"NetOps", status:"Active",        expiry:"2029-03-20" },
  { id:"AST-006", name:"Slack Enterprise",  type:"Software", assignedTo:"All",    status:"Expiring Soon", expiry:"2026-07-01" },
];

const STATUS_COLOR = { "Active":"var(--ok)", "Expiring Soon":"var(--warn)", "Expired":"var(--err)" };

export default function ITAssetInventory() {
  const [assets, setAssets]     = useState(INIT_ASSETS);
  const [search, setSearch]     = useState("");
  const [sortKey, setSortKey]   = useState("id");
  const [sortAsc, setSortAsc]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [confirmDel, setConfirmDel] = useState(null);
  const [form, setForm]         = useState({ name:"", type:"Hardware", assignedTo:"", status:"Active", expiry:"" });
  const [nextId, setNextId]     = useState(100);

  const handleSort = (key) => {
    if (sortKey === key) setSortAsc(a => !a);
    else { setSortKey(key); setSortAsc(true); }
  };

  const filtered = useMemo(() => {
    let list = assets.filter(a =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.assignedTo.toLowerCase().includes(search.toLowerCase())
    );
    list = [...list].sort((a, b) => {
      const va = a[sortKey] ?? ""; const vb = b[sortKey] ?? "";
      return sortAsc ? va.localeCompare(vb) : vb.localeCompare(va);
    });
    return list;
  }, [assets, search, sortKey, sortAsc]);

  const addAsset = () => {
    if (!form.name.trim()) return;
    setAssets(as => [...as, { id:`AST-${String(nextId).padStart(3,"0")}`, ...form }]);
    setNextId(n => n + 1);
    setForm({ name:"", type:"Hardware", assignedTo:"", status:"Active", expiry:"" });
    setShowForm(false);
  };

  const deleteAsset = (id) => { setAssets(as => as.filter(a => a.id !== id)); setConfirmDel(null); };

  const SortIcon = ({ k }) => <span style={{ color:"var(--t3)", fontSize:10, marginLeft:3 }}>
    {sortKey === k ? (sortAsc ? "▲" : "▼") : "⇅"}
  </span>;

  return (
    <div className="card">
      <h2 className="card-title">🖥️ IT Asset Inventory</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at HP, ServiceNow.</strong> Searchable, sortable hardware/software asset table with lifecycle tracking.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap" }}>
        <input className="input" style={{ flex:1 }} placeholder="Search by name or user..."
          value={search} onChange={e => setSearch(e.target.value)} />
        <button className="btn btn-primary btn-sm" onClick={() => setShowForm(v => !v)}>
          {showForm ? "✕ Cancel" : "+ Add Asset"}
        </button>
      </div>

      {showForm && (
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
          padding:"var(--s4)", marginBottom:"var(--s4)", display:"flex", gap:"var(--s3)", flexWrap:"wrap" }}>
          <input className="input" style={{ flex:2, minWidth:140 }} placeholder="Asset name"
            value={form.name} onChange={e => setForm(f => ({ ...f, name:e.target.value }))} />
          <select className="select" style={{ flex:1, minWidth:110 }} value={form.type}
            onChange={e => setForm(f => ({ ...f, type:e.target.value }))}>
            <option>Hardware</option><option>Software</option>
          </select>
          <input className="input" style={{ flex:1, minWidth:110 }} placeholder="Assigned to"
            value={form.assignedTo} onChange={e => setForm(f => ({ ...f, assignedTo:e.target.value }))} />
          <select className="select" style={{ flex:1, minWidth:130 }} value={form.status}
            onChange={e => setForm(f => ({ ...f, status:e.target.value }))}>
            <option>Active</option><option>Expiring Soon</option><option>Expired</option>
          </select>
          <input className="input" type="date" style={{ flex:1, minWidth:130 }}
            value={form.expiry} onChange={e => setForm(f => ({ ...f, expiry:e.target.value }))} />
          <button className="btn btn-primary btn-sm" onClick={addAsset}>Add</button>
        </div>
      )}

      <div style={{ overflowX:"auto" }}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"var(--sm)" }}>
          <thead>
            <tr style={{ borderBottom:"1px solid var(--gb)" }}>
              {[["id","Asset ID"],["name","Name"],["type","Type"],["assignedTo","Assigned To"],["status","Status"],["expiry","Expiry"]].map(([k,h]) => (
                <th key={k} onClick={() => handleSort(k)}
                  style={{ padding:"var(--s2) var(--s3)", textAlign:"left", cursor:"pointer",
                    color:"var(--t3)", fontWeight:600, fontSize:"var(--xs)", userSelect:"none" }}>
                  {h}<SortIcon k={k} />
                </th>
              ))}
              <th style={{ padding:"var(--s2) var(--s3)", color:"var(--t3)", fontSize:"var(--xs)" }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a.id} style={{ borderBottom:"1px solid var(--gb)" }}>
                <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t3)", fontFamily:"var(--mono)", fontSize:"var(--xs)" }}>{a.id}</td>
                <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t1)", fontWeight:500 }}>{a.name}</td>
                <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t2)" }}>{a.type}</td>
                <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t2)" }}>{a.assignedTo}</td>
                <td style={{ padding:"var(--s2) var(--s3)" }}>
                  <span style={{ fontSize:"var(--xs)", fontWeight:700, color:STATUS_COLOR[a.status],
                    border:`1px solid ${STATUS_COLOR[a.status]}`, borderRadius:"var(--pill)", padding:"1px 7px" }}>
                    {a.status}
                  </span>
                </td>
                <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t2)", fontSize:"var(--xs)" }}>{a.expiry}</td>
                <td style={{ padding:"var(--s2) var(--s3)" }}>
                  {confirmDel === a.id ? (
                    <span style={{ display:"flex", gap:"var(--s2)" }}>
                      <button className="btn btn-sm" style={{ background:"var(--err)", color:"#fff", border:"none" }}
                        onClick={() => deleteAsset(a.id)}>Confirm</button>
                      <button className="btn btn-ghost btn-sm" onClick={() => setConfirmDel(null)}>Cancel</button>
                    </span>
                  ) : (
                    <button className="btn btn-ghost btn-sm" style={{ color:"var(--err)" }}
                      onClick={() => setConfirmDel(a.id)}>🗑</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
