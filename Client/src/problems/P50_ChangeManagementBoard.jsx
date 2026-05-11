/**
 * PROBLEM 50 — Change Management Board
 * Asked at: ServiceNow, Altimetrik
 */
import { useState } from "react";

const COLUMNS = ["Requested", "Approved", "In Progress", "Closed"];

const INIT_CARDS = [
  { id:1, title:"Upgrade DB to v14",       priority:"Critical", team:"DBA",      date:"2026-05-10", col:"Requested"  },
  { id:2, title:"Deploy auth service v2",  priority:"High",     team:"Backend",  date:"2026-05-12", col:"Approved"   },
  { id:3, title:"Migrate S3 buckets",      priority:"Medium",   team:"DevOps",   date:"2026-05-15", col:"In Progress"},
  { id:4, title:"Update SSL certs",        priority:"Low",      team:"Security", date:"2026-05-08", col:"Closed"     },
  { id:5, title:"Patch kernel CVE-2025",   priority:"Critical", team:"Infra",    date:"2026-05-11", col:"Requested"  },
  { id:6, title:"Enable 2FA for all users",priority:"High",     team:"Security", date:"2026-05-14", col:"Approved"   },
];

const PRIORITY_COLOR = { Critical:"var(--err)", High:"var(--warn)", Medium:"var(--info)", Low:"var(--ok)" };

export default function ChangeManagementBoard() {
  const [cards, setCards]   = useState(INIT_CARDS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]     = useState({ title:"", priority:"Medium", team:"" });
  const [nextId, setNextId] = useState(100);

  const moveCard = (id) => {
    setCards(cs => cs.map(c => {
      if (c.id !== id) return c;
      const idx = COLUMNS.indexOf(c.col);
      if (idx >= COLUMNS.length - 1) return c;
      return { ...c, col: COLUMNS[idx + 1] };
    }));
  };

  const addCard = () => {
    if (!form.title.trim() || !form.team.trim()) return;
    setCards(cs => [...cs, { id: nextId, ...form, date: new Date().toISOString().slice(0,10), col:"Requested" }]);
    setNextId(n => n + 1);
    setForm({ title:"", priority:"Medium", team:"" });
    setShowForm(false);
  };

  return (
    <div className="card">
      <h2 className="card-title">📋 Change Management Board</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at ServiceNow, Altimetrik.</strong> Kanban board for IT change requests through Requested → Approved → In Progress → Closed.
      </p>

      <div style={{ marginBottom:"var(--s4)" }}>
        <button className="btn btn-primary btn-sm" onClick={() => setShowForm(v => !v)}>
          {showForm ? "✕ Cancel" : "+ New Change"}
        </button>
      </div>

      {showForm && (
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
          padding:"var(--s4)", marginBottom:"var(--s4)", display:"flex", gap:"var(--s3)", flexWrap:"wrap" }}>
          <input className="input" style={{ flex:2, minWidth:160 }} placeholder="Change title"
            value={form.title} onChange={e => setForm(f => ({ ...f, title:e.target.value }))} />
          <select className="select" style={{ flex:1, minWidth:120 }} value={form.priority}
            onChange={e => setForm(f => ({ ...f, priority:e.target.value }))}>
            {["Critical","High","Medium","Low"].map(p => <option key={p}>{p}</option>)}
          </select>
          <input className="input" style={{ flex:1, minWidth:120 }} placeholder="Team"
            value={form.team} onChange={e => setForm(f => ({ ...f, team:e.target.value }))} />
          <button className="btn btn-primary btn-sm" onClick={addCard}>Add</button>
        </div>
      )}

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"var(--s4)", overflowX:"auto" }}>
        {COLUMNS.map(col => {
          const colCards = cards.filter(c => c.col === col);
          return (
            <div key={col} style={{ minWidth:180 }}>
              <div style={{ display:"flex", alignItems:"center", gap:"var(--s2)", marginBottom:"var(--s3)",
                padding:"var(--s2) var(--s3)", background:"var(--glass2)", borderRadius:"var(--r1)" }}>
                <span style={{ fontWeight:700, fontSize:"var(--sm)", color:"var(--t1)" }}>{col}</span>
                <span style={{ marginLeft:"auto", background:"var(--a)", color:"#fff", borderRadius:"var(--pill)",
                  fontSize:"var(--xs)", fontWeight:700, padding:"1px 8px" }}>{colCards.length}</span>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:"var(--s3)" }}>
                {colCards.map(card => (
                  <div key={card.id} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
                    borderRadius:"var(--r2)", padding:"var(--s3)" }}>
                    <div style={{ fontWeight:600, fontSize:"var(--sm)", color:"var(--t1)", marginBottom:"var(--s2)" }}>
                      {card.title}
                    </div>
                    <div style={{ display:"flex", gap:"var(--s2)", flexWrap:"wrap", marginBottom:"var(--s2)" }}>
                      <span style={{ fontSize:"var(--xs)", fontWeight:700, color:PRIORITY_COLOR[card.priority],
                        border:`1px solid ${PRIORITY_COLOR[card.priority]}`, borderRadius:"var(--pill)",
                        padding:"1px 7px" }}>{card.priority}</span>
                      <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>👥 {card.team}</span>
                    </div>
                    <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s3)" }}>
                      📅 {card.date}
                    </div>
                    {col !== "Closed" && (
                      <button className="btn btn-ghost btn-sm" style={{ width:"100%", fontSize:"var(--xs)" }}
                        onClick={() => moveCard(card.id)}>Move →</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
