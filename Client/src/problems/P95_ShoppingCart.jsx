/**
 * PROBLEM 95 — Shopping Cart with Promo Codes
 * Asked at: Intuit, Google, Shopify
 */
import { useState, useMemo } from "react";

const PRODUCTS = [
  { id:1, name:"Wireless Headphones", price:149, emoji:"🎧", category:"Electronics" },
  { id:2, name:"Running Shoes",       price:89,  emoji:"👟", category:"Footwear"    },
  { id:3, name:"Coffee Maker",        price:79,  emoji:"☕", category:"Kitchen"     },
  { id:4, name:"Yoga Mat",            price:35,  emoji:"🧘", category:"Fitness"     },
  { id:5, name:"Backpack",            price:65,  emoji:"🎒", category:"Accessories" },
  { id:6, name:"Smart Watch",         price:199, emoji:"⌚", category:"Electronics" },
  { id:7, name:"Sunglasses",          price:55,  emoji:"🕶️", category:"Accessories" },
  { id:8, name:"Water Bottle",        price:25,  emoji:"🍶", category:"Fitness"     },
];

const PROMO_CODES = {
  "SAVE10":  { type:"percent", value:10, desc:"10% off" },
  "FLAT20":  { type:"flat",    value:20, desc:"$20 off"  },
  "HALF50":  { type:"percent", value:50, desc:"50% off" },
  "FREESHIP":{ type:"shipping",value:0,  desc:"Free shipping" },
};

const TAX_RATE = 0.18;
const SHIPPING = 9.99;

export default function ShoppingCart() {
  const [cart, setCart]         = useState({ 1:{...PRODUCTS[0],qty:1}, 6:{...PRODUCTS[5],qty:2} });
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError]     = useState("");
  const [ordered, setOrdered]   = useState(false);

  const addToCart = (p) => setCart(c => ({ ...c, [p.id]:{ ...p, qty:(c[p.id]?.qty||0)+1 } }));
  const updateQty = (id, qty) => {
    if (qty <= 0) { setCart(c => { const n={...c}; delete n[id]; return n; }); return; }
    setCart(c => ({ ...c, [id]:{ ...c[id], qty } }));
  };
  const removeItem = (id) => setCart(c => { const n={...c}; delete n[id]; return n; });

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) { setAppliedPromo({ code, ...PROMO_CODES[code] }); setPromoError(""); }
    else setPromoError("Invalid promo code. Try: SAVE10, FLAT20, HALF50, FREESHIP");
  };

  const cartItems = Object.values(cart);
  const subtotal  = cartItems.reduce((s,i)=>s+i.price*i.qty,0);

  const discount = useMemo(() => {
    if (!appliedPromo) return 0;
    if (appliedPromo.type==="percent") return Math.round(subtotal*appliedPromo.value/100*100)/100;
    if (appliedPromo.type==="flat")    return Math.min(appliedPromo.value, subtotal);
    return 0;
  }, [appliedPromo, subtotal]);

  const shippingCost = appliedPromo?.type==="shipping" ? 0 : SHIPPING;
  const taxable      = subtotal - discount;
  const tax          = Math.round(taxable * TAX_RATE * 100) / 100;
  const total        = taxable + tax + shippingCost;

  if (ordered) {
    return (
      <div className="card" style={{ textAlign:"center" }}>
        <div style={{ fontSize:64, marginBottom:"var(--s4)" }}>🎉</div>
        <h2 style={{ color:"var(--ok)", marginBottom:"var(--s3)" }}>Order Confirmed!</h2>
        <p style={{ color:"var(--t2)", marginBottom:"var(--s5)" }}>
          Your order of <strong style={{ color:"var(--ok)" }}>${total.toFixed(2)}</strong> has been placed successfully.
        </p>
        <button className="btn btn-primary" onClick={()=>{setOrdered(false);setCart({});setAppliedPromo(null);setPromoInput("");}}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="card">
      <h2 className="card-title">🛒 Shopping Cart with Promo Codes</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Intuit, Google, Shopify.</strong> Full cart with quantity editing, promo code application, and order summary.
      </p>

      <div style={{ display:"flex", gap:"var(--s5)", flexWrap:"wrap" }}>
        {/* Product catalogue */}
        <div style={{ flex:2, minWidth:280 }}>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Products</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:"var(--s3)", marginBottom:"var(--s5)" }}>
            {PRODUCTS.map(p=>(
              <div key={p.id} style={{ background:"var(--glass2)", border:"1px solid var(--gb)",
                borderRadius:"var(--r2)", padding:"var(--s3)", textAlign:"center" }}>
                <div style={{ fontSize:32, marginBottom:"var(--s2)" }}>{p.emoji}</div>
                <div style={{ fontSize:"var(--xs)", fontWeight:600, color:"var(--t1)", marginBottom:"var(--s1)" }}>{p.name}</div>
                <div style={{ fontWeight:800, color:"var(--ok)", marginBottom:"var(--s2)" }}>${p.price}</div>
                <button className="btn btn-primary btn-sm" style={{ width:"100%", fontSize:"var(--xs)" }}
                  onClick={()=>addToCart(p)}>
                  {cart[p.id] ? `In Cart (${cart[p.id].qty})` : "Add to Cart"}
                </button>
              </div>
            ))}
          </div>

          {/* Cart items */}
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Cart ({cartItems.length} items)</div>
          {cartItems.length === 0 ? (
            <div style={{ textAlign:"center", padding:"var(--s6)", color:"var(--t3)", fontSize:"var(--sm)",
              border:"2px dashed var(--gb)", borderRadius:"var(--r2)" }}>
              Your cart is empty. Add some products above!
            </div>
          ) : cartItems.map(item=>(
            <div key={item.id} style={{ display:"flex", gap:"var(--s3)", alignItems:"center",
              background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
              padding:"var(--s3)", marginBottom:"var(--s2)" }}>
              <span style={{ fontSize:28 }}>{item.emoji}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:600, color:"var(--t1)", fontSize:"var(--sm)" }}>{item.name}</div>
                <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>${item.price} each</div>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:"var(--s2)" }}>
                <button className="btn btn-ghost btn-sm" onClick={()=>updateQty(item.id,item.qty-1)}>−</button>
                <span style={{ fontWeight:700, minWidth:20, textAlign:"center" }}>{item.qty}</span>
                <button className="btn btn-primary btn-sm" onClick={()=>updateQty(item.id,item.qty+1)}>+</button>
              </div>
              <span style={{ fontWeight:800, color:"var(--ok)", minWidth:60, textAlign:"right" }}>
                ${item.price*item.qty}
              </span>
              <button className="btn btn-ghost btn-sm" style={{ color:"var(--err)" }}
                onClick={()=>removeItem(item.id)}>✕</button>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div style={{ flex:"0 0 260px", minWidth:240 }}>
          <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
            padding:"var(--s4)", position:"sticky", top:0 }}>
            <div className="label" style={{ marginBottom:"var(--s4)" }}>Order Summary</div>

            {/* Promo code */}
            <div style={{ marginBottom:"var(--s4)" }}>
              <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s2)" }}>
                <input className="input" style={{ flex:1, fontSize:"var(--xs)", padding:"6px 10px" }}
                  placeholder="Promo code" value={promoInput}
                  onChange={e=>setPromoInput(e.target.value)}
                  onKeyDown={e=>e.key==="Enter"&&applyPromo()} />
                <button className="btn btn-primary btn-sm" style={{ fontSize:"var(--xs)" }} onClick={applyPromo}>Apply</button>
              </div>
              {promoError && <div style={{ color:"var(--err)", fontSize:"var(--xs)" }}>{promoError}</div>}
              {appliedPromo && (
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
                  background:"rgba(34,197,94,.1)", border:"1px solid var(--ok)", borderRadius:"var(--r1)",
                  padding:"var(--s2) var(--s3)", fontSize:"var(--xs)" }}>
                  <span style={{ color:"var(--ok)", fontWeight:700 }}>✓ {appliedPromo.code} — {appliedPromo.desc}</span>
                  <button style={{ background:"none", border:"none", color:"var(--t3)", cursor:"pointer", fontSize:12 }}
                    onClick={()=>{setAppliedPromo(null);setPromoInput("");}}>✕</button>
                </div>
              )}
            </div>

            {/* Price breakdown */}
            {[["Subtotal",`$${subtotal.toFixed(2)}`,"var(--t2)"],
              ...(discount>0?[[`Discount (${appliedPromo?.desc})`,`-$${discount.toFixed(2)}`,"var(--ok)"]]:[]),
              [`Tax (${(TAX_RATE*100).toFixed(0)}%)`,`$${tax.toFixed(2)}`,"var(--t2)"],
              ["Shipping",shippingCost===0?"FREE":`$${shippingCost.toFixed(2)}`,shippingCost===0?"var(--ok)":"var(--t2)"]
            ].map(([l,v,c])=>(
              <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"var(--s2) 0",
                borderBottom:"1px solid var(--gb)", fontSize:"var(--sm)" }}>
                <span style={{ color:"var(--t3)" }}>{l}</span>
                <span style={{ color:c, fontWeight:500 }}>{v}</span>
              </div>
            ))}

            <div style={{ display:"flex", justifyContent:"space-between", padding:"var(--s3) 0",
              fontWeight:800, fontSize:"var(--lg)" }}>
              <span>Total</span>
              <span style={{ color:"var(--ok)" }}>${total.toFixed(2)}</span>
            </div>

            <button className="btn btn-primary" style={{ width:"100%", marginTop:"var(--s3)" }}
              onClick={()=>setOrdered(true)} disabled={cartItems.length===0}>
              Checkout →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
