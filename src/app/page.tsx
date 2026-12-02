"use client";
import { useState } from "react";

export default function Home() {
  const [cart, setCart] = useState(0);
  const [total, setTotal] = useState(0);
  const [selected, setSelected] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("الكل");
  const [typeFilter, setTypeFilter] = useState("الكل");
  const [sizeFilter, setSizeFilter] = useState("الكل");
  const [mode, setMode] = useState("اشتري");
  const [showAdd, setShowAdd] = useState(false);
  const [showSell, setShowSell] = useState(false);
  const whatsapp = "966550110625";

  // نموذج إضافة
  const [form, setForm] = useState({ name: "", price: "", city: "الرياض", color: "وضح", type: "ناقة", age: "4 سنوات", size: "كبير", father: "", phone: "" });

  const allProducts = [
    { name: "ناقة وضح ملكية", price: 120000, old: 145000, img: "🐪", desc: "سلالة ملكية - منتجة", city: "الرياض", tag: "الأكثر مبيعاً 🔥", rate: "⭐⭐⭐⭐⭐ 4.9", age: "4 سنوات", type: "ناقة", color: "وضح", size: "كبير", status: "منتجة", father: "فحل الشيخ - بطل مزاين" },
    { name: "بعير مجهم - فحل نادر", price: 250000, old: 290000, img: "🐫", desc: "دم نقي - بطل مزاين", city: "دبي", tag: "نادر 👑", rate: "⭐⭐⭐⭐⭐ 5.0", age: "6 سنوات", type: "فحل", color: "مجهم", size: "كبير", status: "فحل", father: "دم نقي" },
    { name: "حوار شقح أصيل", price: 85000, old: 100000, img: "🐪", desc: "ولد بطل - عمره سنتين", city: "الدوحة", tag: "عرض اليوم 💎", rate: "⭐⭐⭐⭐ 4.8", age: "سنتين", type: "حوار", color: "شقح", size: "صغير", status: "حوار", father: "ولد بطل مزاين" },
    { name: "ناقة صفراء فاخرة", price: 150000, old: 175000, img: "🐫", desc: "امها بطلة مزاين", city: "الكويت", tag: "فاخر ✨", rate: "⭐⭐⭐⭐⭐ 4.9", age: "5 سنوات", type: "ناقة", color: "صفر", size: "كبير", status: "منتجة", father: "فحل نادر" },
    { name: "قعود وضح سبوق", price: 95000, old: 110000, img: "🐪", desc: "سرعة عالية - للسباق", city: "مسقط", tag: "سبوق 🏆", rate: "⭐⭐⭐⭐ 4.7", age: "3 سنوات", type: "قعود", color: "وضح", size: "متوسط", status: "قعود", father: "ولد بطل سباق" },
    { name: "ناقة حمراء - مزاين", price: 320000, old: 380000, img: "🐫", desc: "بطلة مزاين - نادرة", city: "المنامة", tag: "VIP 👑", rate: "⭐⭐⭐⭐⭐ 5.0", age: "4 سنوات", type: "ناقة", color: "حمر", size: "كبير", status: "بطلة مزاين", father: "سلالة أبطال" },
    { name: "بكرة شعل صغيرة", price: 45000, old: 55000, img: "🐪", desc: "عمرها سنة - بنت بطل", city: "الرياض", tag: "صغيرة 💛", rate: "⭐⭐⭐⭐ 4.6", age: "سنة", type: "بكرة", color: "شعل", size: "صغير", status: "بكرة", father: "فحل شعل" },
    { name: "مفروود مجهم", price: 35000, old: 42000, img: "🐪", desc: "مفروود - عمره 8 شهور", city: "جدة", tag: "مفروود 🍼", rate: "⭐⭐⭐⭐ 4.5", age: "8 شهور", type: "مفروود", color: "مجهم", size: "صغير", status: "مفروود", father: "فحل مجهم" },
    { name: "لقحة وضح - حامل", price: 180000, old: 210000, img: "🐫", desc: "لقحة مضمونة - حامل", city: "المدينة", tag: "لقحة 🤰", rate: "⭐⭐⭐⭐⭐ 4.9", age: "5 سنوات", type: "لقحة", color: "وضح", size: "كبير", status: "لقحة", father: "فحل ملكي" },
    { name: "قعود شقح - سباق", price: 70000, old: 85000, img: "🐪", desc: "قعود سبوق - جاهز للسباق", city: "تبوك", tag: "سباق 🏁", rate: "⭐⭐⭐⭐ 4.7", age: "سنتين", type: "قعود", color: "شقح", size: "متوسط", status: "قعود", father: "بطل سباق" },
    { name: "ناقة صفراء - منتجة", price: 135000, old: 160000, img: "🐫", desc: "منتجة - ولدها معها", city: "حائل", tag: "منتجة 🐪", rate: "⭐⭐⭐⭐⭐ 4.8", age: "6 سنوات", type: "ناقة", color: "صفر", size: "كبير", status: "منتجة", father: "فحل صفر" },
    { name: "بعير حمر - فحل", price: 280000, old: 320000, img: "🐫", desc: "فحل حمر نادر - إنتاج قوي", city: "القصيم", tag: "فحل 🔥", rate: "⭐⭐⭐⭐⭐ 5.0", age: "7 سنوات", type: "فحل", color: "حمر", size: "كبير", status: "فحل", father: "سلالة نادرة" },
  ];

  const [userProducts, setUserProducts] = useState<any[]>([]);
  const products = [...allProducts, ...userProducts];

  const filtered = products.filter(p =>
    (cat === "الكل" || p.color === cat) &&
    (typeFilter === "الكل" || p.type === typeFilter) &&
    (sizeFilter === "الكل" || p.size === sizeFilter) &&
    p.name.includes(search)
  );

  const add = (p: any) => { setCart(cart + 1); setTotal(total + p.price); alert("تمت الإضافة 👑 " + p.name + "\nالعمولة 1% = " + (p.price * 0.01).toLocaleString() + " ر.س بذمته"); };

  const colors = [
    { name: "وضح", emoji: "🤍", bg: "#FFF8E1", count: products.filter(p => p.color === "وضح").length },
    { name: "مجهم", emoji: "🖤", bg: "#2C2C2C", count: products.filter(p => p.color === "مجهم").length },
    { name: "شقح", emoji: "🤎", bg: "#8D6E63", count: products.filter(p => p.color === "شقح").length },
    { name: "صفر", emoji: "💛", bg: "#FFD54F", count: products.filter(p => p.color === "صفر").length },
    { name: "حمر", emoji: "❤️", bg: "#B71C1C", count: products.filter(p => p.color === "حمر").length },
    { name: "شعل", emoji: "🧡", bg: "#FF7043", count: products.filter(p => p.color === "شعل").length },
  ];

  const types = ["الكل", "ناقة", "بعير", "فحل", "حوار", "قعود", "بكرة", "لقحة", "مفروود"];

  const submitAdd = () => {
    if (!form.name || !form.price) { alert("عبي الاسم والسعر"); return; }
    const price = Number(form.price);
    const newP = { name: form.name, price, old: price * 1.15, img: form.size === "صغير" ? "🐪" : "🐫", desc: `من ${form.city} - ${form.type} ${form.color}`, city: form.city, tag: "إعلانك 🆕", rate: "⭐⭐⭐⭐⭐ جديد", age: form.age, type: form.type, color: form.color, size: form.size, status: form.type, father: form.father || "غير مذكور" };
    setUserProducts([...userProducts, newP]);
    setShowAdd(false);
    alert(`تم نشر إبلك 👑\nالسعر: ${price.toLocaleString()} ر.س\nالعمولة 1% = ${(price * 0.01).toLocaleString()} ر.س بذمتك`);
  };

  return (
    <div dir="rtl" style={{ fontFamily: "Arial", background: "#0F0F0F", color: "white", minHeight: "100vh" }}>
      {/* هيدر */}
      <header style={{ background: "#0F0F0F", padding: "15px 20px", borderBottom: "2px solid #C9A227", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <h1 style={{ margin: 0, cursor: "pointer" }} onClick={() => { setCat("الكل"); setTypeFilter("الكل"); }}>👑 <span style={{ color: "#C9A227" }}>عطايا</span></h1>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍 ابحث..." style={{ padding: "10px 15px", borderRadius: "25px", border: "1px solid #C9A227", background: "#1A1A1A", color: "white", width: "220px", outline: "none" }} />
          <span style={{ background: "#C9A227", color: "black", padding: "10px 18px", borderRadius: "25px", fontWeight: "bold" }}>🛒 {cart} | {total.toLocaleString()} ر.س</span>
        </div>
      </header>

      {/* واجهة */}
      <div style={{ background: "linear-gradient(135deg,#3E2A1A,#0F0F0F)", padding: "40px 20px", textAlign: "center" }}>
        <div style={{ fontSize: "70px" }}>🐪</div>
        <h2 style={{ fontSize: "36px", margin: "10px 0" }}>إبلك من <span style={{ color: "#C9A227" }}>أطيب السلالات</span><br />اشتري - بيع - اعرض إبلك</h2>
        <p style={{ color: "#ccc" }}>العمولة 1% فقط - بذمته 🤝</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginTop: "20px", flexWrap: "wrap" }}>
          <button onClick={() => setMode("اشتري")} style={{ background: mode === "اشتري" ? "#C9A227" : "#1A1A1A", color: mode === "اشتري" ? "black" : "white", border: "1px solid #C9A227", padding: "14px 30px", borderRadius: "25px", fontWeight: "bold", cursor: "pointer", fontSize: "16px" }}>🛒 ابي اشتري</button>
          <button onClick={() => { setMode("ابيع"); setShowSell(true); }} style={{ background: mode === "ابيع" ? "#25D366" : "#1A1A1A", color: "white", border: "1px solid #25D366", padding: "14px 30px", borderRadius: "25px", fontWeight: "bold", cursor: "pointer", fontSize: "16px" }}>💰 ابي ابيع</button>
          <button onClick={() => setShowAdd(true)} style={{ background: "#C9A227", color: "black", border: "none", padding: "14px 30px", borderRadius: "25px", fontWeight: "bold", cursor: "pointer", fontSize: "16px" }}>➕ أضف إبلك</button>
        </div>
      </div>

      {/* اقسام بلون الابل - كل مربع يضغط */}
      <div style={{ maxWidth: "1200px", margin: "20px auto", padding: "0 15px" }}>
        <h3 style={{ textAlign: "center" }}>اختر لون الإبل 👇 اضغط على أي لون</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(150px,1fr))", gap: "15px", marginTop: "15px" }}>
          {colors.map(c => (
            <div key={c.name} onClick={() => { setCat(c.name); setMode("اشتري"); window.scrollTo({ top: 600, behavior: "smooth" }); }} style={{ background: c.bg, color: c.name === "مجهم" || c.name === "حمر" || c.name === "شقح" ? "white" : "black", padding: "20px", borderRadius: "18px", textAlign: "center", cursor: "pointer", border: cat === c.name ? "3px solid #C9A227" : "1px solid #333" }}>
              <div style={{ fontSize: "40px" }}>{c.emoji}</div>
              <b style={{ fontSize: "20px" }}>{c.name}</b><br />
              <span style={{ fontSize: "13px" }}>{c.count} إبل معروضة</span><br />
              <span style={{ fontSize: "12px", background: "#00000033", padding: "3px 10px", borderRadius: "10px" }}>اضغط وشوف 👁️</span>
            </div>
          ))}
        </div>
      </div>

      {/* فلاتر الانواع والاحجام - كلها فعالة */}
      <div style={{ maxWidth: "1200px", margin: "10px auto", padding: "0 15px" }}>
        <p style={{ textAlign: "center", color: "#C9A227", fontWeight: "bold" }}>النوع:</p>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center" }}>
          {types.map(t => <button key={t} onClick={() => setTypeFilter(t)} style={{ background: typeFilter === t ? "#C9A227" : "#1A1A1A", color: typeFilter === t ? "black" : "white", border: "1px solid #C9A227", padding: "8px 18px", borderRadius: "20px", cursor: "pointer", fontWeight: "bold" }}>{t}</button>)}
        </div>
        <p style={{ textAlign: "center", color: "#C9A227", fontWeight: "bold", marginTop: "15px" }}>الحجم:</p>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center" }}>
          {["الكل", "صغير", "متوسط", "كبير"].map(s => <button key={s} onClick={() => setSizeFilter(s)} style={{ background: sizeFilter === s ? "#25D366" : "#1A1A1A", color: "white", border: "1px solid #25D366", padding: "8px 18px", borderRadius: "20px", cursor: "pointer", fontWeight: "bold" }}>{s === "الكل" ? "كل الأحجام" : s}</button>)}
        </div>
        <p style={{ textAlign: "center", color: "#aaa", marginTop: "10px" }}>النتائج: {filtered.length} إبل | اللون: {cat} | النوع: {typeFilter} | الحجم: {sizeFilter}</p>
      </div>

      {/* المنتجات */}
      <main style={{ maxWidth: "1200px", margin: "20px auto", padding: "0 15px", display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "20px" }}>
        {filtered.map((p, i) => {
          const comm = p.price * 0.01;
          return (
            <div key={i} onClick={() => setSelected(p)} style={{ background: "#1A1A1A", borderRadius: "20px", overflow: "hidden", border: "1px solid #333", cursor: "pointer" }}>
              <div style={{ position: "relative", background: "linear-gradient(180deg,#3E2A1A,#1A1A1A)", fontSize: "100px", textAlign: "center", padding: "20px" }}>
                <span style={{ position: "absolute", top: "10px", right: "10px", background: "#C9A227", color: "black", fontSize: "12px", padding: "5px 10px", borderRadius: "20px", fontWeight: "bold" }}>{p.tag}</span>
                {p.img}<div style={{ fontSize: "14px", color: "#C9A227" }}>{p.rate}</div>
              </div>
              <div style={{ padding: "18px" }}>
                <h3 style={{ margin: 0 }}>{p.name}</h3>
                <p style={{ color: "#aaa", fontSize: "14px" }}>{p.desc} - 📍 {p.city}</p>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  <span style={{ background: "#333", padding: "4px 10px", borderRadius: "10px", fontSize: "12px" }}>🎨 {p.color}</span>
                  <span style={{ background: "#333", padding: "4px 10px", borderRadius: "10px", fontSize: "12px" }}>📋 {p.type}</span>
                  <span style={{ background: "#333", padding: "4px 10px", borderRadius: "10px", fontSize: "12px" }}>📏 {p.size}</span>
                  <span style={{ background: "#333", padding: "4px 10px", borderRadius: "10px", fontSize: "12px" }}>🎂 {p.age}</span>
                </div>
                <p style={{ fontSize: "22px", fontWeight: "bold", color: "#C9A227", margin: "12px 0 5px" }}>{p.price.toLocaleString()} ر.س <span style={{ fontSize: "13px", color: "#777", textDecoration: "line-through" }}>{p.old.toLocaleString()}</span></p>
                <p style={{ fontSize: "13px", color: "#aaa", margin: "0 0 10px" }}>العمولة 1% = {comm.toLocaleString()} ر.س - بذمته 🤝</p>
                <button onClick={(e) => { e.stopPropagation(); add(p); }} style={{ background: "#C9A227", color: "black", width: "100%", padding: "12px", border: "none", borderRadius: "12px", fontWeight: "bold", cursor: "pointer", marginBottom: "8px" }}>🛒 أضف للسلة</button>
                <button onClick={(e) => { e.stopPropagation(); setSelected(p); }} style={{ background: "transparent", color: "white", width: "100%", padding: "11px", border: "1px solid #C9A227", borderRadius: "12px", cursor: "pointer", marginBottom: "8px" }}>👁️ التفاصيل الكاملة</button>
                <a href={`https://wa.me/${whatsapp}?text=هلا ابي ${p.name} - ${p.price} ر.س`} target="_blank" onClick={(e) => e.stopPropagation()} style={{ display: "block", background: "#25D366", color: "white", textAlign: "center", padding: "11px", borderRadius: "12px", textDecoration: "none", fontWeight: "bold" }}>💬 واتساب</a>
              </div>
            </div>
          );
        })}
      </main>
      {filtered.length === 0 && <p style={{ textAlign: "center", color: "#aaa", padding: "30px" }}>ما فيه نتائج بهالتصنيف 😢 جرب لون ثاني أو اضغط الكل</p>}

      {/* ليش عطايا + العمولة */}
      <div style={{ maxWidth: "1200px", margin: "20px auto", padding: "0 15px" }}>
        <h2 style={{ textAlign: "center", color: "#C9A227" }}>ليش عطايا؟ 👑</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: "12px", marginTop: "12px" }}>
          <div onClick={() => alert("العمولة 1% فقط بذمتك")} style={{ background: "#1A1A1A", padding: "20px", borderRadius: "15px", textAlign: "center", cursor: "pointer" }}>💰<br /><b>عمولة 1% فقط</b><br /><span style={{ color: "#aaa", fontSize: "13px" }}>بذمته - اضغط للتفاصيل</span></div>
          <div onClick={() => alert("فحص بيطري كامل قبل البيع")} style={{ background: "#1A1A1A", padding: "20px", borderRadius: "15px", textAlign: "center", cursor: "pointer" }}>✅<br /><b>فحص كامل</b><br /><span style={{ color: "#aaa", fontSize: "13px" }}>اضغط للتفاصيل</span></div>
          <div onClick={() => alert("نوصلك للسعودية - الامارات - قطر - الكويت - عمان - البحرين")} style={{ background: "#1A1A1A", padding: "20px", borderRadius: "15px", textAlign: "center", cursor: "pointer" }}>🚚<br /><b>توصيل للخليج</b><br /><span style={{ color: "#aaa", fontSize: "13px" }}>اضغط للتفاصيل</span></div>
          <div onClick={() => setShowAdd(true)} style={{ background: "#1A1A1A", padding: "20px", borderRadius: "15px", textAlign: "center", cursor: "pointer" }}>➕<br /><b>اعرض إبلك مجاناً</b><br /><span style={{ color: "#aaa", fontSize: "13px" }}>اضغط وأضف إبلك</span></div>
        </div>
      </div>

      {/* تفاصيل */}
      {selected && (
        <div onClick={() => setSelected(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 100, padding: "15px" }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#1A1A1A", border: "2px solid #C9A227", borderRadius: "20px", maxWidth: "500px", width: "100%", padding: "25px", position: "relative", maxHeight: "90vh", overflow: "auto" }}>
            <button onClick={() => setSelected(null)} style={{ position: "absolute", top: "10px", left: "10px", background: "#C9A227", border: "none", borderRadius: "50%", width: "35px", height: "35px", cursor: "pointer", fontWeight: "bold" }}>X</button>
            <div style={{ fontSize: "110px", textAlign: "center" }}>{selected.img}</div>
            <h2 style={{ textAlign: "center", color: "#C9A227" }}>{selected.name}</h2>
            <p style={{ textAlign: "center", color: "#aaa" }}>{selected.desc}</p>
            <div style={{ background: "#0F0F0F", padding: "15px", borderRadius: "12px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div>📍 المدينة: <b>{selected.city}</b></div>
              <div>🎂 العمر: <b>{selected.age}</b></div>
              <div>🎨 اللون: <b>{selected.color}</b></div>
              <div>📋 النوع: <b>{selected.type}</b></div>
              <div>📏 الحجم: <b>{selected.size}</b></div>
              <div>📋 الحالة: <b>{selected.status}</b></div>
              <div style={{ gridColumn: "span 2" }}>👑 الأب: <b>{selected.father}</b></div>
              <div style={{ gridColumn: "span 2" }}>💰 العمولة 1% = {(selected.price * 0.01).toLocaleString()} ر.س - بذمته</div>
            </div>
            <p style={{ fontSize: "26px", fontWeight: "bold", color: "#C9A227", textAlign: "center" }}>{selected.price.toLocaleString()} ر.س</p>
            <a href={`https://wa.me/${whatsapp}?text=هلا ابي ${selected.name} - ${selected.price} ر.س - العمولة بذمتي`} target="_blank" style={{ display: "block", background: "#25D366", color: "white", textAlign: "center", padding: "15px", borderRadius: "12px", textDecoration: "none", fontWeight: "bold", marginBottom: "10px" }}>💬 واتساب - استفسر الآن</a>
            <button onClick={() => { add(selected); setSelected(null); }} style={{ background: "#C9A227", color: "black", width: "100%", padding: "15px", border: "none", borderRadius: "12px", fontWeight: "bold", cursor: "pointer" }}>🛒 أضف للسلة</button>
          </div>
        </div>
      )}

      {/* نافذة ابي ابيع - خيارات الاصناف والانواع */}
      {showSell && (
        <div onClick={() => setShowSell(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 100, padding: "15px" }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#1A1A1A", border: "2px solid #25D366", borderRadius: "20px", maxWidth: "500px", width: "100%", padding: "25px", position: "relative" }}>
            <button onClick={() => setShowSell(false)} style={{ position: "absolute", top: "10px", left: "10px", background: "#25D366", border: "none", borderRadius: "50%", width: "35px", height: "35px", cursor: "pointer", fontWeight: "bold" }}>X</button>
            <h2 style={{ textAlign: "center", color: "#25D366" }}>💰 تبي تبيع؟</h2>
            <p style={{ textAlign: "center", color: "#aaa" }}>اختر صنف إبلك - العمولة 1% بذمتك</p>
            <p style={{ fontWeight: "bold" }}>🎨 اختر اللون:</p>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {["وضح", "مجهم", "شقح", "صفر", "حمر", "شعل"].map(c => <button key={c} onClick={() => { setForm({ ...form, color: c }); setShowSell(false); setShowAdd(true); }} style={{ background: "#333", color: "white", border: "1px solid #25D366", padding: "10px 18px", borderRadius: "20px", cursor: "pointer" }}>{c}</button>)}
            </div>
            <p style={{ fontWeight: "bold", marginTop: "15px" }}>📋 اختر النوع:</p>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {["ناقة", "بعير", "فحل", "حوار", "قعود", "بكرة", "لقحة", "مفروود"].map(t => <button key={t} onClick={() => { setForm({ ...form, type: t }); setShowSell(false); setShowAdd(true); }} style={{ background: "#333", color: "white", border: "1px solid #C9A227", padding: "10px 18px", borderRadius: "20px", cursor: "pointer" }}>{t}</button>)}
            </div>
            <button onClick={() => { setShowSell(false); setShowAdd(true); }} style={{ background: "#25D366", color: "white", width: "100%", padding: "14px", border: "none", borderRadius: "12px", fontWeight: "bold", marginTop: "20px", cursor: "pointer" }}>➕ كمل إضافة إبلي</button>
          </div>
        </div>
      )}

      {/* نافذة اضف ابلك */}
      {showAdd && (
        <div onClick={() => setShowAdd(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 100, padding: "15px" }}>
          <div onClick={(e) => e.stopPropagation()} style={{ background: "#1A1A1A", border: "2px solid #C9A227", borderRadius: "20px", maxWidth: "500px", width: "100%", padding: "25px", position: "relative", maxHeight: "90vh", overflow: "auto" }}>
            <button onClick={() => setShowAdd(false)} style={{ position: "absolute", top: "10px", left: "10px", background: "#C9A227", border: "none", borderRadius: "50%", width: "35px", height: "35px", cursor: "pointer", fontWeight: "bold" }}>X</button>
            <h2 style={{ textAlign: "center", color: "#C9A227" }}>➕ أضف إبلك</h2>
            <p style={{ textAlign: "center", color: "#aaa" }}>العمولة 1% بذمتك - مثال: 100,000 ر.س = 1,000 ر.س عمولة</p>
            <label>اسم الإبل *</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="مثال: ناقة وضح ملكية" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #333", background: "#0F0F0F", color: "white", margin: "5px 0 12px", boxSizing: "border-box" }} />
            <label>السعر *</label><input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="120000" type="number" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #333", background: "#0F0F0F", color: "white", margin: "5px 0 5px", boxSizing: "border-box" }} />
            {form.price && <p style={{ color: "#C9A227", fontSize: "13px" }}>العمولة 1% = {(Number(form.price) * 0.01).toLocaleString()} ر.س - بذمتك 🤝</p>}
            <label>اللون</label><div style={{ display: "flex", gap: "6px", flexWrap: "wrap", margin: "5px 0 12px" }}>{["وضح", "مجهم", "شقح", "صفر", "حمر", "شعل"].map(c => <button key={c} onClick={() => setForm({ ...form, color: c })} style={{ background: form.color === c ? "#C9A227" : "#333", color: form.color === c ? "black" : "white", border: "none", padding: "8px 14px", borderRadius: "20px", cursor: "pointer" }}>{c}</button>)}</div>
            <label>النوع</label><div style={{ display: "flex", gap: "6px", flexWrap: "wrap", margin: "5px 0 12px" }}>{["ناقة", "بعير", "فحل", "حوار", "قعود", "بكرة", "لقحة", "مفروود"].map(t => <button key={t} onClick={() => setForm({ ...form, type: t })} style={{ background: form.type === t ? "#C9A227" : "#333", color: form.type === t ? "black" : "white", border: "none", padding: "8px 14px", borderRadius: "20px", cursor: "pointer" }}>{t}</button>)}</div>
            <label>الحجم</label><div style={{ display: "flex", gap: "6px", margin: "5px 0 12px" }}>{["صغير", "متوسط", "كبير"].map(s => <button key={s} onClick={() => setForm({ ...form, size: s })} style={{ background: form.size === s ? "#25D366" : "#333", color: "white", border: "none", padding: "8px 18px", borderRadius: "20px", cursor: "pointer" }}>{s}</button>)}</div>
            <label>العمر</label><input value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} placeholder="4 سنوات" style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #333", background: "#0F0F0F", color: "white", margin: "5px 0 12px", boxSizing: "border-box" }} />
            <label>المدينة</label><select value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} style={{ width: "100%", padding: "12px", borderRadius: "10px", background: "#0F0F0F", color: "white", margin: "5px 0 12px" }}>{["الرياض", "جدة", "المدينة", "مكة", "الدمام", "حائل", "تبوك", "القصيم", "دبي", "الدوحة", "الكويت", "مسقط", "المنامة"].map(c => <option key={c}>{c}</option>)}</select>
            <label>الأب / السلالة</label><input value={form.father} onChange={(e) => setForm({ ...form, father: e.target.value })} placeholder="فحل الشيخ..." style={{ width: "100%", padding: "12px", borderRadius: "10px", border: "1px solid #333", background: "#0F0F0F", color: "white", margin: "5px 0 15px", boxSizing: "border-box" }} />
            <button onClick={submitAdd} style={{ background: "#C9A227", color: "black", width: "100%", padding: "15px", border: "none", borderRadius: "12px", fontWeight: "bold", fontSize: "16px", cursor: "pointer" }}>🚀 انشر إبلي الآن</button>
            <a href={`https://wa.me/${whatsapp}?text=ابي ابيع ابلي - ${form.type} ${form.color} - ${form.price} ر.س`} target="_blank" style={{ display: "block", background: "#25D366", color: "white", textAlign: "center", padding: "13px", borderRadius: "12px", textDecoration: "none", fontWeight: "bold", marginTop: "10px" }}>💬 أو ارسلها واتساب</a>
          </div>
        </div>
      )}

      <footer style={{ background: "#000", borderTop: "2px solid #C9A227", textAlign: "center", padding: "30px 15px", marginTop: "30px" }}>
        <h3 style={{ color: "#C9A227", margin: 0 }}>👑 متجر عطايا للإبل</h3>
        <p style={{ color: "#aaa" }}>العمولة 1% بذمته • للخليج كله</p>
        <a href={`https://wa.me/${whatsapp}`} target="_blank" style={{ display: "inline-block", background: "#25D366", color: "white", padding: "12px 25px", borderRadius: "25px", textDecoration: "none", fontWeight: "bold" }}>💬 تواصل واتساب</a>
        <p style={{ color: "#555", fontSize: "12px", marginTop: "15px" }}>© 2026 عطايا</p>
      </footer>

      {/* زر واتساب عائم */}
      <a href={`https://wa.me/${whatsapp}`} target="_blank" style={{ position: "fixed", bottom: "20px", left: "20px", background: "#25D366", color: "white", width: "60px", height: "60px", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "30px", textDecoration: "none", zIndex: 99, boxShadow: "0 4px 15px rgba(0,0,0,0.5)" }}>💬</a>
    </div>
  );
}
