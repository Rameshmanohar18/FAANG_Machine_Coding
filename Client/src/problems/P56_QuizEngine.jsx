/**
 * PROBLEM 56 — Quiz / Assessment Engine
 * Asked at: Google, PowerSchool
 */
import { useState, useEffect, useRef } from "react";

const QUESTIONS = [
  { id:1, q:"What does CSS stand for?", options:["Cascading Style Sheets","Computer Style Sheets","Creative Style System","Colorful Style Sheets"], answer:0 },
  { id:2, q:"Which hook is used for side effects in React?", options:["useState","useEffect","useContext","useReducer"], answer:1 },
  { id:3, q:"What is the time complexity of binary search?", options:["O(n)","O(n²)","O(log n)","O(1)"], answer:2 },
  { id:4, q:"Which HTTP method is idempotent?", options:["POST","PATCH","PUT","DELETE"], answer:2 },
  { id:5, q:"What does 'this' refer to in an arrow function?", options:["The function itself","The global object","The enclosing lexical context","undefined"], answer:2 },
];

const TOTAL_TIME = 60;

export default function QuizEngine() {
  const [phase, setPhase]       = useState("quiz"); // quiz | results
  const [current, setCurrent]   = useState(0);
  const [answers, setAnswers]   = useState({});
  const [selected, setSelected] = useState(null);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const timerRef                = useRef(null);

  useEffect(() => {
    if (phase !== "quiz") return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); setPhase("results"); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [phase]);

  const selectOption = (idx) => { if (phase !== "quiz") return; setSelected(idx); };

  const next = () => {
    const newAnswers = { ...answers, [current]: selected };
    setAnswers(newAnswers);
    setSelected(null);
    if (current < QUESTIONS.length - 1) setCurrent(c => c + 1);
    else { clearInterval(timerRef.current); setPhase("results"); }
  };

  const retake = () => {
    setPhase("quiz"); setCurrent(0); setAnswers({}); setSelected(null); setTimeLeft(TOTAL_TIME);
  };

  const score = QUESTIONS.filter((q,i) => answers[i] === q.answer).length;
  const pct   = Math.round((score / QUESTIONS.length) * 100);

  if (phase === "results") {
    return (
      <div className="card">
        <h2 className="card-title">📝 Quiz Results</h2>
        <div style={{ textAlign:"center", marginBottom:"var(--s6)" }}>
          <div style={{ fontSize:64, marginBottom:"var(--s2)" }}>{pct>=80?"🎉":pct>=60?"😊":"😔"}</div>
          <div style={{ fontSize:"var(--xl)", fontWeight:800, color: pct>=80?"var(--ok)":pct>=60?"var(--warn)":"var(--err)" }}>
            {score}/{QUESTIONS.length} — {pct}%
          </div>
        </div>
        {QUESTIONS.map((q,i) => {
          const userAns = answers[i];
          const correct = userAns === q.answer;
          return (
            <div key={q.id} style={{ background:"var(--glass2)", border:`1px solid ${correct?"var(--ok)":"var(--err)"}`,
              borderRadius:"var(--r2)", padding:"var(--s4)", marginBottom:"var(--s3)" }}>
              <div style={{ fontWeight:600, color:"var(--t1)", marginBottom:"var(--s3)" }}>
                {i+1}. {q.q}
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:"var(--s2)" }}>
                {q.options.map((opt,oi) => (
                  <div key={oi} style={{ padding:"var(--s2) var(--s3)", borderRadius:"var(--r1)", fontSize:"var(--sm)",
                    background: oi===q.answer ? "var(--ok-bg,rgba(34,197,94,.15))" : oi===userAns && !correct ? "var(--err-bg,rgba(239,68,68,.1))" : "transparent",
                    border: `1px solid ${oi===q.answer?"var(--ok)":oi===userAns&&!correct?"var(--err)":"var(--gb)"}`,
                    color: oi===q.answer?"var(--ok)":oi===userAns&&!correct?"var(--err)":"var(--t2)" }}>
                    {oi===q.answer?"✓ ":oi===userAns&&!correct?"✗ ":""}{opt}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
        <button className="btn btn-primary" style={{ width:"100%", marginTop:"var(--s4)" }} onClick={retake}>
          🔄 Retake Quiz
        </button>
      </div>
    );
  }

  const q = QUESTIONS[current];
  const progress = ((current) / QUESTIONS.length) * 100;

  return (
    <div className="card">
      <h2 className="card-title">📝 Quiz / Assessment Engine</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, PowerSchool.</strong> Timed multiple-choice quiz with auto-submit, scoring, and per-question review.
      </p>

      {/* Progress + Timer */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"var(--s3)" }}>
        <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Question {current+1} of {QUESTIONS.length}</span>
        <span style={{ fontWeight:700, color: timeLeft<=10?"var(--err)":"var(--ok)", fontFamily:"var(--mono)" }}>
          ⏱ {timeLeft}s
        </span>
      </div>
      <div style={{ height:6, background:"var(--glass2)", borderRadius:"var(--pill)", marginBottom:"var(--s5)", overflow:"hidden" }}>
        <div style={{ height:"100%", width:`${progress}%`, background:"var(--a)", borderRadius:"var(--pill)",
          transition:"width .3s" }} />
      </div>

      <div style={{ fontWeight:700, fontSize:"var(--lg)", color:"var(--t1)", marginBottom:"var(--s5)" }}>
        {q.q}
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:"var(--s3)", marginBottom:"var(--s5)" }}>
        {q.options.map((opt,i) => (
          <button key={i} onClick={() => selectOption(i)}
            style={{ padding:"var(--s3) var(--s4)", borderRadius:"var(--r2)", textAlign:"left",
              border:`2px solid ${selected===i?"var(--a)":"var(--gb)"}`,
              background:selected===i?"var(--abg)":"var(--glass2)",
              color:selected===i?"var(--a2)":"var(--t1)", cursor:"pointer",
              fontFamily:"var(--font)", fontSize:"var(--sm)", transition:"all var(--tr)" }}>
            <span style={{ fontWeight:700, marginRight:"var(--s3)", color:"var(--t3)" }}>
              {["A","B","C","D"][i]}.
            </span>
            {opt}
          </button>
        ))}
      </div>

      <button className="btn btn-primary" style={{ width:"100%" }}
        onClick={next} disabled={selected===null}>
        {current < QUESTIONS.length-1 ? "Next →" : "Submit Quiz"}
      </button>
    </div>
  );
}
