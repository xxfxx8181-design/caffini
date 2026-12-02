export default function Home() {
  const origins = [
    { name: "اثيوبي", desc: "نكهات فاكهية وزهرية", emoji: "🇪🇹" },
    { name: "كولومبي", desc: "متوازن وحلو", emoji: "🇨🇴" },
    { name: "برازيلي", desc: "شوكولاتة ومكسرات", emoji: "🇧🇷" },
  ];

  const products = [
    { name: "محصول اثيوبي - قوجي", price: "85", old: "110", tag: "الأكثر مبيعاً" },
    { name: "محصول كولومبي - هويلا", price: "78", old: "95", tag: "جديد" },
    { name: "محصول برازيلي - سيرادو", price: "72", old: "90", tag: "عرض" },
    { name: "محصول اثيوبي - سيدامو", price: "88", old: "105", tag: "مختص" },
  ];

  const tools = [
    { name: "طاحونة يدوية", price: "149" },
    { name: "V60 للتقطير", price: "65" },
    { name: "ميزان قهوة", price: "89" },
    { name: "كوب زجاجي", price: "45" },
  ];

  return (
    <main dir="rtl" style={{ fontFamily: "Arial", background: "#FFF8F0", minHeight: "100vh", color: "#1a120b" }}>
      {/* هيدر */}
      <div style={{ background: "#1a120b", color: "white", padding: "12px 20px", textAlign: "center", fontSize: "14px" }}>
        كافيني وصلت حديثاً، جربها الآن
      </div>

      {/* Hero */}
      <header style={{ background: "#2b1d12", color: "white", padding: "50px 20px", textAlign: "center" }}>
        <h1 style={{ fontSize: "42px", margin: "0" }}>محاصيل كافيني</h1>
        <p style={{ opacity: 0.85, marginTop: "12px", lineHeight: 1.7 }}>
          اكتشف محاصيلنا الفاخرة من أثيوبيا وكولومبيا والبرازيل، قهوة مختصة بإيحاءات غنية وطعم يليق بذوقك.
        </p>
        <a href="#products" style={{ display: "inline-block", marginTop: "20px", background: "#E86A17", color: "white", padding: "13px 25px", borderRadius: "30px", textDecoration: "none", fontWeight: "bold" }}>
          تصفح الأصناف بالأسفل
        </a>
      </header>

      {/* الأصول */}
      <section style={{ maxWidth: "900px", margin: "0 auto", padding: "25px 15px" }}>
        {origins.map((o) => (
          <div key={o.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "white", border: "1.5px solid #F0D9C0", padding: "15px 20px", borderRadius: "20px", marginBottom: "12px" }}>
            <div>
              <h3 style={{ margin: 0, fontSize: "22px" }}>{o.name}</h3>
              <p style={{ margin: "5px 0 0", opacity: 0.6, fontSize: "14px" }}>{o.desc}</p>
            </div>
            <span style={{ fontSize: "36px" }}>{o.emoji}</span>
          </div>
        ))}
      </section>

      {/* ادوات */}
      <section style={{ background: "#2b1d12", color: "white", padding: "40px 20px", textAlign: "center" }}>
        <h2 style={{ fontSize: "32px", margin: 0 }}>ادوات تحضير القهوة</h2>
        <p style={{ opacity: 0.8 }}>أفضل المنتجات المختارة بعناية لتناسب ذوقك الرفيع وتلبي احتياجاتك اليومية بأعلى جودة.</p>
        <a href="#tools" style={{ display: "inline-block", marginTop: "15px", background: "#E86A17", color: "white", padding: "12px 25px", borderRadius: "30px", textDecoration: "none", fontWeight: "bold" }}>تسوق الآن</a>
      </section>

      {/* المنتجات */}
      <section id="products" style={{ maxWidth: "900px", margin: "0 auto", padding: "25px 15px" }}>
        <h2 style={{ fontSize: "26px" }}>اطلبها الآن 🔥</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "15px" }}>
          {products.map((p) => (
            <div key={p.name} style={{ background: "white", padding: "15px", borderRadius: "15px", boxShadow: "0 4px 15px rgba(0,0,0,0.06)" }}>
              <span style={{ background: "#FFF0E6", color: "#E86A17", fontSize: "12px", padding: "4px 10px", borderRadius: "20px", fontWeight: "bold" }}>{p.tag}</span>
              <div style={{ fontSize: "50px", textAlign: "center", margin: "15px 0" }}>☕</div>
              <h3 style={{ fontSize: "16px", margin: 0 }}>{p.name}</h3>
              <p style={{ margin: "8px 0" }}><b>{p.price} ر.س</b> <s style={{ opacity: 0.4, fontSize: "13px" }}>{p.old} ر.س</s></p>
              <a href={`https://wa.me/966500000000?text=${encodeURIComponent("أبي أطلب: " + p.name)}`} target="_blank" style={{ display: "block", textAlign: "center", background: "#1a120b", color: "white", padding: "10px", borderRadius: "10px", textDecoration: "none" }}>أضف للسلة</a>
            </div>
          ))}
        </div>

        <h2 id="tools" style={{ fontSize: "26px", marginTop: "35px" }}>ادوات التحضير</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "15px" }}>
          {tools.map((t) => (
            <div key={t.name} style={{ background: "white", padding: "15px", borderRadius: "15px" }}>
              <div style={{ fontSize: "40px", textAlign: "center" }}>🛠️</div>
              <h3 style={{ fontSize: "16px" }}>{t.name}</h3>
              <p><b>{t.price} ر.س</b></p>
              <a href={`https://wa.me/966500000000?text=${encodeURIComponent("أبي أطلب: " + t.name)}`} target="_blank" style={{ display: "block", textAlign: "center", background: "#E86A17", color: "white", padding: "10px", borderRadius: "10px", textDecoration: "none" }}>اطلب واتساب</a>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ textAlign: "center", padding: "20px", background: "#1a120b", color: "white" }}>
        CAFFINI © 2026 - محاصيل كافيني | المدينة المنورة
      </footer>
    </main>
  );
}