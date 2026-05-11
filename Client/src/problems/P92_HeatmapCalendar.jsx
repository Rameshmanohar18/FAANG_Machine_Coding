/**
 * PROBLEM 92 — Heatmap Calendar
 * Asked at: GitHub, Google, Atlassian
 */
import { useState, useMemo } from "react";

const YEARS = [2024, 2025, 2026];

const generateActivity = (year) => {
  const data = {};
  const start = new Date(year, 0, 1);
  const end   = new Date(year, 11, 31);
  for (let d = new Date(start); d <= end; d.setDate(d.getDate()+1)) {
    const key = d.toISOString().slice(0,10);
    // Simulate realistic activity — weekdays more active
    const dow = d.getDay();
    const isWeekend = dow === 0 || dow === 6;
    const rand = Math.random();
    if (rand < (isWeekend ? 0.3 : 0.6)) {
      data[key] = Math.floor(Math.random() * 12) + 1;
    }
  }
  return data;
};

const ACTIVITY_DATA = Object.fromEntries(YEARS.map(y=>[y, generateActivity(y)]));

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const intensityColor = (count) => {
  if (!count) return "var(--glass2)";
  if (count <= 2)  return "#0e4429";
  if (count <= 5)  return "#006d32";
  if (count <= 8)  return "#26a641";
  return "#39d353";
};

export default function HeatmapCalendar() {
  const [year, setYear]       = useState(2026);
  const [tooltip, setTooltip] = useState(null);

  const activity = ACTIVITY_DATA[year];

  const { weeks, monthLabels, stats } = useMemo(() => {
    const jan1 = new Date(year, 0, 1);
    const dec31 = new Date(year, 11, 31);
    // Pad to start on Sunday
    const startPad = jan1.getDay();
    const days = [];
    for (let i = 0; i < startPad; i++) days.push(null);
    for (let d = new Date(jan1); d <= dec31; d.setDate(d.getDate()+1)) {
      days.push(new Date(d));
    }
    // Group into weeks
    const weeks = [];
    for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i,i+7));

    // Month labels: find first week of each month
    const monthLabels = {};
    weeks.forEach((week, wi) => {
      week.forEach(d => {
        if (d && d.getDate() <= 7) {
          const m = d.getMonth();
          if (!monthLabels[m]) monthLabels[m] = wi;
        }
      });
    });

    // Stats
    const allCounts = Object.values(activity);
    const total = allCounts.reduce((s,v)=>s+v,0);
    // Longest streak
    let longest = 0, current = 0, curStreak = 0;
    for (let d = new Date(jan1); d <= dec31; d.setDate(d.getDate()+1)) {
      const key = d.toISOString().slice(0,10);
      if (activity[key]) { current++; curStreak++; longest = Math.max(longest,current); }
      else { current = 0; }
    }

    return { weeks, monthLabels, stats:{ total, longest, current:curStreak } };
  }, [year, activity]);

  return (
    <div className="card">
      <h2 className="card-title">📅 Heatmap Calendar</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at GitHub, Google, Atlassian.</strong> GitHub-style contribution heatmap calendar with tooltip and stats.
      </p>

      {/* Year selector */}
      <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s4)" }}>
        {YEARS.map(y=>(
          <button key={y} className={`btn btn-sm ${year===y?"btn-primary":"btn-ghost"}`}
            onClick={()=>setYear(y)}>{y}</button>
        ))}
      </div>

      {/* Stats */}
      <div style={{ display:"flex", gap:"var(--s4)", marginBottom:"var(--s5)", flexWrap:"wrap" }}>
        {[["Total Contributions",stats.total,"var(--ok)"],
          ["Longest Streak",`${stats.longest} days`,"var(--a2)"],
          ["Current Streak",`${stats.current} days`,"var(--warn)"]].map(([l,v,c])=>(
          <div key={l} style={{ background:"var(--glass2)", border:`1px solid ${c}`, borderRadius:"var(--r2)",
            padding:"var(--s3) var(--s4)", flex:1, minWidth:120, textAlign:"center" }}>
            <div style={{ fontSize:"var(--lg)", fontWeight:800, color:c }}>{v}</div>
            <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Calendar */}
      <div style={{ overflowX:"auto" }}>
        <div style={{ position:"relative", paddingTop:20, display:"inline-block" }}>
          {/* Month labels */}
          <div style={{ display:"flex", position:"absolute", top:0, left:0 }}>
            {weeks.map((_, wi) => {
              const monthEntry = Object.entries(monthLabels).find(([,w])=>w===wi);
              return (
                <div key={wi} style={{ width:13, flexShrink:0 }}>
                  {monthEntry && (
                    <span style={{ fontSize:10, color:"var(--t3)", whiteSpace:"nowrap",
                      position:"absolute", top:0 }}>
                      {MONTHS[+monthEntry[0]]}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Grid */}
          <div style={{ display:"flex", gap:2 }}>
            {weeks.map((week, wi) => (
              <div key={wi} style={{ display:"flex", flexDirection:"column", gap:2 }}>
                {week.map((day, di) => {
                  if (!day) return <div key={di} style={{ width:11, height:11 }} />;
                  const key = day.toISOString().slice(0,10);
                  const count = activity[key] || 0;
                  return (
                    <div key={di}
                      onMouseEnter={e=>setTooltip({ key, count, x:e.clientX, y:e.clientY })}
                      onMouseLeave={()=>setTooltip(null)}
                      style={{ width:11, height:11, borderRadius:2,
                        background:intensityColor(count),
                        border:"1px solid rgba(255,255,255,.05)",
                        cursor:"pointer", transition:"transform .1s" }}
                      onMouseOver={e=>e.currentTarget.style.transform="scale(1.3)"}
                      onMouseOut={e=>e.currentTarget.style.transform="scale(1)"} />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div style={{ position:"fixed", left:tooltip.x+12, top:tooltip.y-40, zIndex:1000,
          background:"rgba(13,16,37,.95)", border:"1px solid var(--gb)", borderRadius:"var(--r1)",
          padding:"var(--s2) var(--s3)", fontSize:"var(--xs)", color:"var(--t1)", pointerEvents:"none",
          boxShadow:"0 4px 12px rgba(0,0,0,.4)" }}>
          <strong style={{ color:"var(--ok)" }}>{tooltip.count} contributions</strong>
          <span style={{ color:"var(--t3)", marginLeft:"var(--s2)" }}>on {tooltip.key}</span>
        </div>
      )}

      {/* Legend */}
      <div style={{ display:"flex", alignItems:"center", gap:"var(--s2)", marginTop:"var(--s4)",
        fontSize:"var(--xs)", color:"var(--t3)" }}>
        <span>Less</span>
        {[0,2,5,8,12].map(v=>(
          <div key={v} style={{ width:11, height:11, borderRadius:2, background:intensityColor(v),
            border:"1px solid rgba(255,255,255,.05)" }} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
