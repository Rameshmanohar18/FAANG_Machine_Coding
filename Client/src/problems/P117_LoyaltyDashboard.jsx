/**
 * PROBLEM 117 — Loyalty Points Dashboard
 * Asked at: Google, Intuit, Shopify
 */
import { useState, useMemo } from "react";

const TIERS = [
  { name:"Bronze",   min:0,    max:999,  color:"#cd7f32", icon:"🥉" },
  { name:"Silver",   min:1000, max:4999, color:"#c0c0c0", icon:"🥈" },
  { name:"Gold",     min:5000, max:9999, color:"#ffd700", icon:"🥇" },
  { name:"Platinum", min:10000,max:Infinity,color:"#e5e4e2",icon:"💎" },
];

const REWARDS = [
  { id:1, name:"$5 Discount",      points:500,  icon:"🎟️" },
  { id:2, name:"Free Shipping",    points:300,  icon:"🚚" },
  { id:3, name:"$20 Discount",     points:1500, icon:"💰" },
  { id:4, name:"Premium Support",  points:2000, icon:"🎧" },
  { id:5, name:"Exclusive Badge",  points:5000, icon:"🏅" },
];

const INIT_HISTORY = [
  { id:1, date:"2026-05-01", activity:"Purchase #ORD-1001",  earned:250,  redeemed:0,   balance:3250 },
  { id:2, date:"2026-05-03", activity:"Redeemed Free Shipping",earned:0,  redeemed:300, balance:2950 },
  { id:3, date:"2026-05-05", activity:"Purchase #ORD-1002",  earned:180,  redeemed:0,   balance:3130 },
  { id:4, date:"2026-05-07", activity:"Referral Bonus",      earned:500,  redeemed:0,   balance:3630 },
  { id:5, date:"2026-05-08", activity:"Purchase #ORD-1003",  earned:120,  redeemed:0,   balance:3750 },
];

export default function LoyaltyDashboard() {
  const [points, setPoints]     = useState(3750);
  const [history, setHistory]   = useState(INIT_HISTORY);
  const [redeemed, setRedeemed] = useState(new Set());
  const [toast, setToast]       = useState(null);
  const [nextId, setNextId]     = useState(10);

  const tier = useMemo(()=>TIERS.find(t=>points>=t.min&&points<=t.max)||TIERS[0],[points]);
  const nextTier = useMemo(()=>TIERS[TIERS.indexOf(tier)+1],[tier]);

  const redeem = (reward) => {
    if (points < reward.points) return;
    setPoints(p=>p-reward.points);
    setHistory(h=>[{ id:nextId, date:new Date().toISOString().slice(0,10),
      activity:`Redeemed ${reward.name}`, 
      earned:0, redeemed:reward.points, 
      balance:points-reward.points },
      ...h]);
    setNextId(n=>n+1);
    setToast(`Redeemed: ${reward.name}!`);
    setTimeout(()=>setToast(null),3000);
  };

  const referFriend = () => {
    const bonus = 500;
    setPoints(p=>p+bonus);
    setHistory(h=>[{ id:nextId, 
      date:new Date().toISOString().slice(0,10),
      activity:"Referral Bonus", 
      earned:bonus, 
      redeemed:0, 
      balance:points+bonus }, ...h]);
    setNextId(n=>n+1);
    setToast(`+${bonus} points from referral!`);
    setTimeout(()=>setToast(null),3000);
  };

  const expiringPoints = 200;
  const expiryDate = "2026-06-07";

  return (
    <div className="card">
      <h2 className="card-title">🏆 Loyalty Points Dashboard</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Intuit, Shopify.</strong> Loyalty program tracker with points balance, tier status, and redemption.
      </p>

      {toast && (
        <div style={{ background:"rgba(34,197,94,.1)", border:"1px solid var(--ok)", borderRadius:"var(--r2)",
          padding:"var(--s3)", marginBottom:"var(--s4)", color:"var(--ok)", fontWeight:600 }}>
          ✅ {toast}
        </div>
      )}

      {/* Points + Tier */}
      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap", marginBottom:"var(--s5)" }}>
        <div style={{ flex:1, minWidth:200, background:"var(--glass2)",
          border:`2px solid ${tier.color}`, borderRadius:"var(--r2)", padding:"var(--s5)", textAlign:"center" }}>
          <div style={{ fontSize:48, marginBottom:"var(--s2)" }}>{tier.icon}</div>
          <div style={{ fontSize:"var(--xl)", fontWeight:800, color:tier.color }}>{tier.name}</div>
          <div style={{ fontSize:36, fontWeight:800, color:"var(--t1)", margin:"var(--s2) 0" }}>
            {points.toLocaleString()}
          </div>
          <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>points balance</div>
        </div>

        <div style={{ flex:2, minWidth:240 }}>
          {nextTier && (
            <div style={{ marginBottom:"var(--s4)" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:"var(--s2)" }}>
                <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Progress to {nextTier.icon} {nextTier.name}</span>
                <span style={{ fontSize:"var(--xs)", fontWeight:700, color:nextTier.color }}>
                  {(nextTier.min-points).toLocaleString()} pts needed
                </span>
              </div>
              <div style={{ height:10, background:"var(--glass2)", borderRadius:"var(--pill)", overflow:"hidden" }}>
                <div style={{ height:"100%", borderRadius:"var(--pill)", transition:"width .4s",
                  background:`linear-gradient(90deg,${tier.color},${nextTier.color})`,
                  width:`${Math.min(100,((points-tier.min)/(nextTier.min-tier.min))*100)}%` }} />
              </div>
            </div>
          )}

          {/* Expiry warning */}
          <div style={{ background:"rgba(245,158,11,.1)", border:"1px solid var(--warn)", borderRadius:"var(--r2)",
            padding:"var(--s3)", marginBottom:"var(--s4)" }}>
            <div style={{ fontSize:"var(--xs)", color:"var(--warn)", fontWeight:700 }}>
              ⚠️ {expiringPoints} points expiring on {expiryDate}
            </div>
          </div>

          <button className="btn btn-primary btn-sm" onClick={referFriend}>
            👥 Refer a Friend (+500 pts)
          </button>
        </div>
      </div>

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        {/* Rewards */}
        <div style={{ flex:1, minWidth:240 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Redeem Points</div>
          <div style={{ display:"flex", flexDirection:"column", gap:"var(--s2)" }}>
            {REWARDS.map(r=>(
              <div key={r.id} style={{ display:"flex", gap:"var(--s3)", alignItems:"center",
                background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
                padding:"var(--s3)", opacity:points<r.points?0.5:1 }}>
                <span style={{ fontSize:24 }}>{r.icon}</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:600, color:"var(--t1)", fontSize:"var(--sm)" }}>{r.name}</div>
                  <div style={{ fontSize:"var(--xs)", color:"var(--a2)", fontWeight:700 }}>
                    {r.points.toLocaleString()} pts
                  </div>
                </div>
                <button className="btn btn-primary btn-sm" style={{ fontSize:"var(--xs)" }}
                  onClick={()=>redeem(r)} disabled={points<r.points}>
                  {points>=r.points?"Redeem":"Need more"}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* History */}
        <div style={{ flex:1, minWidth:240 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Points History</div>
          <div style={{ maxHeight:300, overflowY:"auto" }}>
            {history.map(h=>(
              <div key={h.id} style={{ padding:"var(--s2) 0", borderBottom:"1px solid var(--gb)" }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:2 }}>
                  <span style={{ fontSize:"var(--xs)", color:"var(--t1)", fontWeight:500 }}>{h.activity}</span>
                  <span style={{ fontSize:"var(--xs)", fontWeight:700,
                    color:h.earned>0?"var(--ok)":"var(--err)" }}>
                    {h.earned>0?`+${h.earned}`:h.redeemed>0?`-${h.redeemed}`:""}
                  </span>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between" }}>
                  <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{h.date}</span>
                  <span style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Balance: {h.balance.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
