/**
 * PROBLEM 110 — Poll / Survey Creator
 * Asked at: Google, Atlassian, SurveyMonkey
 */
import { useState, useMemo } from "react";

const QUESTION_TYPES = ["Multiple Choice","Short Text","Rating (1-5)","Yes/No"];

const INIT_QUESTIONS = [
  { id:1, type:"Multiple Choice", text:"How satisfied are you with our product?",
    options:["Very Satisfied","Satisfied","Neutral","Dissatisfied","Very Dissatisfied"], required:true },
  { id:2, type:"Rating (1-5)", text:"Rate the ease of use (1=Hard, 5=Easy)", options:[], required:true },
  { id:3, type:"Yes/No", text:"Would you recommend us to a friend?", options:[], required:false },
  { id:4, type:"Short Text", text:"Any additional comments?", options:[], required:false },
];

const MOCK_RESPONSES = [
  { 1:"Very Satisfied", 2:5, 3:"Yes", 4:"Great product!" },
  { 1:"Satisfied",      2:4, 3:"Yes", 4:"" },
  { 1:"Neutral",        2:3, 3:"No",  4:"Needs improvement" },
  { 1:"Very Satisfied", 2:5, 3:"Yes", 4:"Love it!" },
  { 1:"Satisfied",      2:4, 3:"Yes", 4:"" },
];

export default function PollSurveyCreator() {
  const [questions, setQuestions] = useState(INIT_QUESTIONS);
  const [tab, setTab]             = useState("build"); // build | preview | results
  const [answers, setAnswers]     = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [responses, setResponses] = useState(MOCK_RESPONSES);
  const [nextId, setNextId]       = useState(10);
  const [newQ, setNewQ]           = useState({ type:"Multiple Choice", text:"", options:["",""] });
  const [showAddForm, setShowAddForm] = useState(false);

  const moveQuestion = (id, dir) => {
    setQuestions(qs=>{
      const idx = qs.findIndex(q=>q.id===id);
      const newIdx = idx+dir;
      if (newIdx<0||newIdx>=qs.length) return qs;
      const arr=[...qs]; [arr[idx],arr[newIdx]]=[arr[newIdx],arr[idx]]; return arr;
    });
  };

  const deleteQuestion = (id) => setQuestions(qs=>qs.filter(q=>q.id!==id));

  const addQuestion = () => {
    if (!newQ.text.trim()) return;
    setQuestions(qs=>[...qs,{ id:nextId, ...newQ, options:newQ.type==="Multiple Choice"?newQ.options.filter(Boolean):[] }]);
    setNextId(n=>n+1); setNewQ({ type:"Multiple Choice", text:"", options:["",""] }); setShowAddForm(false);
  };

  const submitSurvey = () => {
    const required = questions.filter(q=>q.required);
    const allAnswered = required.every(q=>answers[q.id]!==undefined&&answers[q.id]!=="");
    if (!allAnswered) return;
    setResponses(rs=>[...rs,answers]);
    setSubmitted(true);
  };

  const retake = () => { setAnswers({}); setSubmitted(false); };

  // Results aggregation
  const results = useMemo(()=>{
    const r = {};
    questions.forEach(q=>{
      if (q.type==="Multiple Choice"||q.type==="Yes/No") {
        const counts = {};
        responses.forEach(resp=>{ const v=resp[q.id]; if(v) counts[v]=(counts[v]||0)+1; });
        r[q.id] = { type:"bar", counts };
      } else if (q.type==="Rating (1-5)") {
        const vals = responses.map(resp=>resp[q.id]).filter(Boolean).map(Number);
        r[q.id] = { type:"avg", avg:vals.length?(vals.reduce((s,v)=>s+v,0)/vals.length).toFixed(1):0, vals };
      } else {
        r[q.id] = { type:"text", texts:responses.map(resp=>resp[q.id]).filter(Boolean) };
      }
    });
    return r;
  },[questions,responses]);

  return (
    <div className="card">
      <h2 className="card-title">📊 Poll / Survey Creator</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Atlassian, SurveyMonkey.</strong> Survey builder with multiple question types and live results view.
      </p>

      <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s4)" }}>
        {["build","preview","results"].map(t=>(
          <button key={t} className={`btn btn-sm ${tab===t?"btn-primary":"btn-ghost"}`}
            onClick={()=>{ setTab(t); if(t==="preview"){setSubmitted(false);setAnswers({});} }}
            style={{ textTransform:"capitalize" }}>{t}</button>
        ))}
        <span style={{ marginLeft:"auto", fontSize:"var(--xs)", color:"var(--t3)" }}>
          {responses.length} responses
        </span>
      </div>

      {/* BUILD */}
      {tab==="build" && (
        <div>
          {questions.map((q,i)=>(
            <div key={q.id} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
              borderRadius:"var(--r2)", padding:"var(--s4)", marginBottom:"var(--s3)" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"var(--s2)" }}>
                <div style={{ flex:1 }}>
                  <span style={{ fontSize:"var(--xs)", color:"var(--a2)", border:"1px solid var(--a)",
                    borderRadius:"var(--pill)", padding:"1px 7px", marginRight:"var(--s2)" }}>{q.type}</span>
                  {q.required && <span style={{ fontSize:"var(--xs)", color:"var(--err)" }}>*required</span>}
                  <div style={{ fontWeight:600, color:"var(--t1)", marginTop:"var(--s2)" }}>{q.text}</div>
                  {q.options.length>0 && (
                    <div style={{ display:"flex", gap:"var(--s2)", marginTop:"var(--s2)", flexWrap:"wrap" }}>
                      {q.options.map((o,oi)=>(
                        <span key={oi} style={{ fontSize:"var(--xs)", color:"var(--t3)", background:"var(--glass)",
                          borderRadius:"var(--pill)", padding:"2px 8px" }}>{o}</span>
                      ))}
                    </div>
                  )}
                </div>
                <div style={{ display:"flex", gap:"var(--s1)", flexShrink:0 }}>
                  <button className="btn btn-ghost btn-sm" onClick={()=>moveQuestion(q.id,-1)} disabled={i===0}>▲</button>
                  <button className="btn btn-ghost btn-sm" onClick={()=>moveQuestion(q.id,1)} disabled={i===questions.length-1}>▼</button>
                  <button className="btn btn-ghost btn-sm" style={{ color:"var(--err)" }} onClick={()=>deleteQuestion(q.id)}>✕</button>
                </div>
              </div>
            </div>
          ))}

          {showAddForm ? (
            <div style={{ background:"var(--glass2)", border:"1px solid var(--a)", borderRadius:"var(--r2)", padding:"var(--s4)" }}>
              <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s3)", flexWrap:"wrap" }}>
                <select className="select" style={{ flex:1, minWidth:160 }} value={newQ.type}
                  onChange={e=>setNewQ(q=>({...q,type:e.target.value}))}>
                  {QUESTION_TYPES.map(t=><option key={t}>{t}</option>)}
                </select>
                <input className="input" style={{ flex:3, minWidth:200 }} placeholder="Question text"
                  value={newQ.text} onChange={e=>setNewQ(q=>({...q,text:e.target.value}))} />
              </div>
              {newQ.type==="Multiple Choice" && (
                <div style={{ marginBottom:"var(--s3)" }}>
                  {newQ.options.map((opt,i)=>(
                    <input key={i} className="input" style={{ marginBottom:"var(--s2)", fontSize:"var(--xs)" }}
                      placeholder={`Option ${i+1}`} value={opt}
                      onChange={e=>setNewQ(q=>({ ...q, options:q.options.map((o,oi)=>oi===i?e.target.value:o) }))} />
                  ))}
                  <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }}
                    onClick={()=>setNewQ(q=>({...q,options:[...q.options,""]}))}>+ Add Option</button>
                </div>
              )}
              <div style={{ display:"flex", gap:"var(--s2)" }}>
                <button className="btn btn-primary btn-sm" onClick={addQuestion}>Add Question</button>
                <button className="btn btn-ghost btn-sm" onClick={()=>setShowAddForm(false)}>Cancel</button>
              </div>
            </div>
          ) : (
            <button className="btn btn-primary btn-sm" onClick={()=>setShowAddForm(true)}>+ Add Question</button>
          )}
        </div>
      )}

      {/* PREVIEW */}
      {tab==="preview" && (
        submitted ? (
          <div style={{ textAlign:"center", padding:"var(--s6)" }}>
            <div style={{ fontSize:48, marginBottom:"var(--s3)" }}>✅</div>
            <h3 style={{ color:"var(--ok)" }}>Thank you for your response!</h3>
            <button className="btn btn-ghost btn-sm" style={{ marginTop:"var(--s4)" }} onClick={retake}>Retake Survey</button>
          </div>
        ) : (
          <div>
            {questions.map((q,i)=>(
              <div key={q.id} style={{ marginBottom:"var(--s5)" }}>
                <div style={{ fontWeight:600, color:"var(--t1)", marginBottom:"var(--s3)" }}>
                  {i+1}. {q.text} {q.required&&<span style={{ color:"var(--err)" }}>*</span>}
                </div>
                {q.type==="Multiple Choice" && (
                  <div style={{ display:"flex", flexDirection:"column", gap:"var(--s2)" }}>
                    {q.options.map(opt=>(
                      <label key={opt} style={{ display:"flex", alignItems:"center", gap:"var(--s3)",
                        cursor:"pointer", padding:"var(--s2) var(--s3)", borderRadius:"var(--r2)",
                        border:`1px solid ${answers[q.id]===opt?"var(--a)":"var(--gb)"}`,
                        background:answers[q.id]===opt?"var(--abg)":"transparent" }}>
                        <input type="radio" name={`q${q.id}`} value={opt} checked={answers[q.id]===opt}
                          onChange={()=>setAnswers(a=>({...a,[q.id]:opt}))} />
                        <span style={{ fontSize:"var(--sm)", color:"var(--t1)" }}>{opt}</span>
                      </label>
                    ))}
                  </div>
                )}
                {q.type==="Rating (1-5)" && (
                  <div style={{ display:"flex", gap:"var(--s3)" }}>
                    {[1,2,3,4,5].map(n=>(
                      <button key={n} onClick={()=>setAnswers(a=>({...a,[q.id]:n}))}
                        style={{ width:44, height:44, borderRadius:"50%", border:`2px solid ${answers[q.id]===n?"var(--a)":"var(--gb)"}`,
                          background:answers[q.id]===n?"var(--a)":"transparent", cursor:"pointer",
                          fontWeight:700, color:answers[q.id]===n?"#fff":"var(--t2)", fontSize:"var(--sm)" }}>
                        {n}
                      </button>
                    ))}
                  </div>
                )}
                {q.type==="Yes/No" && (
                  <div style={{ display:"flex", gap:"var(--s3)" }}>
                    {["Yes","No"].map(opt=>(
                      <button key={opt} onClick={()=>setAnswers(a=>({...a,[q.id]:opt}))}
                        className={`btn btn-sm ${answers[q.id]===opt?"btn-primary":"btn-ghost"}`}>{opt}</button>
                    ))}
                  </div>
                )}
                {q.type==="Short Text" && (
                  <textarea className="textarea" style={{ minHeight:80 }} placeholder="Your answer..."
                    value={answers[q.id]||""} onChange={e=>setAnswers(a=>({...a,[q.id]:e.target.value}))} />
                )}
              </div>
            ))}
            <button className="btn btn-primary" onClick={submitSurvey}>Submit Survey</button>
          </div>
        )
      )}

      {/* RESULTS */}
      {tab==="results" && (
        <div>
          {questions.map(q=>{
            const r = results[q.id];
            return (
              <div key={q.id} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
                borderRadius:"var(--r2)", padding:"var(--s4)", marginBottom:"var(--s3)" }}>
                <div style={{ fontWeight:600, color:"var(--t1)", marginBottom:"var(--s3)" }}>{q.text}</div>
                {r.type==="bar" && (
                  <div>
                    {Object.entries(r.counts).map(([opt,count])=>{
                      const pct = Math.round((count/responses.length)*100);
                      return (
                        <div key={opt} style={{ marginBottom:"var(--s2)" }}>
                          <div style={{ display:"flex", justifyContent:"space-between", fontSize:"var(--xs)",
                            color:"var(--t2)", marginBottom:2 }}>
                            <span>{opt}</span><span>{count} ({pct}%)</span>
                          </div>
                          <div style={{ height:8, background:"var(--glass)", borderRadius:"var(--pill)", overflow:"hidden" }}>
                            <div style={{ height:"100%", width:`${pct}%`, background:"var(--a)",
                              borderRadius:"var(--pill)", transition:"width .4s" }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                {r.type==="avg" && (
                  <div style={{ display:"flex", alignItems:"center", gap:"var(--s4)" }}>
                    <span style={{ fontSize:36, fontWeight:800, color:"var(--ok)" }}>{r.avg}</span>
                    <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>avg rating · {r.vals.length} responses</span>
                  </div>
                )}
                {r.type==="text" && (
                  <div style={{ display:"flex", flexDirection:"column", gap:"var(--s2)" }}>
                    {r.texts.map((t,i)=>(
                      <div key={i} style={{ fontSize:"var(--xs)", color:"var(--t2)", padding:"var(--s2) var(--s3)",
                        background:"var(--glass)", borderRadius:"var(--r1)" }}>"{t}"</div>
                    ))}
                    {r.texts.length===0&&<div style={{ color:"var(--t3)", fontSize:"var(--xs)" }}>No text responses yet</div>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
