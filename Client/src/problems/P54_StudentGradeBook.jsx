/**
 * PROBLEM 54 — Student Grade Book
 * Asked at: PowerSchool, Google
 */
import { useState, useMemo } from "react";

const INIT_STUDENTS = ["Alice","Bob","Carol","Dave","Eve","Frank"];
const INIT_ASSIGNMENTS = ["HW1","HW2","Quiz1","Midterm","HW3","Final"];

function makeGrades() {
  const g = {};
  INIT_STUDENTS.forEach(s => {
    g[s] = {};
    INIT_ASSIGNMENTS.forEach(a => { g[s][a] = Math.floor(Math.random()*41)+60; });
  });
  return g;
}

const gradeColor = v => v >= 90 ? "var(--ok)" : v >= 70 ? "var(--warn)" : "var(--err)";
const letterGrade = v => v >= 90 ? "A" : v >= 80 ? "B" : v >= 70 ? "C" : v >= 60 ? "D" : "F";

export default function StudentGradeBook() {
  const [grades, setGrades]           = useState(makeGrades);
  const [assignments, setAssignments] = useState(INIT_ASSIGNMENTS);
  const [editing, setEditing]         = useState(null); // {student, assignment}
  const [editVal, setEditVal]         = useState("");
  const [newAssign, setNewAssign]     = useState("");
  const [renamingIdx, setRenamingIdx] = useState(null);
  const [renameVal, setRenameVal]     = useState("");

  const avg = (student) => {
    const vals = assignments.map(a => grades[student]?.[a] ?? 0);
    return vals.length ? Math.round(vals.reduce((s,v)=>s+v,0)/vals.length) : 0;
  };

  const classAvg = (assignment) => {
    const vals = INIT_STUDENTS.map(s => grades[s]?.[assignment] ?? 0);
    return vals.length ? Math.round(vals.reduce((s,v)=>s+v,0)/vals.length) : 0;
  };

  const commitEdit = () => {
    if (!editing) return;
    const v = Math.min(100, Math.max(0, parseInt(editVal)||0));
    setGrades(g => ({ ...g, [editing.student]:{ ...g[editing.student], [editing.assignment]:v } }));
    setEditing(null);
  };

  const addAssignment = () => {
    const name = newAssign.trim() || `Assign${assignments.length+1}`;
    setAssignments(a => [...a, name]);
    setGrades(g => {
      const ng = { ...g };
      INIT_STUDENTS.forEach(s => { ng[s] = { ...ng[s], [name]:0 }; });
      return ng;
    });
    setNewAssign("");
  };

  const renameAssignment = (idx) => {
    const oldName = assignments[idx];
    const newName = renameVal.trim() || oldName;
    setAssignments(a => a.map((x,i) => i===idx ? newName : x));
    setGrades(g => {
      const ng = {};
      Object.keys(g).forEach(s => {
        ng[s] = {};
        Object.keys(g[s]).forEach(k => { ng[s][k===oldName?newName:k] = g[s][k]; });
      });
      return ng;
    });
    setRenamingIdx(null);
  };

  return (
    <div className="card">
      <h2 className="card-title">📚 Student Grade Book</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at PowerSchool, Google.</strong> Editable grade grid with per-student averages and class summary.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", alignItems:"center" }}>
        <input className="input" style={{ width:160 }} placeholder="Assignment name"
          value={newAssign} onChange={e=>setNewAssign(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&addAssignment()} />
        <button className="btn btn-primary btn-sm" onClick={addAssignment}>+ Add Assignment</button>
      </div>

      <div style={{ overflowX:"auto" }}>
        <table style={{ borderCollapse:"collapse", fontSize:"var(--sm)", minWidth:600 }}>
          <thead>
            <tr style={{ borderBottom:"2px solid var(--gb)" }}>
              <th style={{ padding:"var(--s2) var(--s3)", textAlign:"left", color:"var(--t3)", fontSize:"var(--xs)", minWidth:100 }}>Student</th>
              {assignments.map((a,i) => (
                <th key={a} style={{ padding:"var(--s2) var(--s3)", color:"var(--t3)", fontSize:"var(--xs)", minWidth:80, cursor:"pointer" }}
                  onDoubleClick={() => { setRenamingIdx(i); setRenameVal(a); }}>
                  {renamingIdx===i ? (
                    <input className="input" style={{ width:70, fontSize:"var(--xs)", padding:"2px 4px" }}
                      value={renameVal} onChange={e=>setRenameVal(e.target.value)}
                      onBlur={()=>renameAssignment(i)} onKeyDown={e=>e.key==="Enter"&&renameAssignment(i)}
                      autoFocus />
                  ) : a}
                </th>
              ))}
              <th style={{ padding:"var(--s2) var(--s3)", color:"var(--t3)", fontSize:"var(--xs)", minWidth:70 }}>Avg</th>
              <th style={{ padding:"var(--s2) var(--s3)", color:"var(--t3)", fontSize:"var(--xs)", minWidth:50 }}>Grade</th>
            </tr>
          </thead>
          <tbody>
            {INIT_STUDENTS.map(student => {
              const studentAvg = avg(student);
              return (
                <tr key={student} style={{ borderBottom:"1px solid var(--gb)" }}>
                  <td style={{ padding:"var(--s2) var(--s3)", fontWeight:600, color:"var(--t1)" }}>{student}</td>
                  {assignments.map(a => {
                    const val = grades[student]?.[a] ?? 0;
                    const isEditing = editing?.student===student && editing?.assignment===a;
                    return (
                      <td key={a} style={{ padding:"2px var(--s2)", textAlign:"center" }}>
                        {isEditing ? (
                          <input type="number" className="input"
                            style={{ width:56, textAlign:"center", padding:"2px 4px", fontSize:"var(--sm)" }}
                            value={editVal} onChange={e=>setEditVal(e.target.value)}
                            onBlur={commitEdit} onKeyDown={e=>e.key==="Enter"&&commitEdit()} autoFocus />
                        ) : (
                          <span onClick={() => { setEditing({student,assignment:a}); setEditVal(String(val)); }}
                            style={{ display:"inline-block", width:48, padding:"3px 6px", borderRadius:"var(--r1)",
                              background:`${gradeColor(val)}22`, color:gradeColor(val),
                              fontWeight:700, cursor:"pointer", fontSize:"var(--xs)" }}>
                            {val}
                          </span>
                        )}
                      </td>
                    );
                  })}
                  <td style={{ padding:"var(--s2) var(--s3)", textAlign:"center", fontWeight:700, color:gradeColor(studentAvg) }}>
                    {studentAvg}
                  </td>
                  <td style={{ padding:"var(--s2) var(--s3)", textAlign:"center" }}>
                    <span style={{ background:gradeColor(studentAvg), color:"#fff", borderRadius:"var(--pill)",
                      padding:"2px 8px", fontWeight:800, fontSize:"var(--xs)" }}>{letterGrade(studentAvg)}</span>
                  </td>
                </tr>
              );
            })}
            {/* Class average row */}
            <tr style={{ borderTop:"2px solid var(--gb)", background:"var(--glass2)" }}>
              <td style={{ padding:"var(--s2) var(--s3)", fontWeight:700, color:"var(--t3)", fontSize:"var(--xs)" }}>Class Avg</td>
              {assignments.map(a => {
                const ca = classAvg(a);
                return (
                  <td key={a} style={{ padding:"var(--s2) var(--s3)", textAlign:"center",
                    fontWeight:700, color:gradeColor(ca), fontSize:"var(--xs)" }}>{ca}</td>
                );
              })}
              <td colSpan={2} />
            </tr>
          </tbody>
        </table>
      </div>
      <p style={{ fontSize:"var(--xs)", color:"var(--t3)", marginTop:"var(--s3)" }}>
        💡 Click any grade cell to edit. Double-click a column header to rename.
      </p>
    </div>
  );
}
