/**
 * PROBLEM 108 — Meeting Room Booking System
 * Asked at: Google, Microsoft, ServiceNow
 */
import { useState, useMemo } from "react";

const ROOMS = [
  { id:1, name:"Boardroom A",  capacity:12, amenities:["projector","whiteboard","video"], floor:1 },
  { id:2, name:"Focus Room B", capacity:4,  amenities:["whiteboard"],                    floor:1 },
  { id:3, name:"Conference C", capacity:8,  amenities:["projector","video"],              floor:2 },
  { id:4, name:"Huddle D",     capacity:3,  amenities:["whiteboard"],                    floor:2 },
  { id:5, name:"Training E",   capacity:20, amenities:["projector","whiteboard","video"], floor:3 },
];

const HOURS = Array.from({length:10},(_,i)=>`${i+8}:00`); // 8:00 - 17:00

const INIT_BOOKINGS = [
  { id:1, roomId:1, title:"Q2 Planning",    organiser:"Alice",  attendees:8,  start:"9:00",  end:"10:00", date:"2026-05-08" },
  { id:2, roomId:3, title:"Design Review",  organiser:"Bob",    attendees:5,  start:"11:00", end:"12:00", date:"2026-05-08" },
  { id:3, roomId:1, title:"Board Meeting",  organiser:"Carol",  attendees:10, start:"14:00", end:"16:00", date:"2026-05-08" },
  { id:4, roomId:5, title:"All Hands",      organiser:"Dave",   attendees:18, start:"10:00", end:"11:00", date:"2026-05-09" },
];

const TODAY = "2026-05-08";

export default function MeetingRoomBooking() {
  const [bookings, setBookings] = useState(INIT_BOOKINGS);
  const [date, setDate]         = useState(TODAY);
  const [filterCap, setFilterCap] = useState(0);
  const [filterAmenity, setFilterAmenity] = useState("All");
  const [showForm, setShowForm] = useState(null); // roomId
  const [form, setForm]         = useState({ title:"", organiser:"", attendees:1, start:"9:00", end:"10:00" });
  const [formError, setFormError] = useState("");
  const [nextId, setNextId]     = useState(10);
  const [myBookingsOpen, setMyBookingsOpen] = useState(false);

  const dayBookings = useMemo(()=>bookings.filter(b=>b.date===date),[bookings,date]);

  const isConflict = (roomId, start, end, excludeId=null) => {
    return dayBookings.some(b => b.roomId===roomId && b.id!==excludeId &&
      !(end<=b.start || start>=b.end));
  };

  const book = (roomId) => {
    if (!form.title.trim() || !form.organiser.trim()) {
       setFormError("Title and organiser required");
        return; }
    if (form.start >= form.end)
       { 
        setFormError("End time must be after start time"); 
        return; }
    if (isConflict(roomId, form.start, form.end))
       {
         setFormError("Room is already booked for this time");
          return; }
    setBookings(bs=>[...bs,{ id:nextId, roomId, ...form, attendees:+form.attendees, date }]);
    setNextId(n=>n+1); setShowForm(null); setFormError("");
    setForm({ title:"", organiser:"", attendees:1, start:"9:00", end:"10:00" });
  };

  const cancelBooking = (id) => setBookings(bs=>bs.filter(b=>b.id!==id));

  const filteredRooms = ROOMS.filter(r => {
    if (filterCap > 0 && r.capacity < filterCap) return false;
    if (filterAmenity !== "All" && !r.amenities.includes(filterAmenity)) return false;
    return true;
  });

  const hourToNum = (h) => parseInt(h);

  return (
    <div className="card">
      <h2 className="card-title">🏢 Meeting Room Booking</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Microsoft, ServiceNow.</strong> Room booking calendar with conflict detection and resource management.
      </p>

      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
        <input className="input" type="date" style={{ width:"auto" }} value={date} onChange={e=>setDate(e.target.value)} />
        <select className="select" style={{ width:"auto" }} value={filterCap}
          onChange={e=>setFilterCap(+e.target.value)}>
          <option value={0}>Any Capacity</option>
          {[3,4,8,12,20].map(c=><option key={c} value={c}>{c}+ people</option>)}
        </select>
        <select className="select" style={{ width:"auto" }} value={filterAmenity}
          onChange={e=>setFilterAmenity(e.target.value)}>
          <option value="All">All Amenities</option>
          {["projector","whiteboard","video"].map(a=><option key={a}>{a}</option>)}
        </select>
        <button className="btn btn-ghost btn-sm" style={{ marginLeft:"auto" }}
          onClick={()=>setMyBookingsOpen(v=>!v)}>
          My Bookings ({dayBookings.filter(b=>b.organiser==="Alice").length})
        </button>
      </div>

      {myBookingsOpen && (
        <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
          padding:"var(--s4)", marginBottom:"var(--s4)" }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>My Bookings — {date}</div>
          {dayBookings.filter(b=>b.organiser==="Alice").length === 0 ? (
            <div style={{ color:"var(--t3)", fontSize:"var(--xs)" }}>No bookings for this date</div>
          ) : dayBookings.filter(b=>b.organiser==="Alice").map(b=>(
            <div key={b.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
              padding:"var(--s2) 0", borderBottom:"1px solid var(--gb)", fontSize:"var(--xs)" }}>
              <span style={{ color:"var(--t1)", fontWeight:600 }}>{b.title}</span>
              <span style={{ color:"var(--t3)" }}>{ROOMS.find(r=>r.id===b.roomId)?.name} · {b.start}–{b.end}</span>
              <button className="btn btn-ghost btn-sm" style={{ color:"var(--err)", fontSize:"var(--xs)" }}
                onClick={()=>cancelBooking(b.id)}>Cancel</button>
            </div>
          ))}
        </div>
      )}

      {/* Week grid */}
      <div style={{ overflowX:"auto" }}>
        <div style={{ minWidth:600 }}>
          {/* Header */}
          <div style={{ display:"grid", gridTemplateColumns:`120px repeat(${filteredRooms.length},1fr)`,
            gap:"var(--s2)", marginBottom:"var(--s2)" }}>
            <div />
            {filteredRooms.map(r=>(
              <div key={r.id} style={{ background:"var(--glass2)", borderRadius:"var(--r1)",
                padding:"var(--s2) var(--s3)", textAlign:"center" }}>
                <div style={{ fontWeight:700, fontSize:"var(--xs)", color:"var(--t1)" }}>{r.name}</div>
                <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
                  👥 {r.capacity} · Floor {r.floor}
                </div>
                <div style={{ display:"flex", gap:2, justifyContent:"center", marginTop:2, flexWrap:"wrap" }}>
                  {r.amenities.map(a=>(
                    <span key={a} style={{ fontSize:9, color:"var(--a2)", border:"1px solid var(--a)",
                      borderRadius:"var(--pill)", padding:"0 4px" }}>{a}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Time slots */}
          {HOURS.map(hour=>(
            <div key={hour} style={{ display:"grid",
              gridTemplateColumns:`120px repeat(${filteredRooms.length},1fr)`,
              gap:"var(--s2)", marginBottom:2 }}>
              <div style={{ fontSize:"var(--xs)", color:"var(--t3)", textAlign:"right",
                paddingRight:"var(--s3)", paddingTop:"var(--s2)" }}>{hour}</div>
              {filteredRooms.map(room=>{
                const booking = dayBookings.find(b=>b.roomId===room.id && b.start===hour);
                const occupied = dayBookings.some(b=>b.roomId===room.id &&
                  hourToNum(b.start)<=hourToNum(hour) && hourToNum(b.end)>hourToNum(hour));
                return (
                  <div key={room.id}
                    onClick={()=>{ if(!occupied){ setShowForm(room.id); setFormError(""); setForm(f=>({...f,start:hour,end:`${hourToNum(hour)+1}:00`})); }}}
                    style={{ height:36, borderRadius:"var(--r1)", cursor:occupied?"default":"pointer",
                      background: booking?"var(--a)":occupied?"var(--glass2)":"transparent",
                      border:`1px solid ${booking?"var(--a)":occupied?"var(--gb)":"var(--gb)44"}`,
                      display:"flex", alignItems:"center", justifyContent:"center",
                      transition:"all .2s", overflow:"hidden" }}
                    onMouseEnter={e=>{ if(!occupied) e.currentTarget.style.background="var(--abg)"; }}
                    onMouseLeave={e=>{ if(!occupied) e.currentTarget.style.background="transparent"; }}>
                    {booking && (
                      <span style={{ fontSize:"var(--xs)", color:"#fff", fontWeight:600,
                        overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", padding:"0 4px" }}>
                        {booking.title}
                      </span>
                    )}
                    {!occupied && <span style={{ fontSize:"var(--xs)", color:"var(--t3)", opacity:.5 }}>+</span>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Booking form modal */}
      {showForm && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.6)", display:"flex",
          alignItems:"center", justifyContent:"center", zIndex:1000 }}
          onClick={()=>setShowForm(null)}>
          <div style={{ background:"var(--bg,#0d1025)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
            padding:"var(--s6)", minWidth:340 }} onClick={e=>e.stopPropagation()}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s4)" }}>
              <h3 style={{ color:"var(--t1)" }}>Book {ROOMS.find(r=>r.id===showForm)?.name}</h3>
              <button className="btn btn-ghost btn-sm" onClick={()=>setShowForm(null)}>✕</button>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:"var(--s3)" }}>
              {[["title","Meeting Title","text"],["organiser","Organiser","text"]].map(([k,ph,type])=>(
                <div key={k} className="form-row">
                  <label className="label">{ph}</label>
                  <input className="input" type={type} placeholder={ph}
                    value={form[k]} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))} />
                </div>
              ))}
              <div style={{ display:"flex", gap:"var(--s3)" }}>
                <div className="form-row" style={{ flex:1 }}>
                  <label className="label">Start</label>
                  <select className="select" value={form.start} onChange={e=>setForm(f=>({...f,start:e.target.value}))}>
                    {HOURS.map(h=><option key={h}>{h}</option>)}
                  </select>
                </div>
                <div className="form-row" style={{ flex:1 }}>
                  <label className="label">End</label>
                  <select className="select" value={form.end} onChange={e=>setForm(f=>({...f,end:e.target.value}))}>
                    {HOURS.slice(1).map(h=><option key={h}>{h}</option>)}
                    <option>18:00</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <label className="label">Attendees</label>
                <input className="input" type="number" min={1} max={ROOMS.find(r=>r.id===showForm)?.capacity}
                  value={form.attendees} onChange={e=>setForm(f=>({...f,attendees:e.target.value}))} />
              </div>
              {formError && <div style={{ color:"var(--err)", fontSize:"var(--xs)" }}>⚠️ {formError}</div>}
              <button className="btn btn-primary" onClick={()=>book(showForm)}>Book Room</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
