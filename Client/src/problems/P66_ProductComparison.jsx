/**
 * PROBLEM 66 — Product Comparison Tool
 * Asked at: HP, Google Shopping
 */
import { useState, useMemo } from "react";

const PRODUCTS = [
  { id:1, name:"HP Spectre x360",   brand:"HP",     price:1499, ram:"16GB", storage:"512GB SSD", display:"13.5\" OLED", battery:"17h", weight:"1.3kg", score:88 },
  { id:2, name:"Dell XPS 15",       brand:"Dell",   price:1799, ram:"32GB", storage:"1TB SSD",   display:"15.6\" OLED", battery:"13h", weight:"1.8kg", score:91 },
  { id:3, name:"MacBook Pro 14\"",  brand:"Apple",  price:1999, ram:"16GB", storage:"512GB SSD", display:"14.2\" Mini-LED", battery:"18h", weight:"1.6kg", score:95 },
  { id:4, name:"Lenovo ThinkPad X1",brand:"Lenovo", price:1299, ram:"16GB", storage:"512GB SSD", display:"14\" IPS",    battery:"15h", weight:"1.1kg", score:85 },
  { id:5, name:"Asus ZenBook 14",   brand:"Asus",   price:999,  ram:"16GB", storage:"512GB SSD", display:"14\" OLED",   battery:"12h", weight:"1.2kg", score:82 },
  { id:6, name:"Microsoft Surface", brand:"Microsoft",price:1599,ram:"16GB",storage:"256GB SSD", display:"13.5\" PixelSense","battery":"15h",weight:"1.3kg",score:87 },
];

const SPECS = ["brand","price","ram","storage","display","battery","weight","score"];
const SPEC_LABELS = { brand:"Brand", price:"Price (USD)", ram:"RAM", storage:"Storage", display:"Display", battery:"Battery", weight:"Weight", score:"Score /100" };

export default function ProductComparison() {
  const [tray, setTray] = useState([]);

  const addToCompare = (id) => {
    if (tray.length >= 4 || tray.includes(id)) return;
    setTray(t => [...t, id]);
  };
  const removeFromTray = (id) => setTray(t => t.filter(x => x !== id));

  const compareProducts = PRODUCTS.filter(p => tray.includes(p.id));
  const bestPick = compareProducts.reduce((best, p) => (!best || p.score > best.score) ? p : best, null);

  const bestVal = (spec) => {
    if (compareProducts.length < 2) return null;
    const vals = compareProducts.map(p => p[spec]);
    if (spec === "price" || spec === "weight") return Math.min(...vals.map(v => parseFloat(v)));
    if (spec === "score") return Math.max(...vals.map(v => parseFloat(v)));
    return null; // string specs — no highlight
  };

  return (
    <div className="card">
      <h2 className="card-title">⚖️ Product Comparison Tool</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at HP, Google Shopping.</strong> Side-by-side product spec comparison with best-value highlighting.
      </p>

      {/* Catalogue */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:"var(--s3)", marginBottom:"var(--s5)" }}>
        {PRODUCTS.map(p => {
          const inTray = tray.includes(p.id);
          const maxed  = tray.length >= 4 && !inTray;
          return (
            <div key={p.id} style={{ background:"var(--glass2)", border:`1px solid ${inTray?"var(--a)":"var(--gb)"}`,
              borderRadius:"var(--r2)", padding:"var(--s3)", position:"relative" }}>
              {bestPick?.id === p.id && (
                <span style={{ position:"absolute", top:-8, right:8, background:"var(--ok)", color:"#fff",
                  fontSize:"var(--xs)", fontWeight:800, padding:"2px 8px", borderRadius:"var(--pill)" }}>
                  Best Pick ⭐
                </span>
              )}
              <div style={{ fontWeight:700, color:"var(--t1)", fontSize:"var(--sm)", marginBottom:"var(--s1)" }}>{p.name}</div>
              <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s1)" }}>{p.brand}</div>
              <div style={{ fontWeight:800, color:"var(--ok)", marginBottom:"var(--s3)" }}>${p.price}</div>
              <button className={`btn btn-sm ${inTray?"btn-ghost":"btn-primary"}`}
                style={{ width:"100%", fontSize:"var(--xs)" }}
                onClick={() => inTray ? removeFromTray(p.id) : addToCompare(p.id)}
                disabled={maxed}
                title={maxed ? "Max 4 products" : ""}>
                {inTray ? "✓ Added" : maxed ? "Max 4 products" : "+ Compare"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Comparison table */}
      {compareProducts.length >= 2 && (
        <div style={{ overflowX:"auto" }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Comparison ({compareProducts.length} products)</div>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"var(--sm)" }}>
            <thead>
              <tr style={{ borderBottom:"2px solid var(--gb)" }}>
                <th style={{ padding:"var(--s2) var(--s3)", textAlign:"left", color:"var(--t3)", fontSize:"var(--xs)", width:120 }}>Spec</th>
                {compareProducts.map(p => (
                  <th key={p.id} style={{ padding:"var(--s2) var(--s3)", textAlign:"center", color:"var(--t1)", fontSize:"var(--xs)" }}>
                    <div>{p.name}</div>
                    <button className="btn btn-ghost btn-sm" style={{ fontSize:10, color:"var(--err)", marginTop:2 }}
                      onClick={() => removeFromTray(p.id)}>Remove</button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SPECS.map(spec => {
                const best = bestVal(spec);
                return (
                  <tr key={spec} style={{ borderBottom:"1px solid var(--gb)" }}>
                    <td style={{ padding:"var(--s2) var(--s3)", color:"var(--t3)", fontSize:"var(--xs)", fontWeight:600 }}>
                      {SPEC_LABELS[spec]}
                    </td>
                    {compareProducts.map(p => {
                      const v = p[spec];
                      const isBest = best !== null && parseFloat(v) === best;
                      return (
                        <td key={p.id} style={{ padding:"var(--s2) var(--s3)", textAlign:"center",
                          background: isBest ? "rgba(34,197,94,.12)" : "transparent",
                          color: isBest ? "var(--ok)" : "var(--t1)", fontWeight: isBest ? 700 : 400,
                          fontSize:"var(--xs)" }}>
                          {spec === "price" ? `$${v}` : v}
                          {isBest && " ✓"}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {compareProducts.length < 2 && (
        <div style={{ textAlign:"center", padding:"var(--s6)", color:"var(--t3)", fontSize:"var(--sm)" }}>
          Add at least 2 products to compare
        </div>
      )}
    </div>
  );
}
