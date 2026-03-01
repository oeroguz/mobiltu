"use client";
import { useState, useMemo } from "react";

const CATS = ["Koltuk Takımı","Yatak Odası","Yemek Odası","Mutfak","Ofis","Bahçe","Aksesuar"];
const ICONS = {"Koltuk Takımı":"🛋️","Yatak Odası":"🛏️","Yemek Odası":"🪑","Mutfak":"🍳","Ofis":"💼","Bahçe":"🌿","Aksesuar":"🖼️"};

const STORES = [
  { id:"s1", name:"Ahşap Sanat Mobilya", city:"İstanbul", phone:"0532 111 22 33" },
  { id:"s2", name:"Dekor Evi", city:"Ankara", phone:"0533 444 55 66" },
  { id:"s3", name:"Zen Yaşam", city:"İzmir", phone:"0535 222 33 44" },
];

const PRODUCTS = [
  { id:"p1", sid:"s1", name:"Ceviz Koltuk Takımı", cat:"Koltuk Takımı", price:45000, old:52000, desc:"Masif ceviz iskelet, kuştüyü minder, 3+3+1", material:"Masif Ceviz", color:"Krem, Kahve", img:"🛋️" },
  { id:"p2", sid:"s1", name:"Meşe Yemek Masası", cat:"Yemek Odası", price:28000, desc:"6 kişilik uzayabilen meşe masa", material:"Meşe", color:"Doğal, Ceviz", img:"🪑" },
  { id:"p3", sid:"s2", name:"Nordic Yatak Odası", cat:"Yatak Odası", price:62000, old:71000, desc:"İskandinav tarzı komple set", material:"MDF + Meşe Kaplama", color:"Beyaz, Meşe", img:"🛏️" },
  { id:"p4", sid:"s2", name:"Minimalist TV Ünitesi", cat:"Aksesuar", price:12000, desc:"Duvar montajlı, LED aydınlatmalı", material:"Lake MDF", color:"Beyaz, Antrasit", img:"📺" },
  { id:"p5", sid:"s3", name:"Bambu Bahçe Seti", cat:"Bahçe", price:22000, desc:"4 kişilik bahçe oturma grubu", material:"Bambu + Rattan", color:"Doğal, Koyu", img:"🌿" },
  { id:"p6", sid:"s3", name:"Doğal Taş Sehpa", cat:"Aksesuar", price:8500, desc:"Traverten mermer üst, meşe ayak", material:"Traverten + Meşe", color:"Krem", img:"🪨" },
  { id:"p7", sid:"s1", name:"Chester Koltuk", cat:"Koltuk Takımı", price:38000, desc:"Hakiki deri, kapitoneli chester", material:"Hakiki Deri", color:"Taba, Bordo", img:"🛋️" },
  { id:"p8", sid:"s2", name:"Ofis Masa Seti", cat:"Ofis", price:15000, desc:"L masa + çekmece + raf ünitesi", material:"Melamin", color:"Ceviz, Beyaz", img:"💼" },
];

const fmt = n => new Intl.NumberFormat("tr-TR").format(n) + " ₺";

function Logo({ size=28, light=false }) {
  const c = light ? "#fff" : "#2C1810";
  return (
    <div style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer" }}>
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
        <rect x="2" y="8" width="18" height="32" rx="3" fill="#C17F4E" opacity=".9"/>
        <rect x="14" y="14" width="18" height="26" rx="3" fill={light?"rgba(255,255,255,0.15)":"#fff"} stroke="#C17F4E" strokeWidth="2.5"/>
        <rect x="28" y="8" width="18" height="32" rx="3" fill="#C17F4E" opacity=".55"/>
        <circle cx="23" cy="40" r="3" fill="#C17F4E"/>
      </svg>
      <span style={{ fontFamily:"'Fraunces',serif", fontWeight:800, fontSize:size*.7, color:c, letterSpacing:"-.5px" }}>
        mobil<span style={{ color:"#C17F4E" }}>tu</span>
      </span>
    </div>
  );
}

export default function Mobiltu() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null); // { type:"user"|"store", name, email }
  const [modal, setModal] = useState(null); // "userLogin"|"storeLogin"|null
  const [form, setForm] = useState({ name:"", email:"", pw:"", storeName:"", phone:"", city:"İstanbul" });
  const [err, setErr] = useState("");
  const [favs, setFavs] = useState([]);
  const [catFilter, setCatFilter] = useState(null);
  const [search, setSearch] = useState("");
  const [detail, setDetail] = useState(null);
  const [storeView, setStoreView] = useState(null);
  // store panel
  const [products, setProducts] = useState(PRODUCTS);
  const [adding, setAdding] = useState(false);
  const [np, setNp] = useState({ name:"", cat:CATS[0], price:"", desc:"", material:"", color:"", img:"🛋️" });

  const filtered = useMemo(() => {
    let r = products;
    if (catFilter) r = r.filter(p => p.cat === catFilter);
    if (search) { const q = search.toLowerCase(); r = r.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)); }
    if (storeView) r = r.filter(p => p.sid === storeView);
    return r;
  }, [products, catFilter, search, storeView]);

  const toggleFav = id => { if (!user) { setModal("userLogin"); return; } setFavs(p => p.includes(id) ? p.filter(x=>x!==id) : [...p, id]); };
  const store = id => STORES.find(s => s.id === id);

  const login = (type) => {
    if (!form.email || !form.pw) { setErr("Email ve şifre gir"); return; }
    if (type === "user") setUser({ type:"user", name: form.name || "Kullanıcı", email: form.email });
    else setUser({ type:"store", name: form.storeName || "Mağazam", email: form.email });
    setModal(null); setErr(""); setForm({ name:"", email:"", pw:"", storeName:"", phone:"", city:"İstanbul" });
    if (type === "store") setPage("panel");
  };

  const addProduct = () => {
    if (!np.name || !np.price) return;
    setProducts(p => [...p, { ...np, id:"p"+Date.now(), sid:"s_me", price:Number(np.price) }]);
    setNp({ name:"", cat:CATS[0], price:"", desc:"", material:"", color:"", img:"🛋️" });
    setAdding(false);
  };

  const CSS = `
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;600;700;800;900&family=DM+Sans:wght@300;400;500;600;700&display=swap');
    *{box-sizing:border-box;margin:0;padding:0}
    body{background:#FAF6F1}
    input,textarea,select{font-family:'DM Sans',sans-serif}
    .card{background:#fff;border-radius:16px;border:1px solid #F0E8E0;overflow:hidden;cursor:pointer;transition:transform .25s,box-shadow .25s}
    .card:hover{transform:translateY(-4px);box-shadow:0 12px 32px rgba(44,24,16,.1)}
    .btn{padding:12px 28px;border-radius:10px;font-weight:600;font-family:'DM Sans',sans-serif;cursor:pointer;font-size:.9rem;transition:all .2s;border:none}
    .btn1{background:linear-gradient(135deg,#C17F4E,#A0623A);color:#fff;box-shadow:0 4px 16px rgba(193,127,78,.25)}
    .btn1:hover{box-shadow:0 6px 24px rgba(193,127,78,.35)}
    .btn2{background:transparent;color:#C17F4E;border:2px solid #C17F4E}
    .inp{width:100%;padding:12px 16px;border-radius:10px;border:2px solid #E8DDD4;font-size:.9rem;outline:none;background:#FDFBF9}
    .inp:focus{border-color:#C17F4E}
    @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
  `;

  // ═══ MODAL ═══
  const renderModal = () => {
    if (!modal) return null;
    const isStore = modal === "storeLogin";
    return (
      <div onClick={() => { setModal(null); setErr(""); }} style={{ position:"fixed", inset:0, background:"rgba(44,24,16,.5)", backdropFilter:"blur(8px)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", padding:20, animation:"fadeIn .2s" }}>
        <div onClick={e => e.stopPropagation()} style={{ background:"#fff", borderRadius:24, padding:"32px 28px", maxWidth:420, width:"100%" }}>
          <div style={{ textAlign:"center", marginBottom:20 }}>
            <Logo size={30} />
            <h2 style={{ fontFamily:"'Fraunces',serif", fontSize:"1.4rem", fontWeight:800, color:"#2C1810", marginTop:12 }}>{isStore ? "Mağaza Girişi" : "Giriş Yap / Kayıt Ol"}</h2>
          </div>
          {!isStore && <><label style={{ fontSize:".78rem", fontWeight:600, color:"#6B5B50", display:"block", marginBottom:4 }}>Ad Soyad</label><input className="inp" placeholder="Adınız" value={form.name} onChange={e => setForm(p=>({...p,name:e.target.value}))} /><div style={{height:10}}/></>}
          {isStore && <><label style={{ fontSize:".78rem", fontWeight:600, color:"#6B5B50", display:"block", marginBottom:4 }}>Mağaza Adı</label><input className="inp" placeholder="Mobilya Diyarı" value={form.storeName} onChange={e => setForm(p=>({...p,storeName:e.target.value}))} /><div style={{height:10}}/><label style={{ fontSize:".78rem", fontWeight:600, color:"#6B5B50", display:"block", marginBottom:4 }}>Telefon</label><input className="inp" placeholder="0532 000 00 00" value={form.phone} onChange={e => setForm(p=>({...p,phone:e.target.value}))} /><div style={{height:10}}/></>}
          <label style={{ fontSize:".78rem", fontWeight:600, color:"#6B5B50", display:"block", marginBottom:4 }}>Email</label>
          <input className="inp" placeholder="ornek@email.com" value={form.email} onChange={e => setForm(p=>({...p,email:e.target.value}))} /><div style={{height:10}}/>
          <label style={{ fontSize:".78rem", fontWeight:600, color:"#6B5B50", display:"block", marginBottom:4 }}>Şifre</label>
          <input className="inp" type="password" placeholder="••••••" value={form.pw} onChange={e => setForm(p=>({...p,pw:e.target.value}))} onKeyDown={e => e.key==="Enter" && login(isStore?"store":"user")} />
          {err && <p style={{ color:"#D94F4F", fontSize:".8rem", marginTop:8, textAlign:"center" }}>{err}</p>}
          <button className="btn btn1" onClick={() => login(isStore?"store":"user")} style={{ width:"100%", marginTop:16 }}>Giriş Yap</button>
          <p style={{ textAlign:"center", marginTop:14, fontSize:".8rem", color:"#9B8B80" }}>
            {isStore ? <span onClick={() => setModal("userLogin")} style={{ color:"#C17F4E", cursor:"pointer", fontWeight:600 }}>Kullanıcı girişi →</span> : <span onClick={() => setModal("storeLogin")} style={{ color:"#C17F4E", cursor:"pointer", fontWeight:600 }}>Mağaza girişi →</span>}
          </p>
        </div>
      </div>
    );
  };

  // ═══ NAV ═══
  const Nav = () => (
    <nav style={{ background:"rgba(255,255,255,.95)", backdropFilter:"blur(12px)", borderBottom:"1px solid #F0E8E0", position:"sticky", top:0, zIndex:100, padding:"0 20px" }}>
      <div style={{ maxWidth:1100, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", height:58, gap:12, flexWrap:"wrap" }}>
        <div onClick={() => { setPage("home"); setCatFilter(null); setSearch(""); setDetail(null); setStoreView(null); }}><Logo size={26} /></div>
        <input value={search} onChange={e => { setSearch(e.target.value); setPage("list"); setDetail(null); }} placeholder="Mobilya ara..." style={{ padding:"8px 14px 8px 32px", borderRadius:10, border:"2px solid #F0E8E0", fontSize:".85rem", width:180, outline:"none", background:"#FDFBF9", fontFamily:"'DM Sans',sans-serif" }} />
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          {user && <button onClick={() => setPage("favs")} style={{ background:"none", border:"none", cursor:"pointer", fontSize:"1.1rem" }}>❤️ <span style={{ fontSize:".75rem", color:"#C17F4E", fontWeight:700 }}>{favs.length}</span></button>}
          {user ? (
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ fontSize:".82rem", color:"#6B5B50", fontWeight:500 }}>{user.name}</span>
              {user.type==="store" && <button className="btn btn2" onClick={() => { setPage("panel"); setDetail(null); }} style={{ padding:"6px 14px", fontSize:".78rem" }}>Panel</button>}
              <button onClick={() => { setUser(null); setPage("home"); }} style={{ background:"none", border:"none", color:"#9B8B80", cursor:"pointer", fontSize:".78rem" }}>Çıkış</button>
            </div>
          ) : (
            <div style={{ display:"flex", gap:6 }}>
              <button className="btn btn2" onClick={() => setModal("userLogin")} style={{ padding:"7px 16px", fontSize:".82rem" }}>Giriş</button>
              <button className="btn btn1" onClick={() => setModal("storeLogin")} style={{ padding:"7px 16px", fontSize:".82rem" }}>Mağaza Aç</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );

  // ═══ PRODUCT CARD ═══
  const Card = ({ p }) => {
    const s = store(p.sid);
    return (
      <div className="card" onClick={() => { setDetail(p); setPage("detail"); }}>
        <div style={{ height:160, background:"linear-gradient(135deg,#F5EDE5,#EDE3D8)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"3.5rem", position:"relative" }}>
          {p.img}
          {p.old && <span style={{ position:"absolute", top:8, left:8, background:"#D94F4F", color:"#fff", fontSize:".65rem", fontWeight:700, padding:"3px 8px", borderRadius:6 }}>%{Math.round((1-p.price/p.old)*100)}</span>}
          <button onClick={e => { e.stopPropagation(); toggleFav(p.id); }} style={{ position:"absolute", top:8, right:8, width:32, height:32, borderRadius:"50%", border:"none", background:"rgba(255,255,255,.9)", cursor:"pointer", fontSize:"1rem", display:"flex", alignItems:"center", justifyContent:"center" }}>
            {favs.includes(p.id) ? "❤️" : "🤍"}
          </button>
        </div>
        <div style={{ padding:"12px 14px" }}>
          <p style={{ fontSize:".7rem", color:"#9B8B80", marginBottom:3 }}>{s?.name} • {s?.city}</p>
          <h3 style={{ fontFamily:"'Fraunces',serif", fontSize:".92rem", fontWeight:700, color:"#2C1810", marginBottom:6, lineHeight:1.3 }}>{p.name}</h3>
          <div style={{ display:"flex", alignItems:"baseline", gap:6 }}>
            <span style={{ fontFamily:"'Fraunces',serif", fontSize:"1.05rem", fontWeight:800, color:"#C17F4E" }}>{fmt(p.price)}</span>
            {p.old && <span style={{ fontSize:".75rem", color:"#9B8B80", textDecoration:"line-through" }}>{fmt(p.old)}</span>}
          </div>
        </div>
      </div>
    );
  };

  // ═══ PAGES ═══
  const Home = () => (
    <div style={{ animation:"fadeUp .5s" }}>
      <div style={{ background:"linear-gradient(160deg,#2C1810,#4A2E1E)", padding:"clamp(40px,7vw,72px) 20px", textAlign:"center" }}>
        <Logo size={42} light />
        <h1 style={{ fontFamily:"'Fraunces',serif", fontSize:"clamp(1.8rem,4.5vw,2.8rem)", fontWeight:900, color:"#fff", marginTop:20, lineHeight:1.2 }}>Mobilyanın <span style={{ color:"#E8C9A8" }}>Kısa Yolu</span></h1>
        <p style={{ color:"rgba(255,255,255,.6)", fontSize:"1rem", marginTop:12 }}>Zincir değil, usta işi. Sana en yakın mobilya mağazalarını keşfet.</p>
        <div style={{ display:"flex", gap:10, justifyContent:"center", marginTop:28 }}>
          <button className="btn btn1" onClick={() => setPage("list")} style={{ fontSize:".95rem", padding:"14px 32px" }}>Mağazaları Keşfet</button>
          <button className="btn btn2" onClick={() => setModal("storeLogin")} style={{ borderColor:"rgba(255,255,255,.3)", color:"#E8C9A8", padding:"12px 28px" }}>Mağazanı Aç →</button>
        </div>
        <div style={{ display:"flex", gap:28, justifyContent:"center", marginTop:36 }}>
          {[["120+","Mağaza"],["2.400+","Ürün"],["45+","Şehir"]].map(([n,l],i) => <div key={i}><p style={{ fontFamily:"'Fraunces',serif", fontSize:"1.3rem", fontWeight:800, color:"#E8C9A8" }}>{n}</p><p style={{ color:"rgba(255,255,255,.35)", fontSize:".75rem" }}>{l}</p></div>)}
        </div>
      </div>
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"36px 20px 0" }}>
        <h2 style={{ fontFamily:"'Fraunces',serif", fontSize:"1.3rem", fontWeight:800, color:"#2C1810", marginBottom:14 }}>Kategoriler</h2>
        <div style={{ display:"flex", gap:8, overflowX:"auto", paddingBottom:8 }}>
          {CATS.map(c => (
            <button key={c} onClick={() => { setCatFilter(c); setPage("list"); }} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6, padding:"14px 20px", borderRadius:14, border:"2px solid #F0E8E0", background:"#fff", cursor:"pointer", flexShrink:0, fontFamily:"'DM Sans',sans-serif", minWidth:100, transition:"border .2s" }}>
              <span style={{ fontSize:"1.5rem" }}>{ICONS[c]||"📦"}</span>
              <span style={{ fontSize:".75rem", fontWeight:600, color:"#2C1810" }}>{c}</span>
            </button>
          ))}
        </div>
      </div>
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"32px 20px 48px" }}>
        <h2 style={{ fontFamily:"'Fraunces',serif", fontSize:"1.3rem", fontWeight:800, color:"#2C1810", marginBottom:14 }}>Öne Çıkanlar</h2>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:16 }}>
          {products.slice(0,6).map(p => <Card key={p.id} p={p} />)}
        </div>
      </div>
      <footer style={{ background:"#2C1810", padding:"32px 20px", textAlign:"center" }}>
        <Logo size={24} light />
        <p style={{ color:"rgba(255,255,255,.25)", fontSize:".75rem", marginTop:12 }}>© 2026 Mobiltu. Mobilyanın kısa yolu.</p>
      </footer>
    </div>
  );

  const List = () => (
    <div style={{ maxWidth:1100, margin:"0 auto", padding:"28px 20px", animation:"fadeUp .4s" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20, flexWrap:"wrap", gap:10 }}>
        <div>
          <h1 style={{ fontFamily:"'Fraunces',serif", fontSize:"1.4rem", fontWeight:800, color:"#2C1810" }}>{catFilter || (storeView ? store(storeView)?.name : "Tüm Ürünler")}</h1>
          <p style={{ color:"#9B8B80", fontSize:".85rem" }}>{filtered.length} ürün</p>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          {catFilter && <button className="btn btn2" onClick={() => setCatFilter(null)} style={{ padding:"6px 14px", fontSize:".78rem" }}>✕ Filtre</button>}
          {storeView && <button className="btn btn2" onClick={() => setStoreView(null)} style={{ padding:"6px 14px", fontSize:".78rem" }}>✕ Mağaza</button>}
        </div>
      </div>
      <div style={{ display:"flex", gap:8, overflowX:"auto", marginBottom:16, paddingBottom:4 }}>
        <button onClick={() => setCatFilter(null)} style={{ padding:"6px 14px", borderRadius:8, border:!catFilter?"2px solid #C17F4E":"2px solid #E8DDD4", background:!catFilter?"#FDF3EA":"#fff", color:!catFilter?"#C17F4E":"#6B5B50", fontSize:".8rem", fontWeight:600, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", whiteSpace:"nowrap" }}>Tümü</button>
        {CATS.map(c => <button key={c} onClick={() => setCatFilter(c)} style={{ padding:"6px 14px", borderRadius:8, border:catFilter===c?"2px solid #C17F4E":"2px solid #E8DDD4", background:catFilter===c?"#FDF3EA":"#fff", color:catFilter===c?"#C17F4E":"#6B5B50", fontSize:".8rem", fontWeight:600, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", whiteSpace:"nowrap" }}>{c}</button>)}
      </div>
      {filtered.length === 0 ? <p style={{ textAlign:"center", padding:40, color:"#9B8B80" }}>Sonuç bulunamadı 🔍</p> : (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:16 }}>
          {filtered.map(p => <Card key={p.id} p={p} />)}
        </div>
      )}
    </div>
  );

  const Detail = () => {
    if (!detail) return null;
    const s = store(detail.sid);
    return (
      <div style={{ maxWidth:800, margin:"0 auto", padding:"28px 20px", animation:"fadeUp .4s" }}>
        <button onClick={() => { setDetail(null); setPage("list"); }} style={{ background:"none", border:"none", color:"#C17F4E", cursor:"pointer", fontSize:".9rem", fontWeight:600, marginBottom:16 }}>← Geri</button>
        <div style={{ background:"#fff", borderRadius:20, border:"1px solid #F0E8E0", overflow:"hidden" }}>
          <div style={{ height:260, background:"linear-gradient(135deg,#F5EDE5,#EDE3D8)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"5rem" }}>{detail.img}</div>
          <div style={{ padding:"24px 28px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
              <div>
                <p style={{ fontSize:".8rem", color:"#9B8B80", marginBottom:4 }}>{detail.cat}</p>
                <h1 style={{ fontFamily:"'Fraunces',serif", fontSize:"1.6rem", fontWeight:800, color:"#2C1810" }}>{detail.name}</h1>
              </div>
              <button onClick={() => toggleFav(detail.id)} style={{ background:"none", border:"none", fontSize:"1.5rem", cursor:"pointer" }}>{favs.includes(detail.id)?"❤️":"🤍"}</button>
            </div>
            <div style={{ display:"flex", alignItems:"baseline", gap:10, marginTop:8 }}>
              <span style={{ fontFamily:"'Fraunces',serif", fontSize:"1.5rem", fontWeight:800, color:"#C17F4E" }}>{fmt(detail.price)}</span>
              {detail.old && <span style={{ fontSize:".9rem", color:"#9B8B80", textDecoration:"line-through" }}>{fmt(detail.old)}</span>}
            </div>
            <p style={{ color:"#6B5B50", marginTop:14, lineHeight:1.6 }}>{detail.desc}</p>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginTop:20, background:"#FAF6F1", borderRadius:12, padding:16 }}>
              <div><p style={{ fontSize:".7rem", color:"#9B8B80" }}>Malzeme</p><p style={{ fontSize:".85rem", fontWeight:600, color:"#2C1810" }}>{detail.material||"-"}</p></div>
              <div><p style={{ fontSize:".7rem", color:"#9B8B80" }}>Renkler</p><p style={{ fontSize:".85rem", fontWeight:600, color:"#2C1810" }}>{detail.color||"-"}</p></div>
            </div>
            {s && (
              <div style={{ marginTop:20, padding:16, background:"#FAF6F1", borderRadius:12, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <p style={{ fontWeight:700, color:"#2C1810", fontSize:".9rem" }}>{s.name}</p>
                  <p style={{ color:"#9B8B80", fontSize:".8rem" }}>{s.city} • {s.phone}</p>
                </div>
                <div style={{ display:"flex", gap:8 }}>
                  <button className="btn btn1" style={{ padding:"10px 20px", fontSize:".85rem" }}>📱 Ara</button>
                  <button className="btn btn2" onClick={() => { setStoreView(s.id); setPage("list"); setDetail(null); }} style={{ padding:"10px 16px", fontSize:".85rem" }}>Mağazayı Gör</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const Favs = () => {
    const items = products.filter(p => favs.includes(p.id));
    return (
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"28px 20px", animation:"fadeUp .4s" }}>
        <h1 style={{ fontFamily:"'Fraunces',serif", fontSize:"1.4rem", fontWeight:800, color:"#2C1810", marginBottom:16 }}>❤️ Favorilerim ({items.length})</h1>
        {items.length === 0 ? <p style={{ color:"#9B8B80", textAlign:"center", padding:40 }}>Henüz favori eklemediniz</p> : (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))", gap:16 }}>
            {items.map(p => <Card key={p.id} p={p} />)}
          </div>
        )}
      </div>
    );
  };

  const Panel = () => {
    const myProducts = products.filter(p => p.sid === (STORES[0]?.id || "s_me"));
    return (
      <div style={{ maxWidth:900, margin:"0 auto", padding:"28px 20px", animation:"fadeUp .4s" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
          <h1 style={{ fontFamily:"'Fraunces',serif", fontSize:"1.4rem", fontWeight:800, color:"#2C1810" }}>🏪 Mağaza Paneli</h1>
          <button className="btn btn1" onClick={() => setAdding(!adding)} style={{ padding:"10px 20px", fontSize:".85rem" }}>{adding ? "İptal" : "+ Ürün Ekle"}</button>
        </div>
        {adding && (
          <div style={{ background:"#fff", borderRadius:16, border:"1px solid #F0E8E0", padding:24, marginBottom:20 }}>
            <h3 style={{ fontFamily:"'Fraunces',serif", fontSize:"1.1rem", fontWeight:700, color:"#2C1810", marginBottom:14 }}>Yeni Ürün</h3>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              <div><label style={{ fontSize:".75rem", fontWeight:600, color:"#6B5B50", display:"block", marginBottom:3 }}>Ürün Adı</label><input className="inp" value={np.name} onChange={e=>setNp(p=>({...p,name:e.target.value}))} /></div>
              <div><label style={{ fontSize:".75rem", fontWeight:600, color:"#6B5B50", display:"block", marginBottom:3 }}>Kategori</label><select className="inp" value={np.cat} onChange={e=>setNp(p=>({...p,cat:e.target.value}))}>{CATS.map(c=><option key={c}>{c}</option>)}</select></div>
              <div><label style={{ fontSize:".75rem", fontWeight:600, color:"#6B5B50", display:"block", marginBottom:3 }}>Fiyat (₺)</label><input className="inp" type="number" value={np.price} onChange={e=>setNp(p=>({...p,price:e.target.value}))} /></div>
              <div><label style={{ fontSize:".75rem", fontWeight:600, color:"#6B5B50", display:"block", marginBottom:3 }}>Malzeme</label><input className="inp" value={np.material} onChange={e=>setNp(p=>({...p,material:e.target.value}))} /></div>
              <div><label style={{ fontSize:".75rem", fontWeight:600, color:"#6B5B50", display:"block", marginBottom:3 }}>Renkler</label><input className="inp" placeholder="Krem, Kahve" value={np.color} onChange={e=>setNp(p=>({...p,color:e.target.value}))} /></div>
              <div><label style={{ fontSize:".75rem", fontWeight:600, color:"#6B5B50", display:"block", marginBottom:3 }}>Emoji İkon</label><input className="inp" value={np.img} onChange={e=>setNp(p=>({...p,img:e.target.value}))} /></div>
            </div>
            <div style={{ marginTop:12 }}><label style={{ fontSize:".75rem", fontWeight:600, color:"#6B5B50", display:"block", marginBottom:3 }}>Açıklama</label><textarea className="inp" rows={2} value={np.desc} onChange={e=>setNp(p=>({...p,desc:e.target.value}))} /></div>
            <button className="btn btn1" onClick={addProduct} style={{ marginTop:14 }}>Ürünü Kaydet</button>
          </div>
        )}
        <div style={{ display:"grid", gap:10 }}>
          {myProducts.map(p => (
            <div key={p.id} style={{ background:"#fff", borderRadius:12, border:"1px solid #F0E8E0", padding:"14px 18px", display:"flex", alignItems:"center", gap:14 }}>
              <span style={{ fontSize:"2rem" }}>{p.img}</span>
              <div style={{ flex:1 }}>
                <p style={{ fontWeight:700, color:"#2C1810", fontSize:".9rem" }}>{p.name}</p>
                <p style={{ color:"#9B8B80", fontSize:".8rem" }}>{p.cat} • {fmt(p.price)}</p>
              </div>
              <button onClick={() => setProducts(prev => prev.filter(x => x.id !== p.id))} style={{ background:"none", border:"none", color:"#D94F4F", cursor:"pointer", fontSize:".8rem", fontWeight:600 }}>Sil</button>
            </div>
          ))}
          {myProducts.length === 0 && <p style={{ textAlign:"center", padding:32, color:"#9B8B80" }}>Henüz ürün eklemediniz. Yukarıdan ekleyin!</p>}
        </div>
      </div>
    );
  };

  return (
    <div style={{ minHeight:"100vh", background:"#FAF6F1", fontFamily:"'DM Sans',sans-serif" }}>
      <style>{CSS}</style>
      {renderModal()}
      <Nav />
      {page === "home" && <Home />}
      {page === "list" && <List />}
      {page === "detail" && <Detail />}
      {page === "favs" && <Favs />}
      {page === "panel" && <Panel />}
    </div>
  );
}
