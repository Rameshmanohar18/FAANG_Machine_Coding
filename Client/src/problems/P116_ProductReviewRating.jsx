/**
 * PROBLEM 116 — Product Review & Rating System
 * Asked at: Google, HP, Amazon
 */
import { useState, useMemo } from "react";

const INIT_REVIEWS = [
  { id:1, title:"Excellent product!",    body:"Works perfectly, very happy with the purchase.",  rating:5, reviewer:"Alice C.", helpful:12, notHelpful:1, date:"2026-04-10" },
  { id:2, title:"Good but pricey",       body:"Quality is great but a bit expensive for what it is.", rating:4, reviewer:"Bob P.",   helpful:8,  notHelpful:2, date:"2026-04-15" },
  { id:3, title:"Average experience",    body:"Nothing special, does the job but nothing more.",  rating:3, reviewer:"Carol D.", helpful:5,  notHelpful:3, date:"2026-04-20" },
  { id:4, title:"Disappointed",          body:"Expected better quality based on the description.", rating:2, reviewer:"Dave K.",  helpful:3,  notHelpful:1, date:"2026-04-25" },
  { id:5, title:"Absolutely love it!",   body:"Best purchase I've made this year. Highly recommend!", rating:5, reviewer:"Eve N.", helpful:20, notHelpful:0, date:"2026-05-01" },
  { id:6, title:"Decent product",        body:"Does what it says. Delivery was fast.",            rating:4, reviewer:"Frank W.", helpful:6,  notHelpful:1, date:"2026-05-03" },
];

const SORT_OPTIONS = ["Most Recent","Highest Rated","Most Helpful"];

export default function ProductReviewRating() {
  const [reviews, setReviews]   = useState(INIT_REVIEWS);
  const [filterStar, setFilterStar] = useState(0);
  const [sortBy, setSortBy]     = useState("Most Recent");
  const [hoverStar, setHoverStar] = useState(0);
  const [form, setForm]         = useState({ title:"", body:"", rating:0, reviewer:"" });
  const [formError, setFormError] = useState("");
  const [nextId, setNextId]     = useState(10);

  const avgRating = useMemo(()=>(reviews.reduce((s,r)=>s+r.rating,0)/reviews.length).toFixed(1),[reviews]);

  const starCounts = useMemo(()=>{
    const c = {1:0,2:0,3:0,4:0,5:0};
    reviews.forEach(r=>c[r.rating]++);
    return c;
  },[reviews]);

  const filtered = useMemo(()=>{
    let list = filterStar ? reviews.filter(r=>r.rating===filterStar) : reviews;
    if (sortBy==="Highest Rated") list=[...list].sort((a,b)=>b.rating-a.rating);
    else if (sortBy==="Most Helpful") list=[...list].sort((a,b)=>b.helpful-a.helpful);
    else list=[...list].sort((a,b)=>b.date.localeCompare(a.date));
    return list;
  },[reviews,filterStar,sortBy]);

  const vote = (id, type) => {
    setReviews(rs=>rs.map(r=>r.id===id?{...r,[type]:r[type]+1}:r));
  };

  const submitReview = () => {
    if (!form.title.trim()||!form.body.trim()||!form.reviewer.trim()) { 
      setFormError("All fields required"); 
      return; }
    if (form.rating===0) { 
      setFormError("Please select a rating"); 
      return; }
    setReviews(rs=>[...rs,{ id:nextId, ...form, helpful:0, notHelpful:0, 
      date:new Date().toISOString().slice(0,10) }]);
    setNextId(n=>n+1); 
    setForm({ title:"", body:"", rating:0, reviewer:"" });
     setFormError("");
  };

  const Stars = ({ rating, size=16, interactive=false, hover=0, onHover=()=>{}, onClick=()=>{} }) => (
    <span style={{ display:"inline-flex", gap:2 }}>
      {[1,2,3,4,5].map(n=>(
        <span key={n} style={{ fontSize:size, cursor:interactive?"pointer":"default",
          color:(interactive?hover||rating:rating)>=n?"#f59e0b":"var(--glass2)" }}
          onMouseEnter={()=>interactive&&onHover(n)}
          onMouseLeave={()=>interactive&&onHover(0)}
          onClick={()=>interactive&&onClick(n)}>★</span>
      ))}
    </span>
  );

  return (
    <div className="card">
      <h2 className="card-title">⭐ Product Review & Rating System</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, HP, Amazon.</strong> Review submission, star ratings, and sentiment-filtered review list.
      </p>

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap", marginBottom:"var(--s5)" }}>
        {/* Rating summary */}
        <div style={{ flex:"0 0 200px", minWidth:180 }}>
          <div style={{ textAlign:"center", marginBottom:"var(--s3)" }}>
            <div style={{ fontSize:48, fontWeight:800, color:"#f59e0b" }}>{avgRating}</div>
            <Stars rating={Math.round(+avgRating)} size={20} />
            <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginTop:"var(--s1)" }}>
              {reviews.length} reviews
            </div>
          </div>
          {[5,4,3,2,1].map(star=>(
            <div key={star} style={{ display:"flex", gap:"var(--s2)", alignItems:"center", marginBottom:4,
              cursor:"pointer" }} onClick={()=>setFilterStar(filterStar===star?0:star)}>
              <span style={{ fontSize:"var(--xs)", color:filterStar===star?"#f59e0b":"var(--t3)", minWidth:8 }}>{star}</span>
              <span style={{ fontSize:12, color:"#f59e0b" }}>★</span>
              <div style={{ flex:1, height:6, background:"var(--glass2)", borderRadius:"var(--pill)", overflow:"hidden" }}>
                <div style={{ height:"100%", width:`${(starCounts[star]/reviews.length)*100}%`,
                  background:filterStar===star?"#f59e0b":"var(--warn)", borderRadius:"var(--pill)" }} />
              </div>
              <span style={{ fontSize:"var(--xs)", color:"var(--t3)", minWidth:16 }}>{starCounts[star]}</span>
            </div>
          ))}
        </div>

        {/* Write review */}
        <div style={{ flex:1, minWidth:260 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Write a Review</div>
          <div style={{ marginBottom:"var(--s3)" }}>
            <Stars rating={form.rating} size={28} interactive hover={hoverStar}
              onHover={setHoverStar} onClick={n=>setForm(f=>({...f,rating:n}))} />
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:"var(--s3)" }}>
            <input className="input" placeholder="Your name" value={form.reviewer}
              onChange={e=>setForm(f=>({...f,reviewer:e.target.value}))} />
            <input className="input" placeholder="Review title" value={form.title}
              onChange={e=>setForm(f=>({...f,title:e.target.value}))} />
            <textarea className="textarea" style={{ minHeight:80 }} placeholder="Your review..."
              value={form.body} onChange={e=>setForm(f=>({...f,body:e.target.value}))} />
            {formError && <div style={{ color:"var(--err)", fontSize:"var(--xs)" }}>{formError}</div>}
            <button className="btn btn-primary btn-sm" onClick={submitReview}>Submit Review</button>
          </div>
        </div>
      </div>

      {/* Sort + filter */}
      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        <select className="select" style={{ width:"auto" }} value={sortBy} onChange={e=>setSortBy(e.target.value)}>
          {SORT_OPTIONS.map(s=><option key={s}>{s}</option>)}
        </select>
        {filterStar>0 && (
          <button className="btn btn-ghost btn-sm" onClick={()=>setFilterStar(0)}>
            ✕ {filterStar}★ filter
          </button>
        )}
        <span style={{ marginLeft:"auto", fontSize:"var(--xs)", color:"var(--t3)" }}>
          {filtered.length} reviews
        </span>
      </div>

      {/* Reviews list */}
      {filtered.map(r=>(
        <div key={r.id} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
          borderRadius:"var(--r2)", padding:"var(--s4)", marginBottom:"var(--s3)" }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s2)" }}>
            <div>
              <Stars rating={r.rating} size={14} />
              <span style={{ fontWeight:700, color:"var(--t1)", marginLeft:"var(--s2)", fontSize:"var(--sm)" }}>{r.title}</span>
            </div>
            <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{r.date}</span>
          </div>
          <div style={{ fontSize:"var(--sm)", color:"var(--t2)", marginBottom:"var(--s3)", lineHeight:1.5 }}>{r.body}</div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>By {r.reviewer}</span>
            <div style={{ display:"flex", gap:"var(--s3)", alignItems:"center" }}>
              <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Helpful?</span>
              <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }}
                onClick={()=>vote(r.id,"helpful")}>👍 {r.helpful}</button>
              <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)" }}
                onClick={()=>vote(r.id,"notHelpful")}>👎 {r.notHelpful}</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
