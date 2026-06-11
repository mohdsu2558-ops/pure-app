import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <header className="hero">
        <div>
          <h1 className="hero-mark">pure</h1>
          <div className="hero-tagline">beyond the bean</div>
          <div className="hero-arabic">حيث يولد النقاء</div>
          <p className="hero-sub">
            Specialty coffee, ceremonial matcha, and small-batch granola —
            roasted, whisked, and baked with intention. Proudly made in Oman.
          </p>
          <div className="hero-cta">
            <Link to="/shop" className="btn filled">Shop Now</Link>
            <Link to="/about" className="btn">Our Story</Link>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="page-title" style={{ fontSize: 'clamp(24px, 4vw, 36px)', maxWidth: 800, margin: '0 auto' }}>
            Every bean is roasted with care, every leaf whisked by hand —
            so it reaches you with <span className="accent">clear flavor</span> and honest character.
          </p>
          <div className="hero-arabic" style={{ marginTop: 24 }}>
            تم تحميص البن بكل حب، ليصل إليك بنكهات وإيحاءات واضحة كما تحب
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="eyebrow" style={{ display: 'flex', justifyContent: 'center' }}>From the source</div>
          <h2 className="page-title">Three lines. <span className="accent">One</span> standard of <span className="accent-sage">purity</span>.</h2>
          <p className="page-lead center">From the roastery floor to the matcha bowl to the granola tray, every step is chosen for clarity of flavor and a sense of place.</p>

          <div className="product-grid" style={{ marginTop: 48, textAlign: 'left' }}>
            <div className="product-card">
              <div className="product-emoji">☕</div>
              <div className="category-tag">Coffee</div>
              <h4>Roasted in Oman</h4>
              <p className="desc">Small-batch roasted to bring out distinct, balanced notes — made for slow mornings.</p>
              <Link to="/shop?category=coffee" className="btn full">Shop Coffee</Link>
            </div>
            <div className="product-card matcha">
              <div className="product-emoji">🍵</div>
              <div className="category-tag">Matcha</div>
              <h4>Grown in Japan</h4>
              <p className="desc">Leaves picked with care, ground to a vivid green with a clean, balanced taste.</p>
              <Link to="/shop?category=matcha" className="btn sage full">Shop Matcha</Link>
            </div>
            <div className="product-card">
              <div className="product-emoji">🥣</div>
              <div className="category-tag">Granola</div>
              <h4>Baked in small batches</h4>
              <p className="desc">Toasted oats, honey, and good things layered together for an honest breakfast.</p>
              <Link to="/shop?category=granola" className="btn full">Shop Granola</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container">
          <p className="page-title" style={{ fontSize: 'clamp(24px, 4vw, 36px)', maxWidth: 800, margin: '0 auto' }}>
            Thank you for choosing <span className="accent">pure</span>.
            We hope every cup brings you a moment of clarity — from the very first sip.
          </p>
          <div className="hero-arabic" style={{ marginTop: 24 }}>
            شكراً لاختيارك pure — نتمنى لك تجربة نقية تبدأ من المصدر
          </div>
          <div className="hero-cta">
            <Link to="/shop" className="btn filled">Explore the Menu</Link>
          </div>
        </div>
      </section>
    </>
  );
}
