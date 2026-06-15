/**
 * PROBLEM 115 — Training & Certification Tracker
 * Asked at: PowerSchool, Workday, Servion
 */
import { useState, useMemo } from "react";

const PATHS = [
  {
    id:1, name:"Frontend Developer", role:"Frontend",
    courses:[
      { id:11, name:"HTML & CSS Fundamentals",  duration:"4h",  dueDate:"2026-04-30", completed:true,  completedDate:"2026-04-20" },
      { id:12, name:"JavaScript ES6+",           duration:"8h",  dueDate:"2026-05-15", completed:true,  completedDate:"2026-05-10" },
      { id:13, name:"React Fundamentals",        duration:"10h", dueDate:"2026-05-30", completed:false, completedDate:null },
      { id:14, name:"TypeScript Basics",         duration:"6h",  dueDate:"2026-06-15", completed:false, completedDate:null },
      { id:15, name:"Testing with Jest",         duration:"5h",  dueDate:"2026-06-30", completed:false, completedDate:null },
    ]
  },
  {
    id:2, name:"Cloud Practitioner", role:"DevOps",
    courses:[
      { id:21, name:"AWS Cloud Concepts",        duration:"6h",  dueDate:"2026-05-01", completed:true,  completedDate:"2026-04-28" },
      { id:22, name:"AWS Core Services",         duration:"12h", dueDate:"2026-05-20", completed:false, completedDate:null },
      { id:23, name:"AWS Security",              duration:"8h",  dueDate:"2026-06-01", completed:false, completedDate:null },
      { id:24, name:"AWS Pricing & Support",     duration:"4h",  dueDate:"2026-06-15", completed:false, completedDate:null },
    ]
  },
  {
    id:3, name:"Security Fundamentals", role:"All",
    courses:[
      { id:31, name:"Cybersecurity Basics",      duration:"3h",  dueDate:"2026-04-15", completed:true,  completedDate:"2026-04-10" },
      { id:32, name:"OWASP Top 10",              duration:"5h",  dueDate:"2026-04-30", completed:true,  completedDate:"2026-04-25" },
      { id:33, name:"Secure Coding Practices",   duration:"6h",  dueDate:"2026-05-10", completed:false, completedDate:null },
    ]
  },
];

const today = "2026-05-08";

export default function TrainingTracker() {
  const [paths, setPaths]       = useState(PATHS);
  const [filter, setFilter]     = useState("All");
  const [expandedPath, setExpandedPath] = useState(new Set([1,2,3]));

  const toggleComplete = (pathId, courseId) => {
    setPaths(ps=>ps.map(p=>p.id===pathId?{
      ...p, courses:p.courses.map(c=>c.id===courseId?{
        ...c, completed:!c.completed,
        completedDate:!c.completed?today:null
      }:c)
    }:p));
  };

  const pathProgress = (path) => {
    const done = path.courses.filter(c=>c.completed).length;
    return {
       done,
        total:path.courses.length,
         pct:Math.round((done/path.courses.length)*100) };
  };

  const isOverdue = (course) => !course.completed && course.dueDate < today;

  const filteredCourses = (path) => {
    const cs = path.courses;
    if (filter==="Overdue")   return cs.filter(c=>isOverdue(c));
    if (filter==="Completed") return cs.filter(c=>c.completed);
    if (filter==="In Progress") return cs.filter(c=>!c.completed&&!isOverdue(c));
    return cs;
  };

  const allStats = useMemo(()=>{
    const all = paths.flatMap(p=>p.courses);
    return {
      total:all.length,
      completed:all.filter(c=>c.completed).length,
      overdue:all.filter(c=>isOverdue(c)).length,
      inProgress:all.filter(c=>!c.completed&&!isOverdue(c)).length,
    };
  },[paths]);

  return (
    <div className="card">
      <h2 className="card-title">🎓 Training & Certification Tracker</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at PowerSchool, Workday, Servion.</strong> Learning path tracker with course completion, due dates, and certificate badges.
      </p>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"var(--s3)", marginBottom:"var(--s5)" }}>
        {[["Total",allStats.total,"var(--a2)"],["Completed",allStats.completed,"var(--ok)"],
          ["In Progress",allStats.inProgress,"var(--info)"],["Overdue",allStats.overdue,"var(--err)"]].map(([l,v,c])=>(
          <div key={l} style={{ background:"var(--glass2)", border:`1px solid ${c}`, borderRadius:"var(--r2)",
            padding:"var(--s3)", textAlign:"center" }}>
            <div style={{ fontSize:"var(--xl)", fontWeight:800, color:c }}>{v}</div>
            <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s4)", flexWrap:"wrap" }}>
        {["All","Completed","In Progress","Overdue"].map(f=>(
          <button key={f} className={`btn btn-sm ${filter===f?"btn-primary":"btn-ghost"}`}
            onClick={()=>setFilter(f)}>{f}</button>
        ))}
      </div>

      {/* Learning paths */}
      {paths.map(path=>{
        const { done, total, pct } = pathProgress(path);
        const isComplete = done===total;
        const courses = filteredCourses(path);
        if (courses.length===0&&filter!=="All") return null;
        return (
          <div key={path.id} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
            borderRadius:"var(--r2)", marginBottom:"var(--s4)", overflow:"hidden" }}>
            {/* Path header */}
            <div style={{ padding:"var(--s4)", cursor:"pointer", display:"flex", gap:"var(--s4)", alignItems:"center" }}
              onClick={()=>setExpandedPath(e=>{ const n=new Set(e); n.has(path.id)?n.delete(path.id):n.add(path.id); return n; })}>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:"var(--s3)", marginBottom:"var(--s2)" }}>
                  <span style={{ fontWeight:700, color:"var(--t1)" }}>{path.name}</span>
                  {isComplete && (
                    <span style={{ background:"var(--ok)", color:"#fff", borderRadius:"var(--pill)",
                      fontSize:"var(--xs)", fontWeight:800, padding:"2px 10px" }}>🏆 Certified!</span>
                  )}
                  <span style={{ fontSize:"var(--xs)", color:"var(--t3)", border:"1px solid var(--gb)",
                    borderRadius:"var(--pill)", padding:"1px 7px" }}>{path.role}</span>
                </div>
                <div style={{ height:6, background:"var(--glass)", borderRadius:"var(--pill)", overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${pct}%`,
                    background:isComplete?"var(--ok)":pct>50?"var(--info)":"var(--warn)",
                    borderRadius:"var(--pill)", transition:"width .4s" }} />
                </div>
              </div>
              <div style={{ textAlign:"right", flexShrink:0 }}>
                <div style={{ fontWeight:700, color:isComplete?"var(--ok)":"var(--t1)" }}>{done}/{total}</div>
                <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{pct}%</div>
              </div>
              <span style={{ color:"var(--t3)", fontSize:12 }}>{expandedPath.has(path.id)?"▼":"▶"}</span>
            </div>

            {/* Courses */}
            {expandedPath.has(path.id) && (
              <div style={{ borderTop:"1px solid var(--gb)" }}>
                {courses.map(course=>{
                  const overdue = isOverdue(course);
                  return (
                    <div key={course.id} style={{ display:"flex", gap:"var(--s3)", alignItems:"center",
                      padding:"var(--s3) var(--s4)", borderBottom:"1px solid var(--gb)",
                      background:overdue?"rgba(239,68,68,.04)":"transparent" }}>
                      <button onClick={()=>toggleComplete(path.id,course.id)}
                        style={{ width:22, height:22, borderRadius:"50%", flexShrink:0, cursor:"pointer",
                          border:`2px solid ${course.completed?"var(--ok)":overdue?"var(--err)":"var(--gb)"}`,
                          background:course.completed?"var(--ok)":"transparent",
                          display:"flex", alignItems:"center", justifyContent:"center",
                          color:"#fff", fontSize:12 }}>
                        {course.completed?"✓":""}
                      </button>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:"var(--sm)", color:course.completed?"var(--t3)":"var(--t1)",
                          textDecoration:course.completed?"line-through":"none", fontWeight:500 }}>
                          {course.name}
                        </div>
                        <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>⏱ {course.duration}</div>
                      </div>
                      <div style={{ textAlign:"right", flexShrink:0 }}>
                        {course.completed ? (
                          <span style={{ fontSize:"var(--xs)", color:"var(--ok)" }}>✓ {course.completedDate}</span>
                        ) : (
                          <span style={{ fontSize:"var(--xs)", color:overdue?"var(--err)":"var(--t3)",
                            fontWeight:overdue?700:400 }}>
                            {overdue?"⚠️ Overdue":"Due"}: {course.dueDate}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
