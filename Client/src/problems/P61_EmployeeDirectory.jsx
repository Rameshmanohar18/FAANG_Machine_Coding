/**
 * PROBLEM 61 — Employee Directory
 * Asked at: Servion, Altimetrik, HP
 */
import { useState, useMemo } from "react";

const EMPLOYEES = [
  { id:1,  name:"Alice Chen",    title:"Sr. Frontend Engineer", dept:"Engineering", email:"alice@corp.com",  phone:"+1-555-0101", manager:"Frank Wilson",  reports:["Carol Davis","Dave Kim"], location:"New York",    hire:"2021-03-15" },
  { id:2,  name:"Bob Patel",     title:"Product Manager",       dept:"Product",     email:"bob@corp.com",    phone:"+1-555-0102", manager:"Grace Lee",     reports:["Eve Nguyen"],             location:"San Francisco",hire:"2020-07-01" },
  { id:3,  name:"Carol Davis",   title:"Backend Engineer",      dept:"Engineering", email:"carol@corp.com",  phone:"+1-555-0103", manager:"Alice Chen",    reports:[],                         location:"Austin",       hire:"2022-01-10" },
  { id:4,  name:"Dave Kim",      title:"DevOps Engineer",       dept:"Engineering", email:"dave@corp.com",   phone:"+1-555-0104", manager:"Alice Chen",    reports:[],                         location:"Seattle",      hire:"2022-06-20" },
  { id:5,  name:"Eve Nguyen",    title:"UX Designer",           dept:"Design",      email:"eve@corp.com",    phone:"+1-555-0105", manager:"Bob Patel",     reports:[],                         location:"Chicago",      hire:"2023-02-14" },
  { id:6,  name:"Frank Wilson",  title:"VP Engineering",        dept:"Engineering", email:"frank@corp.com",  phone:"+1-555-0106", manager:"CEO",           reports:["Alice Chen","Dave Kim"],  location:"New York",     hire:"2019-05-01" },
  { id:7,  name:"Grace Lee",     title:"VP Product",            dept:"Product",     email:"grace@corp.com",  phone:"+1-555-0107", manager:"CEO",           reports:["Bob Patel"],              location:"San Francisco", hire:"2018-11-15" },
  { id:8,  name:"Henry Brown",   title:"Data Scientist",        dept:"Data",        email:"henry@corp.com",  phone:"+1-555-0108", manager:"Grace Lee",     reports:[],                         location:"Boston",       hire:"2023-08-01" },
  { id:9,  name:"Iris Tanaka",   title:"QA Engineer",           dept:"Engineering", email:"iris@corp.com",   phone:"+1-555-0109", manager:"Frank Wilson",  reports:[],                         location:"Austin",       hire:"2022-09-12" },
  { id:10, name:"Jack Morris",   title:"Sales Engineer",        dept:"Sales",       email:"jack@corp.com",   phone:"+1-555-0110", manager:"Grace Lee",     reports:[],                         location:"Dallas",       hire:"2021-12-01" },
];

const DEPTS = ["All", ...new Set(EMPLOYEES.map(e=>e.dept))];
const initials = (name) => name.split(" ").map(n=>n[0]).join("").toUpperCase();
const COLORS = ["var(--a)","var(--ok)","var(--warn)","var(--info)","var(--err)"];
const avatarColor = (id) => COLORS[id % COLORS.length];

export default function EmployeeDirectory() {
  const [search, setSearch]   = useState("");
  const [dept, setDept]       = useState("All");
  const [view, setView]       = useState("grid"); // grid | list
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => EMPLOYEES.filter(e => {
    const q = search.toLowerCase();
    const matchSearch = !q || e.name.toLowerCase().includes(q) || e.title.toLowerCase().includes(q) || e.dept.toLowerCase().includes(q);
    const matchDept   = dept==="All" || e.dept===dept;
    return matchSearch && matchDept;
  }), [search, dept]);

  const deptCounts = useMemo(() => {
    const c = {};
    EMPLOYEES.forEach(e => { c[e.dept] = (c[e.dept]||0)+1; });
    return c;
  }, []);

  const Avatar = ({emp, size=40}) => (
    <div style={{ width:size, height:size, borderRadius:"50%", background:avatarColor(emp.id),
      display:"flex", alignItems:"center", justifyContent:"center",
      fontWeight:800, color:"#fff", fontSize:size*0.35, flexShrink:0 }}>
      {initials(emp.name)}
    </div>
  );

  return (
    <div className="card">
      <h2 className="card-title">👥 Employee Directory</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Servion, Altimetrik, HP.</strong> Searchable, filterable employee directory with org-chart detail panel.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        <input className="input" style={{ flex:1 }} placeholder="Search by name, title, or department..."
          value={search} onChange={e=>setSearch(e.target.value)} />
        <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
          {EMPLOYEES.length} employees
        </span>
        <div style={{ display:"flex", gap:4 }}>
          <button className={`btn btn-sm ${view==="grid"?"btn-primary":"btn-ghost"}`} onClick={()=>setView("grid")}>⊞</button>
          <button className={`btn btn-sm ${view==="list"?"btn-primary":"btn-ghost"}`} onClick={()=>setView("list")}>☰</button>
        </div>
      </div>

      {/* Dept chips */}
      <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s4)", flexWrap:"wrap" }}>
        {DEPTS.map(d => (
          <button key={d} className={`btn btn-sm ${dept===d?"btn-primary":"btn-ghost"}`}
            onClick={()=>setDept(d)}>
            {d}{d!=="All" && ` (${deptCounts[d]||0})`}
          </button>
        ))}
      </div>

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        <div style={{ flex:2, minWidth:280 }}>
          {view==="grid" ? (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:"var(--s3)" }}>
              {filtered.map(emp => (
                <div key={emp.id} onClick={()=>setSelected(emp)}
                  style={{ background:"var(--glass2)", border:`1px solid ${selected?.id===emp.id?"var(--a)":"var(--gb)"}`,
                    borderRadius:"var(--r2)", padding:"var(--s4)", cursor:"pointer", transition:"all var(--tr)" }}
                  onMouseEnter={e=>e.currentTarget.style.borderColor="var(--a)"}
                  onMouseLeave={e=>e.currentTarget.style.borderColor=selected?.id===emp.id?"var(--a)":"var(--gb)"}>
                  <div style={{ display:"flex", gap:"var(--s3)", alignItems:"center", marginBottom:"var(--s3)" }}>
                    <Avatar emp={emp} />
                    <div>
                      <div style={{ fontWeight:700, color:"var(--t1)", fontSize:"var(--sm)" }}>{emp.name}</div>
                      <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{emp.title}</div>
                    </div>
                  </div>
                  <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>🏢 {emp.dept}</div>
                  <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>✉️ {emp.email}</div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display:"flex", flexDirection:"column", gap:"var(--s2)" }}>
              {filtered.map(emp => (
                <div key={emp.id} onClick={()=>setSelected(emp)}
                  style={{ background:"var(--glass2)", border:`1px solid ${selected?.id===emp.id?"var(--a)":"var(--gb)"}`,
                    borderRadius:"var(--r2)", padding:"var(--s3)", cursor:"pointer",
                    display:"flex", gap:"var(--s3)", alignItems:"center" }}>
                  <Avatar emp={emp} size={36} />
                  <div style={{ flex:1 }}>
                    <span style={{ fontWeight:600, color:"var(--t1)", fontSize:"var(--sm)" }}>{emp.name}</span>
                    <span style={{ color:"var(--t3)", fontSize:"var(--xs)", marginLeft:"var(--s3)" }}>{emp.title}</span>
                  </div>
                  <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{emp.dept}</span>
                  <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{emp.location}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {selected && (
          <div style={{ flex:"0 0 240px", minWidth:220 }}>
            <div style={{ background:"var(--glass2)", border:"1px solid var(--a)", borderRadius:"var(--r2)",
              padding:"var(--s4)", position:"sticky", top:0 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s4)" }}>
                <div className="label">Employee Detail</div>
                <button className="btn btn-ghost btn-sm" onClick={()=>setSelected(null)}>✕</button>
              </div>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", marginBottom:"var(--s4)" }}>
                <Avatar emp={selected} size={56} />
                <div style={{ fontWeight:700, color:"var(--t1)", marginTop:"var(--s2)", textAlign:"center" }}>{selected.name}</div>
                <div style={{ fontSize:"var(--xs)", color:"var(--t3)", textAlign:"center" }}>{selected.title}</div>
              </div>
              {[["Department",selected.dept],["Email",selected.email],["Phone",selected.phone],
                ["Location",selected.location],["Hire Date",selected.hire],["Manager",selected.manager]].map(([k,v])=>(
                <div key={k} style={{ marginBottom:"var(--s2)" }}>
                  <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{k}</div>
                  <div style={{ fontSize:"var(--xs)", color:"var(--t1)", fontWeight:500 }}>{v}</div>
                </div>
              ))}
              {selected.reports.length > 0 && (
                <div style={{ marginTop:"var(--s2)" }}>
                  <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s1)" }}>Direct Reports</div>
                  {selected.reports.map(r=>(
                    <div key={r} style={{ fontSize:"var(--xs)", color:"var(--a2)", padding:"2px 0" }}>• {r}</div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
