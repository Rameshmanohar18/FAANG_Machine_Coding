/**
 * PROBLEM 76 — Kanban Board with Swimlanes
 * Asked at: Atlassian, Jira, ServiceNow
 */
import { useState } from "react";

const COLUMNS = ["To Do","In Progress","Review","Done"];
const WIP_LIMITS = { "To Do":10, "In Progress":3, "Review":2, "Done":20 };

const INIT_CARDS = [
  { id:1,  title:"Design login page",       assignee:"Alice", priority:"High",   col:"To Do",      label:"UI"      },
  { id:2,  title:"API authentication",      assignee:"Bob",   priority:"High",   col:"In Progress",label:"Backend" },
  { id:3,  title:"Write unit tests",        assignee:"Carol", priority:"Medium", col:"Review",     label:"QA"      },
  { id:4,  title:"Deploy to staging",       assignee:"Dave",  priority:"Low",    col:"Done",       label:"DevOps"  },
  { id:5,  title:"Fix mobile layout",       assignee:"Alice", priority:"Medium", col:"To Do",      label:"UI"      },
  { id:6,  title:"Database migrations",     assignee:"Bob",   priority:"High",   col:"In Progress",label:"Backend" },
  { id:7,  title:"Code review PR #42",      assignee:"Carol", priority:"Low",    col:"Review",     label:"QA"      },
  { id:8,  title:"Update documentation",   assignee:"Dave",  priority:"Low",    col:"To Do",      label:"Docs"    },
  { id:9,  title:"Performance profiling",   assignee:"Alice", priority:"Medium", col:"To Do",      label:"Backend" },
  { id:10, title:"Setup CI/CD pipeline",   assignee:"Bob",   priority:"High",   col:"Done",       label:"DevOps"  },
];

const PRIORITY_COLOR = { High:"var(--err)", Medium:"var(--warn)", Low:"var(--ok)" };
const LABEL_COLOR    = { UI:"var(--info)", Backend:"var(--a)", QA:"var(--ok)", DevOps:"var(--warn)", Docs:"var(--t3)" };
const ASSIGNEES      = ["All","Alice","Bob","Carol","Dave"];

export default function KanbanSwimlanes() {
  const [cards, setCards]       = useState(INIT_CARDS);
  const [swimBy, setSwimBy]     = useState("assignee"); // assignee | priority
  const [filterAssignee, setFilterAssignee] = useState("All");
  const [modal, setModal]       = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState({ title:"", assignee:"Alice", priority:"Medium", label:"UI" });
  const [nextId, setNextId]     = useState(20);

  const swimlanes = swimBy === "assignee"
    ? [...new Set(cards.map(c=>c.assignee))]
    : ["High","Medium","Low"];

  const moveCard = (id, dir) => {
    setCards(cs => cs.map(c => {
      if (c.id !== id) return c;
      const idx = COLUMNS.indexOf(c.col);
      const newIdx = idx + dir;
      if (newIdx < 0 || newIdx >= COLUMNS.length) return c;
      const newCol = COLUMNS[newIdx];
      const colCount = cs.filter(x => x.col === newCol).length;
      if (colCount >= WIP_LIMITS[newCol]) return c; // WIP limit
      return { ...c, col: newCol };
    }));
  };

  const addCard = () => {
    if (!form.title.trim()) return;
    setCards(cs => [...cs, { id:nextId, ...form, col:"To Do" }]);
    setNextId(n=>n+1); setForm({ title:"", assignee:"Alice", priority:"Medium", label:"UI" }); setShowForm(false);
  };

  const filtered = filterAssignee === "All" ? cards : cards.filter(c=>c.assignee===filterAssignee);

  return (
    <div className="card">
      <h2 className="card-title">🏊 Kanban Board with Swimlanes</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Atlassian, Jira, ServiceNow.</strong> Full-featured Kanban with swimlanes, WIP limits, and card detail modal.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Swimlanes by:</span>
        <button className={`btn btn-sm ${swimBy==="assignee"?"btn-primary":"btn-ghost"}`} onClick={()=>setSwimBy("assignee")}>Assignee</button>
        <button className={`btn btn-sm ${swimBy==="priority"?"btn-primary":"btn-ghost"}`} onClick={()=>setSwimBy("priority")}>Priority</button>
        <select className="select" style={{ width:"auto" }} value={filterAssignee} onChange={e=>setFilterAssignee(e.target.value)}>
          {ASSIGNEES.map(a=><option key={a}>{a}</option>)}
        </select>
        <button className="btn btn-primary btn-sm" style={{ marginLeft:"auto" }} onClick={()=>setShowForm(v=>!v)}>
          {showForm?"✕ Cancel":"+ Add Card"}
        </button>
      </div>

      {showForm && (
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
          padding:"var(--s4)", marginBottom:"var(--s4)", display:"flex", gap:"var(--s3)", flexWrap:"wrap" }}>
          <input className="input" style={{ flex:3, minWidth:160 }} placeholder="Card title"
            value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} />
          {[["assignee",["Alice","Bob","Carol","Dave"]],["priority",["High","Medium","Low"]],["label",["UI","Backend","QA","DevOps","Docs"]]].map(([k,opts])=>(
            <select key={k} className="select" style={{ flex:1, minWidth:100 }} value={form[k]}
              onChange={e=>setForm(f=>({...f,[k]:e.target.value}))}>
              {opts.map(o=><option key={o}>{o}</option>)}
            </select>
          ))}
          <button className="btn btn-primary btn-sm" onClick={addCard}>Add</button>
        </div>
      )}

      {/* Board */}
      <div style={{ overflowX:"auto" }}>
        {/* Column headers */}
        <div style={{ display:"grid", gridTemplateColumns:`120px repeat(${COLUMNS.length},1fr)`, gap:"var(--s2)", marginBottom:"var(--s2)", minWidth:600 }}>
          <div />
          {COLUMNS.map(col => {
            const count = filtered.filter(c=>c.col===col).length;
            const over  = count >= WIP_LIMITS[col];
            return (
              <div key={col} style={{ padding:"var(--s2) var(--s3)", background:"var(--glass2)",
                borderRadius:"var(--r1)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <span style={{ fontSize:"var(--xs)", fontWeight:700, color:"var(--t1)" }}>{col}</span>
                <span style={{ fontSize:"var(--xs)", fontWeight:700,
                  color: over?"var(--err)":"var(--t3)",
                  border:`1px solid ${over?"var(--err)":"var(--gb)"}`,
                  borderRadius:"var(--pill)", padding:"1px 7px" }}>
                  {count}/{WIP_LIMITS[col]}
                </span>
              </div>
            );
          })}
        </div>

        {/* Swimlanes */}
        {swimlanes.map(lane => {
          const laneCards = filtered.filter(c => swimBy==="assignee" ? c.assignee===lane : c.priority===lane);
          if (laneCards.length === 0) return null;
          return (
            <div key={lane} style={{ display:"grid", gridTemplateColumns:`120px repeat(${COLUMNS.length},1fr)`,
              gap:"var(--s2)", marginBottom:"var(--s3)", minWidth:600 }}>
              <div style={{ display:"flex", alignItems:"flex-start", paddingTop:"var(--s2)" }}>
                <span style={{ fontSize:"var(--xs)", fontWeight:700, color:"var(--a2)",
                  writingMode:"horizontal-tb", background:"var(--glass2)", padding:"var(--s2) var(--s3)",
                  borderRadius:"var(--r1)", width:"100%", textAlign:"center" }}>{lane}</span>
              </div>
              {COLUMNS.map(col => {
                const colCards = laneCards.filter(c=>c.col===col);
                return (
                  <div key={col} style={{ background:"var(--glass2)", borderRadius:"var(--r2)",
                    padding:"var(--s2)", minHeight:80, display:"flex", flexDirection:"column", gap:"var(--s2)" }}>
                    {colCards.map(card => (
                      <div key={card.id} onClick={()=>setModal(card)}
                        style={{ background:"var(--glass)", border:"1px solid var(--gb)", borderRadius:"var(--r1)",
                          padding:"var(--s2)", cursor:"pointer" }}>
                        <div style={{ fontSize:"var(--xs)", color:"var(--t1)", fontWeight:500, marginBottom:4 }}>{card.title}</div>
                        <div style={{ display:"flex", gap:4, flexWrap:"wrap" }}>
                          <span style={{ fontSize:10, color:PRIORITY_COLOR[card.priority],
                            border:`1px solid ${PRIORITY_COLOR[card.priority]}`, borderRadius:"var(--pill)", padding:"0 5px" }}>
                            {card.priority}
                          </span>
                          <span style={{ fontSize:10, color:LABEL_COLOR[card.label]||"var(--t3)",
                            border:`1px solid ${LABEL_COLOR[card.label]||"var(--gb)"}`, borderRadius:"var(--pill)", padding:"0 5px" }}>
                            {card.label}
                          </span>
                        </div>
                        <div style={{ display:"flex", gap:4, marginTop:4 }}>
                          <button className="btn btn-ghost btn-sm" style={{ fontSize:9, padding:"1px 5px" }}
                            onClick={e=>{e.stopPropagation();moveCard(card.id,-1);}}>◀</button>
                          <button className="btn btn-ghost btn-sm" style={{ fontSize:9, padding:"1px 5px" }}
                            onClick={e=>{e.stopPropagation();moveCard(card.id,1);}}>▶</button>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {modal && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.6)", display:"flex",
          alignItems:"center", justifyContent:"center", zIndex:1000 }}
          onClick={()=>setModal(null)}>
          <div style={{ background:"var(--bg,#0d1025)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
            padding:"var(--s6)", minWidth:320, maxWidth:480 }}
            onClick={e=>e.stopPropagation()}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s4)" }}>
              <h3 style={{ color:"var(--t1)" }}>{modal.title}</h3>
              <button className="btn btn-ghost btn-sm" onClick={()=>setModal(null)}>✕</button>
            </div>
            {[["Assignee",modal.assignee],["Priority",modal.priority],["Label",modal.label],["Column",modal.col]].map(([k,v])=>(
              <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"var(--s2) 0",
                borderBottom:"1px solid var(--gb)", fontSize:"var(--sm)" }}>
                <span style={{ color:"var(--t3)" }}>{k}</span>
                <span style={{ color:"var(--t1)", fontWeight:600 }}>{v}</span>
              </div>
            ))}
            <div style={{ marginTop:"var(--s4)", display:"flex", gap:"var(--s3)" }}>
              <button className="btn btn-ghost btn-sm" onClick={()=>{moveCard(modal.id,-1);setModal(null);}}>◀ Move Back</button>
              <button className="btn btn-primary btn-sm" onClick={()=>{moveCard(modal.id,1);setModal(null);}}>Move Forward ▶</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
