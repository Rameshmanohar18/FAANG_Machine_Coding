/**
 * PROBLEM 67 — Flash Sale Countdown
 * Asked at: Intuit, E-Commerce companies
 */
import { useState, useEffect, useRef } from "react";

const SALE_DURATION = 10 * 60; // 10 minutes in seconds

const INIT_PRODUCTS = [
  { id:1, name:"Sony WH-1000XM5",  original:349, sale:199, stock:5,  total:5  },
  { id:2, name:"Samsung 4K TV 55\"",original:799, sale:449, stock:3,  total:3  },
  { id:3, name:"iPad Air 5th Gen", original:599, sale:379, stock:8,  total:8  },
  { id:4, name:"Dyson V15 Vacuum", original:749, sale:499, stock:2,  total:2  },
  { id:5, name:"Apple Watch S9",   original:399, sale:279, stock:10, total:10 },
  { id:6, name:"Kindle Paperwhite",original:139, sale:79,  stock:15, total:15 },
];

export default function FlashSaleCountdown() {
  const [timeLeft, setTimeLeft] = useState(SALE_DURATION);
  const [products, setProducts] = useState(INIT_PRODUCTS);
  const [bought, setBought]     = useState(new Set());
  const timerRef                = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(t => { if (t <= 1) { clearInterval(timerRef.current); return 0; } return t - 1; });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  const saleEnded = timeLeft === 0;

  const buyNow = (id) => {
    setProducts(ps => ps.map(p => p.id === id && p.stock > 0 ? { ...p, stock: p.stock - 1 } : p));
    setBought(b => new Set([...b, id + "-" + Date.now()]));
  };

  const h = String(Math.floor(timeLeft / 3600)).padStart(2, "0");
  const m = String(Math.floor((timeLeft % 3600) / 60)).padStart(2, "0");
  const s = String(timeLeft % 60).padStart(2, "0");

  return (
    <div className="card">
      <h2 className="card-title">⚡ Flash Sale Countdown</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Intuit, E-Commerce companies.</strong> Live countdown timer with limited-stock product cards and buy flow.
      </p>

      {/* Countdown */}
      <div style={{ textAlign:"center", marginBottom:"var(--s6)" }}>
        {saleEnded ? (
          <div style={{ background:"var(--err-bg,rgba(239,68,68,.1))", border:"1px solid var(--err)",
            borderRadius:"var(--r2)", padding:"var(--s4)", display:"inline-block" }}>
            <div style={{ fontSize:"var(--xl)", fontWeight:800, color:"var(--err)" }}>🔴 Sale Ended</div>
          </div>
        ) : (
          <div>
            <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s2)", textTransform:"uppercase", letterSpacing:".1em" }}>
              Sale ends in
            </div>
            <div style={{ display:"flex", gap:"var(--s3)", justifyContent:"center" }}>
              {[[h,"HRS"],[m,"MIN"],[s,"SEC"]].map(([val,label]) => (
                <div key={label} style={{ background:"var(--glass2)", border:"1px solid var(--a)",
                  borderRadius:"var(--r2)", padding:"var(--s3) var(--s4)", minWidth:70, textAlign:"center" }}>
                  <div style={{ fontSize:36, fontWeight:800, color:"var(--a2)", fontFamily:"var(--mono)",
                    transition:"all .3s" }}>{val}</div>
                  <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Products */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:"var(--s4)" }}>
        {products.map(p => {
          const discount = Math.round((1 - p.sale / p.original) * 100);
          const soldOut  = p.stock === 0;
          const stockPct = (p.stock / p.total) * 100;
          return (
            <div key={p.id} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
              borderRadius:"var(--r2)", padding:"var(--s4)" }}>
              <div style={{ fontWeight:700, color:"var(--t1)", marginBottom:"var(--s2)" }}>{p.name}</div>
              <div style={{ display:"flex", gap:"var(--s3)", alignItems:"baseline", marginBottom:"var(--s2)" }}>
                <span style={{ fontSize:"var(--xl)", fontWeight:800, color:"var(--ok)" }}>${p.sale}</span>
                <span style={{ fontSize:"var(--sm)", color:"var(--t3)", textDecoration:"line-through" }}>${p.original}</span>
                <span style={{ background:"var(--err)", color:"#fff", borderRadius:"var(--pill)",
                  fontSize:"var(--xs)", fontWeight:800, padding:"2px 8px" }}>-{discount}%</span>
              </div>
              {/* Stock bar */}
              <div style={{ marginBottom:"var(--s3)" }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:"var(--xs)", color:"var(--t3)", marginBottom:4 }}>
                  <span>{soldOut ? "Sold Out!" : `${p.stock} left`}</span>
                  <span>{p.total - p.stock} sold</span>
                </div>
                <div style={{ height:6, background:"var(--glass)", borderRadius:"var(--pill)", overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${100-stockPct}%`,
                    background: stockPct < 30 ? "var(--err)" : "var(--ok)",
                    borderRadius:"var(--pill)", transition:"width .3s" }} />
                </div>
              </div>
              <button className="btn btn-primary btn-sm" style={{ width:"100%" }}
                onClick={() => buyNow(p.id)}
                disabled={soldOut || saleEnded}>
                {soldOut ? "Sold Out" : saleEnded ? "Sale Ended" : "Buy Now ⚡"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
