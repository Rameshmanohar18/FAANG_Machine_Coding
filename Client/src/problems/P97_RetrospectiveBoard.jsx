/**
 * PROBLEM 97 — Retrospective Board
 * Asked at: Atlassian, Google, ServiceNow
 */
import { useState } from "react";

const COLUMNS = [
  { id:"went-well",  label:"✅ Went Well",   color:"var(--ok)"   },
  { id:"to-improve", label:"🔧 To Improve",  color:"var(--warn)" },
  { id:"action",     label:"🎯 Action Items", color:"var(--info)" },
];

const INIT_CARDS = {
  "went-well": [
    { id:1, text:"Great team collaboration this sprint",  votes:5, archived:false },
    { id:2, text:"All P0 bugs resolved before release",   votes:3, archived:false },
    { id:3, text:"Daily standups were focused and short", votes:4, archived:false },
  ],
  "to-improve": [
    { id:4, text:"PR review turnaround time too slow",    votes:7, archived:false },
    { id:5, text:"Need better test coverage for APIs",    votes:4, archived:false },
  ],
  "action": [
    { id:6, text:"Set up automated E2E tests by May 20",  votes:2, archived:false },
    { id:7, text:"Schedule weekly code review sessions",  votes:3, archived:false },
  ],
};

export default function RetrospectiveBoard() {
  const [cards, setCards]   = useState(INIT_CARDS);
  const [inputs, setInputs] = useState({ "went-well":"", "to-improve":"", "action":"" });
  const [nextId, setNextId] = useState(10);
  const [sortByVotes, setSortByVotes] = useState(false);

  const addCard = (colId) => {
    const text = inputs[colId].trim();
    if (!text) return;
    setCards(c => ({ ...c, [colId]:[...c[colId], { id:nextId, text, votes:0, archived:false }] }));
    setNextId(n=>n+1);
    setInputs(i=>({ ...i, [colId]:"" }));
  };

  const upvote = (colId, cardId) => {
    setCards(c => ({ ...c, [colId]:c[colId].map(card=>card.id===cardId?{...card,votes:card.votes+1}:card) }));
  };

  const archive = (colId, cardId) => {
    setCards(c => ({ ...c, [colId]:c[colId].map(card=>card.id===cardId?{...card,archived:true}:card) }));
  };

  const exportRetro = () => {
    const lines = ["# Sprint Retrospective\n"];
    COLUMNS.forEach(col => {
      lines.push(`\n## ${col.label}`);
      cards[col.id].filter(c=>!c.archived).forEach(c => {
        lines.push(`- ${c.text} (${c.votes} votes)`);
      });
    });
    const blob = new Blob([lines.join("\n")],{type:"text/plain"});
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a"); a.href=url; a.download="retrospective.txt"; a.click();
    URL.revokeObjectURL(url);
  };

  const getCards = (colId) => {
    const active = cards[colId].filter(c=>!c.archived);
    return sortByVotes ? [...active].sort((a,b)=>b.votes-a.votes) : active;
  };

  return (
    <div className="card">
      <h2 className="card-title">🔄 Retrospective Board</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Atlassian, Google, ServiceNow.</strong> Agile retro board with three columns, voting, and action item creation.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        <label style={{ display:"flex", alignItems:"center", gap:"var(--s2)", cursor:"pointer",
          fontSize:"var(--sm)", color:"var(--t2)" }}>
          <input type="checkbox" checked={sortByVotes} onChange={e=>setSortByVotes(e.target.checked)} />
          Sort by votes
        </label>
        <button className="btn btn-ghost btn-sm" style={{ marginLeft:"auto" }} onClick={exportRetro}>
          📥 Export Summary
        </button>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:"var(--s4)" }}>
        {COLUMNS.map(col => {
          const colCards = getCards(col.id);
          const archived = cards[col.id].filter(c=>c.archived).length;
          return (
            <div key={col.id}>
              <div style={{ display:"flex", alignItems:"center", gap:"var(--s2)", marginBottom:"var(--s3)",
                padding:"var(--s2) var(--s3)", background:"var(--glass2)", borderRadius:"var(--r1)" }}>
                <span style={{ fontWeight:700, fontSize:"var(--sm)", color:col.color }}>{col.label}</span>
                <span style={{ marginLeft:"auto", background:col.color, color:"#fff", borderRadius:"var(--pill)",
                  fontSize:"var(--xs)", fontWeight:700, padding:"1px 7px" }}>{colCards.length}</span>
              </div>

              {/* Add card */}
              <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s3)" }}>
                <input className="input" style={{ flex:1, fontSize:"var(--xs)" }}
                  placeholder="Add a card..."
                  value={inputs[col.id]}
                  onChange={e=>setInputs(i=>({...i,[col.id]:e.target.value}))}
                  onKeyDown={e=>e.key==="Enter"&&addCard(col.id)} />
                <button className="btn btn-primary btn-sm" style={{ fontSize:"var(--xs)" }}
                  onClick={()=>addCard(col.id)}>+</button>
              </div>

              {/* Cards */}
              <div style={{ display:"flex", flexDirection:"column", gap:"var(--s2)" }}>
                {colCards.map(card=>(
                  <div key={card.id} style={{ background:"var(--glass2)", border:`1px solid ${col.color}44`,
                    borderRadius:"var(--r2)", padding:"var(--s3)" }}>
                    <div style={{ fontSize:"var(--sm)", color:"var(--t1)", marginBottom:"var(--s3)",
                      lineHeight:1.4 }}>{card.text}</div>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <button onClick={()=>upvote(col.id,card.id)}
                        style={{ display:"flex", alignItems:"center", gap:"var(--s1)", background:"none",
                          border:`1px solid ${col.color}`, borderRadius:"var(--pill)", cursor:"pointer",
                          padding:"2px 10px", color:col.color, fontSize:"var(--xs)", fontWeight:700 }}>
                        👍 {card.votes}
                      </button>
                      <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)", color:"var(--t3)" }}
                        onClick={()=>archive(col.id,card.id)}>Archive</button>
                    </div>
                  </div>
                ))}
                {archived > 0 && (
                  <div style={{ fontSize:"var(--xs)", color:"var(--t3)", textAlign:"center", padding:"var(--s2)" }}>
                    {archived} archived card{archived>1?"s":""}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
