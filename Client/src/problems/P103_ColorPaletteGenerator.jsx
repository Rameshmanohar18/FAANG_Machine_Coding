/**
 * PROBLEM 103 — Color Palette Generator
 * Asked at: Google, Figma, Atlassian
 */
import { useState, useMemo } from "react";

const hexToRgb = (hex) => {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return { r, g, b };
};

const rgbToHex = (r,g,b) =>
  "#" + [r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("");

const hexToHsl = (hex) => {
  let { r,g,b } = hexToRgb(hex);
  r/=255; g/=255; b/=255;
  const max=Math.max(r,g,b), min=Math.min(r,g,b);
  let h,s,l=(max+min)/2;
  if(max===min){ h=s=0; }
  else {
    const d=max-min; s=l>0.5?d/(2-max-min):d/(max+min);
    switch(max){ case r:h=(g-b)/d+(g<b?6:0);break; case g:h=(b-r)/d+2;break; case b:h=(r-g)/d+4;break; }
    h/=6;
  }
  return { h:Math.round(h*360), s:Math.round(s*100), l:Math.round(l*100) };
};

const hslToHex = (h,s,l) => {
  s/=100; l/=100;
  const a=s*Math.min(l,1-l);
  const f=n=>{ const k=(n+h/30)%12; const c=l-a*Math.max(Math.min(k-3,9-k,1),-1); return Math.round(255*c).toString(16).padStart(2,"0"); };
  return `#${f(0)}${f(8)}${f(4)}`;
};

const contrastRatio = (hex1, hex2) => {
  const lum = (hex) => {
    const { r,g,b } = hexToRgb(hex);
    const [rs,gs,bs] = [r,g,b].map(v=>{ v/=255; return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4); });
    return 0.2126*rs+0.7152*gs+0.0722*bs;
  };
  const l1=lum(hex1), l2=lum(hex2);
  const lighter=Math.max(l1,l2), darker=Math.min(l1,l2);
  return ((lighter+0.05)/(darker+0.05)).toFixed(2);
};

const generateShades = (hex) => {
  const { h,s } = hexToHsl(hex);
  return [95,85,75,65,55,45,35,25,15].map(l=>hslToHex(h,s,l));
};

const generateHarmony = (hex, type) => {
  const { h,s,l } = hexToHsl(hex);
  if (type==="complementary") return [hex, hslToHex((h+180)%360,s,l)];
  if (type==="analogous")     return [hslToHex((h-30+360)%360,s,l), hex, hslToHex((h+30)%360,s,l)];
  if (type==="triadic")       return [hex, hslToHex((h+120)%360,s,l), hslToHex((h+240)%360,s,l)];
  return [hex];
};

export default function ColorPaletteGenerator() {
  const [baseColor, setBaseColor] = useState("#6366f1");
  const [fg, setFg]               = useState("#6366f1");
  const [bg, setBg]               = useState("#ffffff");
  const [harmony, setHarmony]     = useState("complementary");
  const [copied, setCopied]       = useState(null);
  const [savedPalettes, setSavedPalettes] = useState([]);
  const [paletteName, setPaletteName]     = useState("");

  const shades       = useMemo(()=>generateShades(baseColor),[baseColor]);
  const harmonyColors = useMemo(()=>generateHarmony(baseColor,harmony),[baseColor,harmony]);
  const contrast     = useMemo(()=>contrastRatio(fg,bg),[fg,bg]);
  const aaPass       = contrast >= 4.5;
  const aaaPass      = contrast >= 7;

  const copy = (hex) => {
    navigator.clipboard?.writeText(hex).catch(()=>{});
    setCopied(hex); setTimeout(()=>setCopied(null),1500);
  };

  const savePalette = () => {
    if (!paletteName.trim()) return;
    setSavedPalettes(ps=>[...ps,{ name:paletteName, colors:shades }]);
    setPaletteName("");
  };

  const exportCSS = () => {
    const vars = shades.map((c,i)=>`  --color-${i+1}00: ${c};`).join("\n");
    const css  = `:root {\n${vars}\n}`;
    navigator.clipboard?.writeText(css).catch(()=>{});
    setCopied("css");
    setTimeout(()=>setCopied(null),2000);
  };

  const Swatch = ({ hex, label }) => (
    <div onClick={()=>copy(hex)} title={hex}
      style={{ flex:1, minWidth:40, height:56, background:hex, borderRadius:"var(--r1)",
        cursor:"pointer", display:"flex", alignItems:"flex-end", justifyContent:"center",
        paddingBottom:4, transition:"transform .1s", position:"relative" }}
      onMouseEnter={e=>e.currentTarget.style.transform="scale(1.05)"}
      onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
      {copied===hex && (
        <span style={{ position:"absolute", top:-20, left:"50%", transform:"translateX(-50%)",
          background:"rgba(0,0,0,.8)", color:"#fff", fontSize:10, padding:"2px 6px",
          borderRadius:4, whiteSpace:"nowrap" }}>Copied!</span>
      )}
      <span style={{ fontSize:9, color:hexToHsl(hex).l>50?"#000":"#fff", fontFamily:"var(--mono)", opacity:.7 }}>
        {label||hex}
      </span>
    </div>
  );

  return (
    <div className="card">
      <h2 className="card-title">🎨 Color Palette Generator</h2>
      <p style={{ marginBottom:"var(--s4)" }}>
        <strong>Asked at Google, Figma, Atlassian.</strong> Generate accessible color palettes with contrast ratio checker and export.
      </p>

      {/* Base color */}
      <div style={{ display:"flex", gap:"var(--s4)", marginBottom:"var(--s5)", flexWrap:"wrap", alignItems:"center" }}>
        <div style={{ display:"flex", alignItems:"center", gap:"var(--s3)" }}>
          <input type="color" value={baseColor} onChange={e=>setBaseColor(e.target.value)}
            style={{ width:48, height:48, borderRadius:"var(--r2)", border:"none", cursor:"pointer", padding:2 }} />
          <div>
            <div style={{ fontWeight:700, color:"var(--t1)" }}>{baseColor.toUpperCase()}</div>
            <div style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>
              HSL({hexToHsl(baseColor).h}°, {hexToHsl(baseColor).s}%, {hexToHsl(baseColor).l}%)
            </div>
          </div>
        </div>
        <div style={{ display:"flex", gap:"var(--s2)" }}>
          {["complementary","analogous","triadic"].map(h=>(
            <button key={h} className={`btn btn-sm ${harmony===h?"btn-primary":"btn-ghost"}`}
              onClick={()=>setHarmony(h)} style={{ textTransform:"capitalize", fontSize:"var(--xs)" }}>{h}</button>
          ))}
        </div>
        <div style={{ display:"flex", gap:"var(--s2)", marginLeft:"auto" }}>
          <input className="input" style={{ width:140, fontSize:"var(--xs)" }} placeholder="Palette name"
            value={paletteName} onChange={e=>setPaletteName(e.target.value)} />
          <button className="btn btn-ghost btn-sm" onClick={savePalette}>Save</button>
          <button className="btn btn-ghost btn-sm" onClick={exportCSS}>
            {copied==="css"?"✓ Copied!":"Export CSS"}
          </button>
        </div>
      </div>

      {/* Shade ramp */}
      <div className="label" style={{ marginBottom:"var(--s2)" }}>9-Stop Shade Ramp</div>
      <div style={{ display:"flex", gap:"var(--s2)", marginBottom:"var(--s5)" }}>
        {shades.map((hex,i)=><Swatch key={i} hex={hex} label={`${(i+1)*100}`} />)}
      </div>

      {/* Harmony */}
      <div className="label" style={{ marginBottom:"var(--s2)" }}>
        {harmony.charAt(0).toUpperCase()+harmony.slice(1)} Palette
      </div>
      <div style={{ display:"flex", gap:"var(--s3)", marginBottom:"var(--s5)" }}>
        {harmonyColors.map((hex,i)=>(
          <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:"var(--s2)" }}>
            <Swatch hex={hex} />
            <span style={{ fontSize:"var(--xs)", color:"var(--t3)", fontFamily:"var(--mono)" }}>{hex}</span>
          </div>
        ))}
      </div>

      {/* Contrast checker */}
      <div style={{ background:"var(--glass2)", border:"1px solid var(--gb)", borderRadius:"var(--r2)",
        padding:"var(--s4)", marginBottom:"var(--s4)" }}>
        <div className="label" style={{ marginBottom:"var(--s3)" }}>Contrast Ratio Checker</div>
        <div style={{ display:"flex", gap:"var(--s4)", flexWrap:"wrap", alignItems:"center" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"var(--s2)" }}>
            <label style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Foreground</label>
            <input type="color" value={fg} onChange={e=>setFg(e.target.value)}
              style={{ width:36, height:36, borderRadius:"var(--r1)", border:"none", cursor:"pointer" }} />
            <span style={{ fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--t2)" }}>{fg}</span>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:"var(--s2)" }}>
            <label style={{ fontSize:"var(--xs)", color:"var(--t3)" }}>Background</label>
            <input type="color" value={bg} onChange={e=>setBg(e.target.value)}
              style={{ width:36, height:36, borderRadius:"var(--r1)", border:"none", cursor:"pointer" }} />
            <span style={{ fontFamily:"var(--mono)", fontSize:"var(--xs)", color:"var(--t2)" }}>{bg}</span>
          </div>
          <div style={{ display:"flex", gap:"var(--s3)", alignItems:"center" }}>
            <span style={{ fontSize:"var(--xl)", fontWeight:800, color:aaPass?"var(--ok)":"var(--err)" }}>
              {contrast}:1
            </span>
            <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
              <span style={{ fontSize:"var(--xs)", fontWeight:700, color:aaPass?"var(--ok)":"var(--err)" }}>
                {aaPass?"✓":"✗"} AA (4.5:1)
              </span>
              <span style={{ fontSize:"var(--xs)", fontWeight:700, color:aaaPass?"var(--ok)":"var(--err)" }}>
                {aaaPass?"✓":"✗"} AAA (7:1)
              </span>
            </div>
          </div>
          <div style={{ padding:"var(--s3) var(--s4)", borderRadius:"var(--r2)",
            background:bg, color:fg, fontWeight:700, fontSize:"var(--sm)" }}>
            Sample Text
          </div>
        </div>
      </div>

      {/* Saved palettes */}
      {savedPalettes.length > 0 && (
        <div>
          <div className="label" style={{ marginBottom:"var(--s3)" }}>Saved Palettes</div>
          {savedPalettes.map((p,i)=>(
            <div key={i} style={{ marginBottom:"var(--s3)" }}>
              <div style={{ fontSize:"var(--xs)", color:"var(--t3)", marginBottom:"var(--s2)" }}>{p.name}</div>
              <div style={{ display:"flex", gap:"var(--s1)" }}>
                {p.colors.map((hex,j)=><Swatch key={j} hex={hex} />)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
