/**
 * PROBLEM 68 — Wishlist & Saved Items
 * Asked at: Intuit, HP, E-Commerce companies
 */
import { useState, useMemo } from "react";

const CATALOGUE = [
  { id:1,  name:"Sony WH-1000XM5",    price:349, category:"Electronics", available:true  },
  { id:2,  name:"Nike Air Max 270",    price:150, category:"Footwear",    available:true  },
  { id:3,  name:"Kindle Paperwhite",   price:139, category:"Electronics", available:true  },
  { id:4,  name:"Levi's 501 Jeans",    price:89,  category:"Clothing",    available:false },
  { id:5,  name:"Instant Pot Duo",     price:99,  category:"Kitchen",     available:true  },
  { id:6,  name:"Yoga Mat Premium",    price:45,  category:"Fitness",     available:true  },
  { id:7,  name:"Apple AirPods Pro",   price:249, category:"Electronics", available:true  },
  { id:8,  name:"Dyson Airwrap",       price:599, category:"Beauty",      available:false },
  { id:9,  name:"The Alchemist (Book)",price:12,  category:"Books",       available:true  },
  { id:10, name:"Fitbit Charge 6",     price:159, category:"Fitness",     available:true  },
];

export default function WishlistSavedItems() {
  const [wishlist, setWishlist] = useState(new Set([1, 3, 7]));
  const [cart, setCart]         = useState([]);

  const toggleWishlist = (id) => {
    setWishlist(w => { const n = new Set(w); n.has(id) ? n.delete(id) : n.add(id); return n; });
  };

  const moveToCart = (id) => {
    const item = CATALOGUE.find(p => p.id === id);
    if (!item) return;
    setCart(c => [...c, item]);
    setWishlist(w => { const n = new Set(w); n.delete(id); return n; });
  };

  const removeFromWishlist = (id) => {
    setWishlist(w => { const n = new Set(w); n.delete(id); return n; });
  };

  const savedItems  = CATALOGUE.filter(p => wishlist.has(p.id));
  const cartTotal   = cart.reduce((s, i) => s + i.price, 0);

  return (
    <div className="card">
      <h2 className="card-title">❤️ Wishlist & Saved Items</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Intuit, HP.</strong> Product wishlist with heart-toggle, cart migration, and session persistence.
      </p>

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        {/* Catalogue */}
        <div style={{ flex:2, minWidth:300 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Product Catalogue</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))", gap:"var(--s3)" }}>
            {CATALOGUE.map(p => {
              const saved = wishlist.has(p.id);
              return (
                <div key={p.id} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
                  borderRadius:"var(--r2)", padding:"var(--s3)", position:"relative" }}>
                  <button onClick={() => toggleWishlist(p.id)}
                    style={{ position:"absolute", top:8, right:8, background:"none", border:"none",
                      cursor:"pointer", fontSize:18, lineHeight:1 }}>
                    {saved ? "❤️" : "🤍"}
                  </button>
                  <div style={{ fontWeight:600, color:"var(--t1)", fontSize:"var(--sm)", marginBottom:"var(--s1)", paddingRight:24 }}>
                    {p.name}
                  </div>
                  <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s2)" }}>{p.category}</div>
                  <div style={{ fontWeight:800, color:"var(--ok)", marginBottom:"var(--s2)" }}>${p.price}</div>
                  {!p.available && (
                    <span style={{ fontSize:"var(--xs)", color:"var(--err)", border:"1px solid var(--err)",
                      borderRadius:"var(--pill)", padding:"1px 6px" }}>Out of Stock</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ flex:"0 0 220px", minWidth:200, display:"flex", flexDirection:"column", gap:"var(--s4)" }}>
          {/* Wishlist */}
          <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)", padding:"var(--s4)" }}>
            <div className="label" style={{ marginBottom:"var(--s3)" }}>
              ❤️ Saved Items ({savedItems.length})
            </div>
            {savedItems.length === 0 ? (
              <div style={{ color:"var(--t3)", fontSize:"var(--xs)" }}>No saved items yet.</div>
            ) : savedItems.map(p => (
              <div key={p.id} style={{ padding:"var(--s2) 0", borderBottom:"1px solid var(--gb)" }}>
                <div style={{ fontSize:"var(--xs)", color:"var(--t1)", fontWeight:600, marginBottom:2 }}>{p.name}</div>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ fontSize:"var(--xs)", color:"var(--ok)", fontWeight:700 }}>${p.price}</span>
                  <span style={{ fontSize:"var(--xs)", color: p.available?"var(--ok)":"var(--err)" }}>
                    {p.available ? "In Stock" : "OOS"}
                  </span>
                </div>
                <div style={{ display:"flex", gap:"var(--s2)", marginTop:"var(--s2)" }}>
                  <button className="btn btn-primary btn-sm" style={{ flex:1, fontSize:"var(--xs)" }}
                    onClick={() => moveToCart(p.id)} disabled={!p.available}>
                    → Cart
                  </button>
                  <button className="btn btn-ghost btn-sm" style={{ fontSize:"var(--xs)", color:"var(--err)" }}
                    onClick={() => removeFromWishlist(p.id)}>✕</button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart */}
          <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)", padding:"var(--s4)" }}>
            <div className="label" style={{ marginBottom:"var(--s3)" }}>
              🛒 Cart
              {cart.length > 0 && (
                <span style={{ marginLeft:"var(--s2)", background:"var(--a)", color:"#fff",
                  borderRadius:"var(--pill)", fontSize:"var(--xs)", fontWeight:700, padding:"1px 7px" }}>
                  {cart.length}
                </span>
              )}
            </div>
            {cart.length === 0 ? (
              <div style={{ color:"var(--t3)", fontSize:"var(--xs)" }}>Cart is empty.</div>
            ) : (
              <>
                {cart.map((p, i) => (
                  <div key={i} style={{ display:"flex", justifyContent:"space-between",
                    fontSize:"var(--xs)", padding:"var(--s1) 0", borderBottom:"1px solid var(--gb)" }}>
                    <span style={{ color:"var(--t1)" }}>{p.name}</span>
                    <span style={{ color:"var(--ok)", fontWeight:700 }}>${p.price}</span>
                  </div>
                ))}
                <div style={{ display:"flex", justifyContent:"space-between", padding:"var(--s2) 0",
                  fontWeight:800, fontSize:"var(--sm)" }}>
                  <span>Total</span>
                  <span style={{ color:"var(--ok)" }}>${cartTotal}</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
