/**
 * PROBLEM 55 — Course Enrollment System
 * Asked at: PowerSchool, Altimetrik
 */
import { useState, useMemo } from "react";

const INIT_COURSES = [
  { id:1, name:"Data Structures",      instructor:"Dr. Smith",   credits:4, schedule:"Mon/Wed 9-10:30", seats:3,  enrolled:27 },
  { id:2, name:"Web Development",      instructor:"Prof. Jones", credits:3, schedule:"Tue/Thu 11-12:30",seats:10, enrolled:20 },
  { id:3, name:"Machine Learning",     instructor:"Dr. Patel",   credits:4, schedule:"Mon/Wed 2-3:30",  seats:0,  enrolled:30 },
  { id:4, name:"Database Systems",     instructor:"Prof. Lee",   credits:3, schedule:"Fri 9-12",        seats:5,  enrolled:25 },
  { id:5, name:"Operating Systems",    instructor:"Dr. Kumar",   credits:4, schedule:"Tue/Thu 2-3:30",  seats:2,  enrolled:28 },
  { id:6, name:"Computer Networks",    instructor:"Prof. Wang",  credits:3, schedule:"Mon/Wed 4-5:30",  seats:8,  enrolled:22 },
  { id:7, name:"Software Engineering", instructor:"Dr. Brown",   credits:3, schedule:"Fri 1-4",         seats:12, enrolled:18 },
  { id:8, name:"Algorithms",           instructor:"Prof. Davis", credits:4, schedule:"Tue/Thu 9-10:30", seats:1,  enrolled:29 },
];

export default function CourseEnrollment() {
  const [courses, setCourses]   = useState(INIT_COURSES);
  const [enrolled, setEnrolled] = useState(new Set());

  const enroll = (id) => {
    setCourses(cs => cs.map(c => c.id===id && c.seats>0 ? { ...c, seats:c.seats-1, enrolled:c.enrolled+1 } : c));
    setEnrolled(e => new Set([...e, id]));
  };

  const drop = (id) => {
    setCourses(cs => cs.map(c => c.id===id ? { ...c, seats:c.seats+1, enrolled:c.enrolled-1 } : c));
    setEnrolled(e => { const n=new Set(e); n.delete(id); return n; });
  };

  const enrolledCourses = courses.filter(c => enrolled.has(c.id));
  const totalCredits    = enrolledCourses.reduce((s,c)=>s+c.credits,0);

  return (
    <div className="card">
      <h2 className="card-title">🎓 Course Enrollment System</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at PowerSchool, Altimetrik.</strong> Course catalogue with enroll/drop functionality and credit load tracking.
      </p>

      {totalCredits > 18 && (
        <div style={{ background:"var(--warn-bg,rgba(245,158,11,.1))", border:"1px solid var(--warn)",
          borderRadius:"var(--r2)", padding:"var(--s3)", marginBottom:"var(--s4)", color:"var(--warn)", fontWeight:700 }}>
          ⚠️ Credit overload! You have {totalCredits} credits (max 18).
        </div>
      )}

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        {/* Catalogue */}
        <div style={{ flex:2, minWidth:300 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Course Catalogue</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:"var(--s3)" }}>
            {courses.map(c => {
              const isEnrolled = enrolled.has(c.id);
              const isFull     = c.seats === 0;
              return (
                <div key={c.id} style={{ background:"var(--glass2)", border:`1px solid ${isEnrolled?"var(--ok)":"var(--gb)"}`,
                  borderRadius:"var(--r2)", padding:"var(--s4)" }}>
                  <div style={{ fontWeight:700, color:"var(--t1)", marginBottom:"var(--s1)" }}>{c.name}</div>
                  <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s1)" }}>👤 {c.instructor}</div>
                  <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s1)" }}>🕐 {c.schedule}</div>
                  <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s3)", fontSize:"var(--xs)" }}>
                    <span style={{ color:"var(--a2)", fontWeight:700 }}>{c.credits} credits</span>
                    <span style={{ color: isFull?"var(--err)":"var(--ok)" }}>
                      {isFull ? "Full" : `${c.seats} seats left`}
                    </span>
                    <span style={{ color:"var(--t3)" }}>{c.enrolled} enrolled</span>
                  </div>
                  {isEnrolled ? (
                    <button className="btn btn-sm" style={{ width:"100%", background:"var(--err)", color:"#fff", border:"none" }}
                      onClick={() => drop(c.id)}>Drop Course</button>
                  ) : (
                    <button className="btn btn-primary btn-sm" style={{ width:"100%" }}
                      onClick={() => enroll(c.id)} disabled={isFull}>
                      {isFull ? "Full" : "Enroll"}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Enrolled sidebar */}
        <div style={{ flex:"0 0 220px", minWidth:200 }}>
          <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
            padding:"var(--s4)", position:"sticky", top:0 }}>
            <div className="label" style={{ marginBottom:"var(--s3)" }}>My Courses</div>
            {enrolledCourses.length === 0 ? (
              <div style={{ color:"var(--t3)", fontSize:"var(--xs)" }}>No courses enrolled yet.</div>
            ) : (
              enrolledCourses.map(c => (
                <div key={c.id} style={{ padding:"var(--s2) 0", borderBottom:"1px solid var(--gb)",
                  fontSize:"var(--xs)" }}>
                  <div style={{ color:"var(--t1)", fontWeight:600 }}>{c.name}</div>
                  <div style={{ color:"var(--t3)" }}>{c.credits} credits</div>
                </div>
              ))
            )}
            <div style={{ marginTop:"var(--s3)", display:"flex", justifyContent:"space-between",
              fontWeight:800, fontSize:"var(--sm)" }}>
              <span style={{ color:"var(--t2)" }}>Total Credits</span>
              <span style={{ color: totalCredits>18?"var(--err)":"var(--ok)" }}>{totalCredits}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
