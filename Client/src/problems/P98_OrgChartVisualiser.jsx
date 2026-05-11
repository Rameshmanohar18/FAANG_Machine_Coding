/**
 * PROBLEM 98 — Org Chart Visualiser
 * Asked at: Workday, Google, Servion
 */
import { useState, useMemo } from "react";

const ORG_DATA = {
  id:1, name:"Sarah Johnson", title:"CEO", dept:"Executive", email:"sarah@corp.com",
  children:[
    { id:2, name:"Mike Chen",    title:"CTO",     dept:"Engineering", email:"mike@corp.com",
      children:[
        { id:5, name:"Alice Wang",   title:"VP Engineering", dept:"Engineering", email:"alice@corp.com",
          children:[
            { id:9,  name:"Tom Lee",    title:"Sr Engineer",  dept:"Engineering", email:"tom@corp.com",   children:[] },
            { id:10, name:"Sara Kim",   title:"Sr Engineer",  dept:"Engineering", email:"sara@corp.com",  children:[] },
          ]},
        { id:6, name:"Bob Patel",    title:"VP DevOps",      dept:"DevOps",       email:"bob@corp.com",
          children:[
            { id:11, name:"Dave Roy",   title:"DevOps Eng",   dept:"DevOps",       email:"dave@corp.com",  children:[] },
          ]},
      ]},
    { id:3, name:"Lisa Park",    title:"CFO",     dept:"Finance",     email:"lisa@corp.com",
      children:[
        { id:7, name:"Carol Davis",  title:"Finance Manager",dept:"Finance",     email:"carol@corp.com",
          children:[
            { id:12, name:"Eve Nguyen", title:"Analyst",      dept:"Finance",     email:"eve@corp.com",   children:[] },
          ]},
      ]},
    { id:4, name:"James Wilson", title:"CPO",     dept:"Product",     email:"james@corp.com",
      children:[
        { id:8, name:"Grace Lee",    title:"Product Manager",dept:"Product",     email:"grace@corp.com",
          children:[
            { id:13, name:"Frank Tan",  title:"UX Designer",  dept:"Design",      email:"frank@corp.com", children:[] },
          ]},
      ]},
  ]
};

const DEPT_COLORS = { Executive:"#6366f1", Engineering:"#22c55e", DevOps:"#f59e0b", Finance:"#06b6d4", Product:"#8b5cf6", Design:"#ec4899" };

function OrgNode({ node, search, collapsed, onToggle, onSelect, selected }) {
  const isCollapsed = collapsed.has(node.id);
  const isMatch     = search && (node.name.toLowerCase().includes(search.toLowerCase()) || node.title.toLowerCase().includes(search.toLowerCase()));
  const isSelected  = selected === node.id;
  const color       = DEPT_COLORS[node.dept] || "var(--a)";

  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
      {/* Node */}
      <div onClick={()=>onSelect(node.id)}
        style={{ background:"var(--glass2)", border:`2px solid ${isSelected?"#fff":isMatch?color:"var(--gb)"}`,
          borderRadius:"var(--r2)", padding:"var(--s3) var(--s4)", minWidth:140, textAlign:"center",
          cursor:"pointer", transition:"all .2s", position:"relative",
          boxShadow:isMatch?`0 0 12px ${color}66`:"none" }}>
        <div style={{ width:36, height:36, borderRadius:"50%", background:color,
          display:"flex", alignItems:"center", justifyContent:"center",
          fontWeight:800, color:"#fff", fontSize:"var(--sm)", margin:"0 auto var(--s2)" }}>
          {node.name.split(" ").map(n=>n[0]).join("")}
        </div>
        <div style={{ fontWeight:700, color:"var(--t1)", fontSize:"var(--xs)", marginBottom:2 }}>{node.name}</div>
        <div style={{ fontSize:"var(--xs)", color:color, fontWeight:600 }}>{node.title}</div>
        {node.children.length > 0 && (
          <button onClick={e=>{e.stopPropagation();onToggle(node.id);}}
            style={{ position:"absolute", bottom:-10, left:"50%", transform:"translateX(-50%)",
              width:20, height:20, borderRadius:"50%", background:color, border:"none",
              cursor:"pointer", color:"#fff", fontSize:12, display:"flex",
              alignItems:"center", justifyContent:"center", fontWeight:800 }}>
            {isCollapsed?"+":"−"}
          </button>
        )}
      </div>

      {/* Children */}
      {!isCollapsed && node.children.length > 0 && (
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
          <div style={{ width:2, height:20, background:"var(--gb)" }} />
          <div style={{ display:"flex", gap:"var(--s5)", alignItems:"flex-start", position:"relative" }}>
            {/* Horizontal connector */}
            {node.children.length > 1 && (
              <div style={{ position:"absolute", top:0, left:"10%", right:"10%", height:2, background:"var(--gb)" }} />
            )}
            {node.children.map(child=>(
              <div key={child.id} style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
                <div style={{ width:2, height:20, background:"var(--gb)" }} />
                <OrgNode node={child} search={search} collapsed={collapsed}
                  onToggle={onToggle} onSelect={onSelect} selected={selected} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function OrgChartVisualiser() {
  const [collapsed, setCollapsed] = useState(new Set());
  const [selected, setSelected]   = useState(null);
  const [search, setSearch]       = useState("");

  const toggleCollapse = (id) => setCollapsed(c => { const n=new Set(c); n.has(id)?n.delete(id):n.add(id); return n; });

  const findNode = (node, id) => {
    if (node.id===id) return node;
    for (const child of node.children) { const found=findNode(child,id); if(found) return found; }
    return null;
  };

  const selectedNode = selected ? findNode(ORG_DATA, selected) : null;

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(ORG_DATA,null,2)],{type:"application/json"});
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a"); a.href=url; a.download="org_chart.json"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="card">
      <h2 className="card-title">🏢 Org Chart Visualiser</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Workday, Google, Servion.</strong> Interactive hierarchical org chart with expand/collapse and search.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s5)", flexWrap:"wrap", alignItems:"center" }}>
        <input className="input" style={{ flex:1 }} placeholder="Search by name or title..."
          value={search} onChange={e=>setSearch(e.target.value)} />
        <button className="btn btn-ghost btn-sm" onClick={()=>setCollapsed(new Set())}>Expand All</button>
        <button className="btn btn-ghost btn-sm" onClick={exportJSON}>📥 Export JSON</button>
      </div>

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        {/* Chart */}
        <div style={{ flex:2, minWidth:300, overflowX:"auto", padding:"var(--s4) 0" }}>
          <OrgNode node={ORG_DATA} search={search} collapsed={collapsed}
            onToggle={toggleCollapse} onSelect={setSelected} selected={selected} />
        </div>

        {/* Detail panel */}
        {selectedNode && (
          <div style={{ flex:"0 0 220px", minWidth:200 }}>
            <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
              padding:"var(--s4)", position:"sticky", top:0 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s4)" }}>
                <div className="label">Employee</div>
                <button className="btn btn-ghost btn-sm" onClick={()=>setSelected(null)}>✕</button>
              </div>
              <div style={{ width:48, height:48, borderRadius:"50%",
                background:DEPT_COLORS[selectedNode.dept]||"var(--a)",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontWeight:800, color:"#fff", fontSize:"var(--lg)", margin:"0 auto var(--s3)" }}>
                {selectedNode.name.split(" ").map(n=>n[0]).join("")}
              </div>
              {[["Name",selectedNode.name],["Title",selectedNode.title],["Dept",selectedNode.dept],
                ["Email",selectedNode.email],["Reports",selectedNode.children.length]].map(([k,v])=>(
                <div key={k} style={{ marginBottom:"var(--s2)" }}>
                  <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{k}</div>
                  <div style={{ fontSize:"var(--xs)", color:"var(--t1)", fontWeight:500 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div style={{ display:"flex", gap:"var(--s3)", marginTop:"var(--s4)", flexWrap:"wrap" }}>
        {Object.entries(DEPT_COLORS).map(([dept,color])=>(
          <span key={dept} style={{ display:"flex", alignItems:"center", gap:"var(--s1)",
            fontSize:"var(--xs)", color:"var(--t3)" }}>
            <span style={{ width:10, height:10, borderRadius:2, background:color, display:"inline-block" }}/>
            {dept}
          </span>
        ))}
      </div>
    </div>
  );
}
