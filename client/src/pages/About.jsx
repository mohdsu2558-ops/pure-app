export default function About() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <div className="eyebrow" style={{ display: 'flex', justifyContent: 'center' }}>Our Story</div>
          <h1 className="page-title">Pure, by <span className="accent">design</span>.</h1>
          <p className="page-lead center">Pure was built around a simple idea: strip away the noise, and let coffee, matcha, and granola taste like exactly what they are.</p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="product-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
            <div>
              <div className="eyebrow">Philosophy</div>
              <h2 className="page-title" style={{ fontSize: 'clamp(24px,4vw,36px)' }}>Beyond the bean</h2>
              <p className="page-lead">
                "Pure" isn't a flavor — it's a standard we hold for everything we make.
                From the way our coffee is roasted, to the way our matcha is milled,
                to the way our granola is baked, we ask one question at every step:
                does this bring you closer to the source, or further away?
              </p>
            </div>
            <div>
              <div className="eyebrow" style={{ color: 'var(--sage)' }}>حيث يولد النقاء</div>
              <h2 className="page-title" style={{ fontSize: 'clamp(24px,4vw,36px)' }}>Where purity begins</h2>
              <p className="page-lead">
                Our coffee is roasted in Oman in small batches, tuned for clarity rather
                than uniformity. Our matcha is sourced from established farms in Japan,
                chosen for vivid color and balanced taste. Our granola is baked fresh,
                batch by batch. Different worlds, one standard.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="eyebrow">What we stand for</div>
          <h2 className="page-title">Made in <span className="accent">Oman</span>, made with care</h2>

          <div className="product-grid" style={{ marginTop: 40 }}>
            <div className="product-card">
              <div className="product-emoji">🌱</div>
              <h4>Purity first</h4>
              <p className="desc">No shortcuts in sourcing or preparation — just ingredients chosen for their honest character.</p>
            </div>
            <div className="product-card">
              <div className="product-emoji">🇴🇲</div>
              <h4>Local roots</h4>
              <p className="desc">Proudly roasted, milled, and baked in Oman, built for the people and pace of life here.</p>
            </div>
            <div className="product-card">
              <div className="product-emoji">⭐</div>
              <h4>Consistency</h4>
              <p className="desc">Small batches mean we can hold every bag and bowl to the same high standard, every time.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container">
          <p className="page-title" style={{ fontSize: 'clamp(22px,4vw,32px)', maxWidth: 760, margin: '0 auto' }}>
            We hope to give you a <span className="accent">pure</span> experience —
            one that begins at the source.
          </p>
          <div className="hero-arabic" style={{ marginTop: 20 }}>
            نتمنى لك تجربة قهوة نقية، تبدأ من المصدر
          </div>
        </div>
      </section>
    </>
  );
}
